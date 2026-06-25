import { Module } from '@nestjs/common';
import { AuthGuardModule } from 'src/auth/guards/auth-guard.module';
import { PrismaService } from 'prisma/prisma.service';
import { UserController } from './user.controller';
import { UserService } from './user.service';

@Module({
  imports: [AuthGuardModule],
  controllers: [UserController],
  providers: [UserService, PrismaService],
  exports: [UserService],
})
export class UserModule {}
