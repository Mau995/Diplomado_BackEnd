import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsEmail, Length } from 'class-validator';

export class CreateClienteDto {
  @ApiProperty({ example: 'Juan' })
  @IsString()
  @Length(1, 100)
  nombre: string;

  @ApiProperty({ example: 'Perez' })
  @IsString()
  @Length(1, 100)
  apellido: string;

  @ApiPropertyOptional({ example: '123456' })
  @IsOptional()
  @IsString()
  ci?: string;

  @ApiPropertyOptional({ example: '77711111' })
  @IsOptional()
  @IsString()
  telefono?: string;

  @ApiPropertyOptional({ example: 'juan@gmail.com' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ example: 'La Paz' })
  @IsOptional()
  @IsString()
  direccion?: string;
}
