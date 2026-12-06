import { Transform } from 'class-transformer';
import { IsEmail, IsIn, IsOptional, IsString, Matches, MaxLength, MinLength } from 'class-validator';

export const CONTACT_SERVICES = ['website', 'app', 'automation', 'unsure'] as const;
export type ServiceInterest = (typeof CONTACT_SERVICES)[number];

const trim = ({ value }: { value: unknown }): unknown => (typeof value === 'string' ? value.trim() : value);

export class CreateContactDto {
  @Transform(trim)
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  @Matches(/^[^\r\n]+$/, { message: 'name must be a single line' })
  name!: string;

  @Transform(trim)
  @IsEmail()
  @MaxLength(254)
  email!: string;

  @IsOptional()
  @IsIn(CONTACT_SERVICES)
  service?: ServiceInterest;

  @Transform(trim)
  @IsString()
  @MinLength(10)
  @MaxLength(2000)
  message!: string;
}
