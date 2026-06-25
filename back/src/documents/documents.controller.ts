import { BadRequestException, Body, Controller, Delete, Get, Param, Patch, Post, Res, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';
import { DocumentsService } from './documents.service';
import { CreateDocumentDto } from './dto/create-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { createMulterConfig } from 'src/config/config.multer';
import { extentionEnum } from 'prisma/generated/prisma/client';
import { UserId } from '../common/decorators/user-id.decorator';

@UseGuards(AuthGuard)
@Controller('documents')
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor(
      'file',
      createMulterConfig({
        folder: 'documents',
        allowedMimeTypes: [
          // Documents
          'application/pdf',
          'application/msword',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          'application/vnd.openxmlformats-officedocument.presentationml.presentation',
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'text/plain',
          'text/csv',
          // Images
          'image/png',
          'image/jpeg',
          'image/webp',
          'image/gif',
          'image/svg+xml',
          // Audio
          'audio/mpeg',
          'audio/wav',
          'audio/aac',
          'audio/mp4',
          // Vidéo
          'video/mp4',
          // Archives
          'application/zip',
          'application/x-rar-compressed',
        ],
        maxSizeMb: 20,
      }),
    ),
  )
  create(
    @UploadedFile() file: Express.Multer.File,
    @Body() createDocumentDto: CreateDocumentDto,
    @UserId() userId: string,
  ) {
    if (!file) {
      throw new BadRequestException('Aucun fichier envoyé');
    }

    const ext = file.originalname.split('.').pop()?.toLowerCase() as extentionEnum;
    if (!ext || !Object.values(extentionEnum).includes(ext)) {
      throw new BadRequestException(`Extension non supportée : .${ext}`);
    }

    return this.documentsService.create({
      ...createDocumentDto,
      extension: ext,
      ownerId: userId,
      filePath: file.path,
      size: file.size.toString(),
      name: createDocumentDto.name ?? file.originalname,
    });
  }

  @Get()
  findAll(@UserId() userId: string) {
    return this.documentsService.findAll(userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @UserId() userId: string) {
    return this.documentsService.findOne(id, userId);
  }

  @Get(':id/file')
  async serveFile(
    @Param('id') id: string,
    @UserId() userId: string,
    @Res() res: Response,
  ) {
    const filePath = await this.documentsService.getFilePath(id, userId);
    res.sendFile(filePath);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @UserId() userId: string) {
    return this.documentsService.remove(id, userId);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateDocumentDto: UpdateDocumentDto,
    @UserId() userId: string,
  ) {
    return this.documentsService.update(id, updateDocumentDto, userId);
  }
}
