import { ForbiddenException, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { User, Profile, Prisma } from 'prisma/generated/prisma/client';
import { PrismaService } from 'prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

type UserWithProfile = Omit<User, 'password' | 'refreshToken'> & { profile: Profile | null };

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateUserDto): Promise<Omit<User, 'password'>> {
  const user = await this.prisma.user.create({
    data: {
      email: data.email,
      password: data.password,
      // On crée le profil lié en même temps — nested write Prisma
      profile: {
        create: {
          firstName: data.firstName,
          lastName: data.lastName,
        }
      }
    },
    omit: { password: true },
  });
  return user;
}

  async countById(id: string): Promise<number> {
    return this.prisma.user.count({
      where: { id },
    });
  }
  async countByEmail(email: string): Promise<number> {
    return this.prisma.user.count({
      where: { email },
    });
  }
  async findAllExcept(currentUserId: string, search?: string): Promise<{ id: string; email: string }[]> {
    return this.prisma.user.findMany({
      where: {
        id: { not: currentUserId },
        ...(search?.trim() ? { email: { contains: search.trim() } } : {}),
      },
      select: { id: true, email: true },
      take: 10,
    });
  }

  async findOne(id: string): Promise<UserWithProfile | null> {
    return this.prisma.user.findUnique({
      where: { id },
      omit: { password: true, refreshToken: true },
      include: { profile: true },
    });
  }

  async findOneWithRefreshToken(id: string): Promise<Pick<User, 'id' | 'refreshToken'> | null> {
    return this.prisma.user.findUnique({
      where: { id },
      select: { id: true, refreshToken: true },
    });
  }
  async findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }
  async findEmailById(id: string): Promise<Pick<User, 'email'> | null> {
    return this.prisma.user.findUnique({
      where: { id },
      select: { email: true },
    });
  }
async updateRefreshToken(id: string, refreshToken: string | null): Promise<void> {
  await this.prisma.user.update({
    where: { id },
    data: { refreshToken },
  });
}
  async update(id: string, data: UpdateUserDto): Promise<UserWithProfile> {
    const { firstName, lastName, phone, address, password, currentPassword, ...userFields } = data;

    const userUpdate: Prisma.UserUpdateInput = { ...userFields };
    if (password) {
      if (!currentPassword) {
        throw new ForbiddenException('Le mot de passe actuel est requis');
      }
      const stored = await this.prisma.user.findUnique({ where: { id }, select: { password: true } });
      const matches = stored && await bcrypt.compare(currentPassword, stored.password);
      if (!matches) {
        throw new ForbiddenException('Le mot de passe actuel est incorrect');
      }
      userUpdate.password = await bcrypt.hash(password, 10);
    }

    const profileUpdate: Prisma.ProfileUpdateInput = {};
    if (firstName !== undefined) profileUpdate.firstName = firstName;
    if (lastName !== undefined) profileUpdate.lastName = lastName;
    if (address !== undefined) profileUpdate.address = address;
    if (phone !== undefined) profileUpdate.phoneNumber = phone ? parseInt(phone, 10) : null;

    return this.prisma.user.update({
      where: { id },
      data: {
        ...userUpdate,
        ...(Object.keys(profileUpdate).length > 0
          ? { profile: { update: profileUpdate } }
          : {}),
      },
      omit: { password: true, refreshToken: true },
      include: { profile: true },
    });
  }

  async updatePhoto(id: string, filePath: string): Promise<UserWithProfile> {
    return this.prisma.user.update({
      where: { id },
      data: { profile: { update: { imgUrl: filePath } } },
      omit: { password: true, refreshToken: true },
      include: { profile: true },
    });
  }

  async remove(id: string) {
    const result = await this.prisma.user.delete({
      where: { id },
    });
    return result;

  }
}
