import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsInt,
  IsOptional,
  IsUrl,
  Min,
  IsIn,
  MinLength,
} from 'class-validator';

export class CreateTeamDto {
  @ApiProperty({
    example: 'Argentina',
    description: 'País de la selección',
    minLength: 2,
  })
  @IsString()
  @MinLength(2)
  country: string;

  @ApiProperty({
    example: 'CONMEBOL',
    description: 'Confederación a la que pertenece',
    enum: ['CONMEBOL', 'CONCACAF', 'UEFA', 'CAF', 'AFC', 'OFC'],
  })
  @IsString()
  @IsIn(['CONMEBOL', 'CONCACAF', 'UEFA', 'CAF', 'AFC', 'OFC'])
  confederation: string;

  @ApiProperty({
    example: 3,
    description: 'Número de veces campeón del mundo',
    default: 0,
    minimum: 0,
  })
  @IsInt()
  @Min(0)
  @IsOptional()
  worldCupTitles?: number;

  @ApiProperty({
    example:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Flag_of_Argentina.svg/1200px-Flag_of_Argentina.svg.png',
    description: 'URL del escudo de la selección',
    required: false,
  })
  @IsUrl()
  @IsOptional()
  shieldUrl?: string;

  @ApiProperty({
    example: 'argentina',
    description: 'Slug del país (se genera automáticamente si no se proporciona)',
    required: false,
  })
  @IsString()
  @IsOptional()
  slug?: string;
}
