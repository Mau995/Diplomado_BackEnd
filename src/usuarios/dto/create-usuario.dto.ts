import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsBoolean, Length } from 'class-validator';

export class CreateUsuarioDto {
  @ApiProperty({ example: 'admin' })
  @IsString()
  @Length(3, 50)
  nombreUsuario: string;

  @ApiProperty({ example: 'contraseña_segura' })
  @IsString()
  @Length(6, 200)
  password: string;

  @ApiPropertyOptional({ example: 'ADMIN' })
  @IsOptional()
  @IsString()
  rol?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  estado?: boolean;
}
