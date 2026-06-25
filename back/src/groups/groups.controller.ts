import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { GroupsService } from './groups.service';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { addMemberDTO } from './dto/add-member.dto';
import { AddDocToGroupDto } from './dto/add-doc-to-group.dto';
import { UserId } from '../common/decorators/user-id.decorator';

@UseGuards(AuthGuard)
@Controller('groups')
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  @Post()
  async create(@Body() createGroupDto: CreateGroupDto, @UserId() creatorId: string) {
    return this.groupsService.create({ ...createGroupDto, creatorId });
  }

  @Post(':id/members')
  async addMember(
    @Param('id') groupId: string,
    @Body() addMemberDTO: addMemberDTO,
    @UserId() userId: string,
  ) {
    return this.groupsService.addMember(groupId, addMemberDTO, userId);
  }

  @Post(':id/documents')
  async addDocument(
    @Param('id') groupId: string,
    @Body() addDocToGroupDto: AddDocToGroupDto,
    @UserId() userId: string,
  ) {
    return this.groupsService.addDocToGroup(groupId, addDocToGroupDto, userId);
  }

  @Get()
  findAll(@UserId() userId: string) {
    return this.groupsService.findAll(userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @UserId() userId: string) {
    return this.groupsService.findOneAsUser(id, userId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateGroupDto: UpdateGroupDto, @UserId() userId: string) {
    return this.groupsService.update(id, updateGroupDto, userId);
  }

  @Delete(':id/members/:userId')
  removeMember(
    @Param('id') groupId: string,
    @Param('userId') memberId: string,
    @UserId() adminId: string,
  ) {
    return this.groupsService.removeMember(groupId, memberId, adminId);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @UserId() userId: string) {
    return this.groupsService.remove(id, userId);
  }
}
