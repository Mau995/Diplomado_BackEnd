import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class CreateTipoPaqueteDto {
  @ApiPropertyOptional({ example: 'Caja' })
  @IsOptional()
  @IsString()
  nombre?: string;

  @ApiPropertyOptional({ example: 'Caja de cartón' })
  @IsOptional()
  @IsString()
  descripcion?: string;
}
