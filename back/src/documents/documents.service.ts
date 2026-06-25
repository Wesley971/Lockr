import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { CreateDocumentDto } from './dto/create-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';
import { join } from 'path';
import { targetEnum, extentionEnum, Doc, Prisma } from 'prisma/generated/prisma/client';

@Injectable()
export class DocumentsService {
  constructor(private readonly prisma: PrismaService) {}

  // je transforme les BigInt en string pour éviter des erreurs JSON
  private TransformBigInt = (data: unknown) =>
    JSON.parse(
      JSON.stringify(data, (_, v) => (typeof v === 'bigint' ? v.toString() : v))
    );

  // je récupère un document ou j'envoie une erreur s'il n'existe pas
  private async getDocument(id: string) {
    const document = await this.prisma.doc.findUnique({
      where: { id },
    });
    if (!document) {
      throw new NotFoundException('Document introuvable');
    }
    return document;
  }

  // je vérifie que l'utilisateur est bien le propriétaire du document
  private Owner(document: Doc, userId: string) {
    if (document.ownerId !== userId) {
      throw new ForbiddenException('Action non autorisée');
    }
  }

  // création d'un document
  async create(
    data: CreateDocumentDto & {
      extension: string;
      ownerId: string;
      filePath: string;
      size: string;
      name: string;
    },
  ) {
    return this.prisma.$transaction(async (tx) => {
      const docType = await tx.docType.upsert({
        where: { name_creatorId: { name: data.docTypeName, creatorId: data.ownerId } },
        create: { name: data.docTypeName, creatorId: data.ownerId },
        update: {},
      });

      const newDocument = await tx.doc.create({
        data: {
          name: data.name,
          extension: data.extension as extentionEnum,
          ownerId: data.ownerId,
          size: BigInt(data.size),
          docTypeId: docType.id,
          filePath: data.filePath,
          addedDate: data.addedDate ? new Date(data.addedDate) : new Date(),
        },
      });

      await tx.activityLog.create({
        data: {
          userId: data.ownerId,
          actionType: targetEnum.createDoc,
          targetType: 'doc',
          targetId: newDocument.id,
          log: `Document "${data.name}" créé`,
        },
      });

      return this.TransformBigInt(newDocument);
    });
  }

  // récupèration de tout les documents
  async findAll(userId: string) {
    const documents = await this.prisma.doc.findMany({
      where: { ownerId: userId },
      include: {
        docType: true,
      },
    });
    return this.TransformBigInt(documents);
  }

  // récupèration d'un document
  async findOne(id: string, userId: string) {
    const document = await this.getDocument(id);
    this.Owner(document, userId);
    const full = await this.prisma.doc.findUnique({
      where: { id },
      include: { docType: true },
    });
    return this.TransformBigInt(full);
  }

  // téléchargement sécurisé d'un fichier
  async getFilePath(id: string, userId: string): Promise<string> {
    const document = await this.getDocument(id);
    this.Owner(document, userId);
    return join(process.cwd(), document.filePath);
  }

  // suppression d'un document
  async remove(id: string, userId: string) {
    const document = await this.getDocument(id);
    this.Owner(document, userId);

    return this.prisma.$transaction(async (tx) => {
      const deletedDocument = await tx.doc.delete({ where: { id } });

      await tx.activityLog.create({
        data: {
          userId,
          actionType: targetEnum.deleteDoc,
          targetType: 'doc',
          targetId: id,
          log: `Document "${document.name}" supprimé`,
        },
      });

      return this.TransformBigInt(deletedDocument);
    });
  }

  // modification d'un document
  async update(id: string, data: UpdateDocumentDto, userId: string) {
    const document = await this.getDocument(id);
    this.Owner(document, userId);
    const updateData: Prisma.DocUpdateInput = {
      ...(data.name !== undefined ? { name: data.name } : {}),
      ...(data.addedDate ? { addedDate: new Date(data.addedDate) } : {}),
      ...(data.docTypeId ? { docType: { connect: { id: data.docTypeId } } } : {}),
    };

    const updatedDocument = await this.prisma.doc.update({
      where: { id },
      data: updateData,
    });
    return this.TransformBigInt(updatedDocument);
  }

}