import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateMessageDto } from './dto/create-message.dto.js';
import { QueryMessagesDto } from './dto/query-messages.dto.js';
import { UpdateStatusDto } from './dto/update-status.dto.js';

@Injectable()
export class MessagesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateMessageDto) {
    await this.prisma.message.create({ data: dto });
    return { success: true };
  }

  async findAll(q: QueryMessagesDto) {
    const page = q.page ?? 1, limit = q.limit ?? 10;
    const where: any = {};
    if (q.status) where.status = q.status;
    if (q.search?.trim()) {
      const s = q.search.trim();
      where.OR = [{ name: { contains: s } }, { phone: { contains: s } }, { comment: { contains: s } }];
    }
    const [items, total] = await this.prisma.$transaction([
      this.prisma.message.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * limit, take: limit }),
      this.prisma.message.count({ where }),
    ]);
    return { items, total, page, limit, pages: Math.max(1, Math.ceil(total / limit)) };
  }

  async stats() {
    const rows = await this.prisma.message.groupBy({ by: ['status'], _count: { _all: true } });
    const s = { total: 0, NEW: 0, REVIEWED: 0, IN_PROGRESS: 0, COMPLETED: 0 };
    for (const r of rows) { s[r.status as keyof typeof s] = r._count._all; s.total += r._count._all; }
    return s;
  }

  async findOne(id: string) {
    const m = await this.prisma.message.findUnique({ where: { id } });
    if (!m) throw new NotFoundException('الرسالة غير موجودة');
    return m;
  }

  async updateStatus(id: string, dto: UpdateStatusDto) {
    await this.findOne(id);
    return this.prisma.message.update({ where: { id }, data: { status: dto.status } });
  }
}
