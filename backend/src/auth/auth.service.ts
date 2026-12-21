import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service.js';
import { LoginDto } from './dto/login.dto.js';

const DUMMY_HASH = '$2b$12$C6UzMDM.H6dfI/f/IKcEeO5k3dJ6yq9mQ3tYQ1rQK6k1m8qk8mYxe';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService) {}

  async login(dto: LoginDto) {
    const admin = await this.prisma.admin.findUnique({ where: { email: dto.email.toLowerCase() } });
    const ok = await bcrypt.compare(dto.password, admin?.password ?? DUMMY_HASH);
    if (!admin || !ok) throw new UnauthorizedException('بيانات الدخول غير صحيحة');
    const accessToken = await this.jwt.signAsync({ sub: admin.id, email: admin.email });
    return { accessToken, admin: { id: admin.id, name: admin.name, email: admin.email } };
  }
}
