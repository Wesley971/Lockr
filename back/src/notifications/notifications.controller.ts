import { Controller, Delete, Get, Patch, Param, UseGuards } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { AuthGuard } from '../auth/guards/auth.guard';
import { UserId } from '../common/decorators/user-id.decorator';

@UseGuards(AuthGuard)
@Controller('notifications')
export class NotificationsController {
  constructor(
    private readonly notificationsService: NotificationsService,
  ) {}

  @Get('unread/count')
  countUnread(@UserId() userId: string) {
    return this.notificationsService.countUnread(userId);
  }

  @Patch('read-all')
  readAll(@UserId() userId: string) {
    return this.notificationsService.markAllAsRead(userId);
  }

  @Get()
  findAll(@UserId() userId: string) {
    return this.notificationsService.findAllByUser(userId);
  }

  @Patch(':notificationId/read')
  markAsRead(
    @Param('notificationId') notificationId: string,
    @UserId() userId: string,
  ) {
    return this.notificationsService.markAsRead(notificationId, userId);
  }

  @Delete(':notificationId')
  deleteOne(
    @Param('notificationId') notificationId: string,
    @UserId() userId: string,
  ) {
    return this.notificationsService.deleteOne(notificationId, userId);
  }
}
