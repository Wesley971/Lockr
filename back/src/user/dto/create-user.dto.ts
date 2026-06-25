import { IsEmail, IsNotEmpty, IsNumberString, IsOptional, IsString, IsStrongPassword } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsStrongPassword({ minLength: 8, minUppercase: 1 })
  @IsNotEmpty()
  password: string;

  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsNumberString()
  @IsOptional()
  phone?: string;

  @IsString()
  @IsOptional()
  address?: string;
}