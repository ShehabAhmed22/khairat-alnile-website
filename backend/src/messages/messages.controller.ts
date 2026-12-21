import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CreateMessageDto } from './dto/create-message.dto.js';
import { QueryMessagesDto } from './dto/query-messages.dto.js';
import { UpdateStatusDto } from './dto/update-status.dto.js';
import { MessagesService } from './messages.service.js';

@Controller('messages')
export class MessagesController {
  constructor(private svc: MessagesService) {}

  @Post()
  create(@Body() dto: CreateMessageDto) { return this.svc.create(dto); }

  @UseGuards(JwtAuthGuard) @Get('stats')
  stats() { return this.svc.stats(); }

  @UseGuards(JwtAuthGuard) @Get()
  findAll(@Query() q: QueryMessagesDto) { return this.svc.findAll(q); }

  @UseGuards(JwtAuthGuard) @Get(':id')
  findOne(@Param('id') id: string) { return this.svc.findOne(id); }

  @UseGuards(JwtAuthGuard) @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() dto: UpdateStatusDto) {
    return this.svc.updateStatus(id, dto);
  }
}
