import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, Length } from 'class-validator';

export class CreateSucursalDto {
  @ApiProperty({ example: 'Sucursal Central' })
  @IsString()
  @Length(1, 100)
  nombre: string;

  @ApiProperty({ example: 'Av. Siempre Viva 123' })
  @IsString()
  direccion: string;

  @ApiPropertyOptional({ example: 'La Paz' })
  @IsOptional()
  @IsString()
  ciudad?: string;

  @ApiPropertyOptional({ example: '2221111' })
  @IsOptional()
  @IsString()
  telefono?: string;
}
