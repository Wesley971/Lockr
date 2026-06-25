import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';
import { PrismaService } from 'prisma/prisma.service';
import { addMemberDTO } from './dto/add-member.dto';
import { Group, Prisma, targetEnum } from 'prisma/generated/prisma/client';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { AddDocToGroupDto } from './dto/add-doc-to-group.dto';

@Injectable()
export class GroupsService {
  constructor(private readonly prisma: PrismaService, private readonly eventEmitter: EventEmitter2) {}

  private assertIsCreator(group: Group, userId: string): void {
    if (String(group.creatorId) !== String(userId)) throw new ForbiddenException();
  }
  async create(data: CreateGroupDto & { creatorId: string }): Promise<Group> {
    return this.prisma.$transaction(async (tx) => {
      const group = await tx.group.create({ data });

      await tx.userInGroup.create({
        data: { groupId: group.id, userId: data.creatorId, role: 'creator' },
      });

      await tx.activityLog.create({
        data: {
          userId: data.creatorId,
          groupId: group.id,
          actionType: targetEnum.createGroup,
          targetType: 'group',
          targetId: group.id,
          log: `Groupe "${group.name}" créé`,
        },
      });

      return group;
    });
  }

  async findAll(userId: string) {
    const result = await this.prisma.group.findMany({
      where: {
        OR: [
          { creatorId: userId },
          { users: { some: { userId } } },
        ],
      },
      include: {
        users: {
          include: {
            user: {
              omit: { password: true, refreshToken: true },
              include: { profile: true },
            },
          },
        },
      },
    });
    return result;
  }

  async findOne(id: string): Promise<Group | null> {
    return this.prisma.group.findUnique({ where: { id } });
  }

  async findOneAsUser(id: string, userId: string): Promise<Group> {
    const group = await this.findOne(id);
    if (!group) throw new NotFoundException();
    if (group.creatorId === userId) return group;
    const membership = await this.prisma.userInGroup.count({
      where: { groupId: id, userId },
    });
    if (!membership) throw new ForbiddenException();
    return group;
  }

  async update(id: string, data: UpdateGroupDto, userId: string): Promise<Group> {
    const group = await this.findOne(id);
    if (!group) throw new NotFoundException();
    this.assertIsCreator(group, userId);
    const result = await this.prisma.group.update({
      where: { id },
      data,
    });
    return result;
  }

  async remove(id: string, userId: string) {
    const group = await this.findOne(id);
    if (!group) throw new NotFoundException();
    this.assertIsCreator(group, userId);

    const members = await this.prisma.userInGroup.findMany({ where: { groupId: id } });

    const result = await this.prisma.$transaction(async (tx) => {
      await tx.userInGroup.deleteMany({ where: { groupId: id } });
      await tx.docsInGroup.deleteMany({ where: { groupId: id } });
      await tx.activityLog.deleteMany({ where: { groupId: id } });
      return tx.group.delete({ where: { id } });
    });

    members.forEach((m) => {
      if (m.userId !== userId) {
        this.eventEmitter.emit('notif.trigger', id, 'deleteGroup', m.userId, `Le groupe ${group.name} a été supprimé`);
      }
    });

    return result;
  }

  async addMember(groupId: string, addMemberDTO: addMemberDTO, adminId: string) {
    const group = await this.findOne(groupId);
    if (!group) throw new NotFoundException();
    this.assertIsCreator(group, adminId);
    if (addMemberDTO.userId === adminId) {
      throw new BadRequestException('Vous êtes déjà dans ce groupe');
    }
    const userExist = await this.prisma.user.findUnique({
      where: {
        id: addMemberDTO.userId,
      },
    });
    if (!userExist) {
      throw new NotFoundException("L'utilisateur n'existe pas");
    }
    try {
      const result = await this.prisma.userInGroup.create({
        data: {
          groupId: groupId,
          userId: addMemberDTO.userId,
          role: addMemberDTO.role,
        },
      });
      this.eventEmitter.emit('notif.trigger', groupId, 'addUserInGroup', addMemberDTO.userId, `Vous avez été ajouté au groupe ${group.name}`);

      await this.prisma.activityLog.create({
        data: {
          userId: adminId,
          groupId,
          actionType: targetEnum.addUserInGroup,
          targetType: 'user',
          targetId: addMemberDTO.userId,
          log: `Membre ajouté au groupe "${group.name}"`,
        },
      });

      return result;
    } catch {
      throw new ConflictException();
    }
  }

  async removeMember(groupId: string, memberId: string, adminId: string) {
    const group = await this.findOne(groupId);
    if (!group) throw new NotFoundException("Le groupe n'existe pas");
    this.assertIsCreator(group, adminId);
  const result = await this.prisma.userInGroup.deleteMany({
    where: { groupId, userId: memberId },
  });
  if (result.count > 0) {
    this.eventEmitter.emit(
      'notif.trigger',
      groupId,
      'removeUserFromGroup',
      memberId,
      `Vous avez été retiré du groupe ${group.name}`,
    );

    await this.prisma.activityLog.create({
      data: {
        userId: adminId,
        groupId,
        actionType: targetEnum.removeUserInGroup,
        targetType: 'user',
        targetId: memberId,
        log: `Membre retiré du groupe "${group.name}"`,
      },
    });
  } else {
    throw new NotFoundException("L'utilisateur n'était pas dans ce groupe");
  }
  return result;
}

async addDocToGroup(groupId: string, dto: AddDocToGroupDto, userId: string) {
    const group = await this.findOne(groupId);
    if (!group) throw new NotFoundException("Le groupe est introuvable");
    this.assertIsCreator(group, userId);

    // On vérifie que le document existe
    const doc = await this.prisma.doc.findUnique({
      where: { id: dto.docId },
    });
    if (!doc) {
      throw new NotFoundException('Le document est introuvable');
    }

    // On tente la création — si le document est déjà dans le groupe
    // Prisma lèvera une erreur d'unicité qu'on intercepte avec ConflictException
    try {
      return await this.prisma.docsInGroup.create({
        data: {
          groupId,
          docId: dto.docId,
          expirationDate: dto.expirationDate ? new Date(dto.expirationDate) : undefined,
        },
      });
    } catch (error: unknown) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException('Ce document est déjà dans ce groupe');
      }

      throw error;
    }
  }
}
