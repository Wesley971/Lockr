import { Module } from '@nestjs/common';
import { AuthGuardModule } from 'src/auth/guards/auth-guard.module';
import { GroupsService } from './groups.service';
import { GroupsController } from './groups.controller';

@Module({
  imports: [AuthGuardModule],
  controllers: [GroupsController],
  providers: [GroupsService],
})
export class GroupsModule {}
