import { IsIn } from 'class-validator';

export const MESSAGE_STATUSES = ['NEW', 'REVIEWED', 'IN_PROGRESS', 'COMPLETED'] as const;

export class UpdateStatusDto {
  @IsIn(MESSAGE_STATUSES, { message: 'حالة غير صالحة' })
  status: (typeof MESSAGE_STATUSES)[number];
}
