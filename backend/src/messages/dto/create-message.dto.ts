import { IsString, Length, Matches } from 'class-validator';
import { Transform } from 'class-transformer';

const trim = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value);

export class CreateMessageDto {
  @Transform(trim)
  @IsString({ message: 'الاسم مطلوب' })
  @Length(2, 100, { message: 'الاسم يجب أن يكون بين 2 و100 حرف' })
  name: string;

  @Transform(trim)
  @IsString({ message: 'رقم الهاتف مطلوب' })
  @Matches(/^\+?[0-9\s-]{8,15}$/, { message: 'رقم الهاتف غير صالح' })
  phone: string;

  @Transform(trim)
  @IsString({ message: 'الرسالة مطلوبة' })
  @Length(5, 2000, { message: 'الرسالة يجب أن تكون بين 5 و2000 حرف' })
  comment: string;
}
