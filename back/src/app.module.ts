import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { PrismaModule } from 'prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.modules';
import { GroupsModule } from './groups/groups.module';
import { NotificationsModule } from './notifications/notifications.module';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ActivityLogModule } from './activity-log/activity-log.module';
import { DocumentsModule } from './documents/documents.module';
import { AppController } from './app.controller';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    UserModule,
    AuthModule,
    DocumentsModule,
    GroupsModule,
    NotificationsModule,
    EventEmitterModule.forRoot(),
    ActivityLogModule,
  ],
  controllers: [AppController],
})
export class AppModule {}