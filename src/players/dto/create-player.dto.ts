import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsInt,
  IsOptional,
  IsUrl,
  Min,
  Max,
  MinLength,
  IsUUID,
} from 'class-validator';

export class CreatePlayerDto {
  @ApiProperty({
    example: 'Lionel Messi',
    description: 'Nombre completo del jugador',
    minLength: 2,
  })
  @IsString()
  @MinLength(2)
  name: string;

  @ApiProperty({
    example: 36,
    description: 'Edad del jugador',
    minimum: 15,
    maximum: 50,
  })
  @IsInt()
  @Min(15)
  @Max(50)
  age: number;

  @ApiProperty({
    example: 'Inter Miami CF',
    description: 'Equipo de club al que pertenece',
    minLength: 2,
  })
  @IsString()
  @MinLength(2)
  club: string;

  @ApiProperty({
    example: 'https://example.com/messi.jpg',
    description: 'URL de la imagen del jugador',
    required: false,
  })
  @IsUrl()
  @IsOptional()
  imageUrl?: string;

  @ApiProperty({
    example: 95,
    description: 'Estadística de dribling (0-100)',
    minimum: 0,
    maximum: 100,
    default: 50,
  })
  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  dribbling?: number;

  @ApiProperty({
    example: 85,
    description: 'Estadística de velocidad (0-100)',
    minimum: 0,
    maximum: 100,
    default: 50,
  })
  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  speed?: number;

  @ApiProperty({
    example: 90,
    description: 'Estadística de regate (0-100)',
    minimum: 0,
    maximum: 100,
    default: 50,
  })
  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  tackle?: number;

  @ApiProperty({
    example: 92,
    description: 'Estadística de tiro (0-100)',
    minimum: 0,
    maximum: 100,
    default: 50,
  })
  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  shooting?: number;

  @ApiProperty({
    example: 88,
    description: 'Estadística de pase (0-100)',
    minimum: 0,
    maximum: 100,
    default: 50,
  })
  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  passing?: number;

  @ApiProperty({
    example: 70,
    description: 'Estadística de defensa (0-100)',
    minimum: 0,
    maximum: 100,
    default: 50,
  })
  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  defense?: number;

  @ApiProperty({
    example: 80,
    description: 'Estadística física (0-100)',
    minimum: 0,
    maximum: 100,
    default: 50,
  })
  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  physical?: number;

  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'UUID de la selección a la que pertenece',
    format: 'uuid',
  })
  @IsUUID()
  teamId: string;
}
