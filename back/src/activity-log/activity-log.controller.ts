import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ActivityLogService } from './activity-log.service';
import { GetHistoryDto } from './dto/get-history.dto';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { IResponse } from 'src/utils/interfaces/response.interface';
import { PaginatedResponse } from 'src/utils/interfaces/paginated-response.interface';
import { ActivityLog } from 'prisma/generated/prisma/client';
import { UserId } from '../common/decorators/user-id.decorator';

@UseGuards(AuthGuard)
@Controller('activitylog')
export class ActivityLogController {
  constructor(private readonly historyService: ActivityLogService) {}

  @Get()
  async findAll(
    @Query() query: GetHistoryDto,
    @UserId() userId: string,
  ): Promise<IResponse<PaginatedResponse<ActivityLog>>> {
    return {
      data: await this.historyService.findAll(query, userId),
      dataType: 'ActivityLog',
      timeStamp: new Date(),
    };
  }
}
