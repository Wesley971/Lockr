import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  NotFoundException,
  Param,
  Patch,
  Put,
  Query,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { createMulterConfig } from 'src/config/config.multer';
import type { Request } from 'express';
import { User } from 'prisma/generated/prisma/client';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserService } from './user.service';
import { IResponse } from '../utils/interfaces/response.interface';
import { AuthGuard } from 'src/auth/guards/auth.guard';

type RequestWithUser = Request & { user: { sub: string } };

@UseGuards(AuthGuard)
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Get()
  async getMe(@Req() req: RequestWithUser): Promise<IResponse<Omit<User, 'password' | 'refreshToken'>>> {
    const userId = req.user.sub;
    const user = await this.userService.findOne(userId);
    if (!user) throw new NotFoundException('Utilisateur non trouvé');
    return {
      data: user,
      dataType: 'User',
      timeStamp: new Date(),
    };
  }
  @Get('all')
  async findAllUsers(
    @Req() req: RequestWithUser,
    @Query('search') search?: string,
  ): Promise<{ id: string; email: string }[]> {
    return this.userService.findAllExcept(req.user.sub, search);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: RequestWithUser): Promise<IResponse<Omit<User, 'password' | 'refreshToken'>>> {
    if (req.user.sub !== id) throw new ForbiddenException();
    const user = await this.userService.findOne(id);
    if (!user) {
      throw new NotFoundException('Utilisateur non trouvé');
    }
    return {
      data: user,
      dataType: 'User',
      timeStamp: new Date(),
    };
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
    @Req() req: RequestWithUser,
  ): Promise<IResponse<Omit<User, 'password' | 'refreshToken'>>> {
    if (req.user.sub !== id) throw new ForbiddenException();

    const countUser = await this.userService.countById(id);
    if (!countUser) throw new NotFoundException();

    if (updateUserDto.email) {
      const userEmail = await this.userService.findEmailById(id);
      if (userEmail && userEmail.email !== updateUserDto.email) {
        const countByEmail = await this.userService.countByEmail(updateUserDto.email);
        if (countByEmail)
          throw new HttpException(
            'email already in db || precondition failed',
            HttpStatus.PRECONDITION_FAILED,
          );
      }
    }
    const updateUser = await this.userService.update(id, updateUserDto);
    return {
      data: updateUser,
      dataType: 'User',
      timeStamp: new Date(),
    };
  }

  @Patch(':id/photo')
  @UseInterceptors(
    FileInterceptor(
      'photo',
      createMulterConfig({
        folder: 'profiles',
        allowedMimeTypes: ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'],
        maxSizeMb: 5,
      }),
    ),
  )
  async updatePhoto(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
    @Req() req: RequestWithUser,
  ): Promise<IResponse<Omit<User, 'password' | 'refreshToken'>>> {
    if (req.user.sub !== id) throw new ForbiddenException();
    if (!file) throw new BadRequestException('Aucune image envoyée');
    const updated = await this.userService.updatePhoto(id, file.path);
    return { data: updated, dataType: 'User', timeStamp: new Date() };
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id') id: string, @Req() req: RequestWithUser) {
    if (req.user.sub !== id) throw new ForbiddenException();

    try {
      await this.userService.remove(id);
      return;
    } catch {
      throw new NotFoundException();
    }
  }
}
