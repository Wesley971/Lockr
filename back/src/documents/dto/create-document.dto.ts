import { IsDateString, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateDocumentDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;

  @IsString()
  @MinLength(1)
  docTypeName: string;

  @IsOptional()
  @IsDateString()
  addedDate?: string;
}
