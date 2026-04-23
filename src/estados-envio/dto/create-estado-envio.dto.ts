import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class CreateEstadoEnvioDto {
  @ApiPropertyOptional({ example: 'En tránsito' })
  @IsOptional()
  @IsString()
  nombre?: string;
}
