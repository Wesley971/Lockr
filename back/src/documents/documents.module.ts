import { Module } from '@nestjs/common';
import { AuthGuardModule } from 'src/auth/guards/auth-guard.module';
import { DocumentsService } from './documents.service';
import { DocumentsController } from './documents.controller';

@Module({
  imports: [AuthGuardModule],
  controllers: [DocumentsController],
  providers: [DocumentsService],
})
export class DocumentsModule {}
