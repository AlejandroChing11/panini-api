import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Team } from '../../teams/entities/team.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity({ name: 'players' })
export class Player {
  @ApiProperty({
    format: 'uuid',
    description: 'Unique identifier',
    uniqueItems: true,
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    example: 'Lionel Messi',
    description: 'Nombre completo del jugador',
  })
  @Column('text')
  name: string;

  @ApiProperty({
    example: 36,
    description: 'Edad del jugador',
  })
  @Column('int')
  age: number;

  @ApiProperty({
    example: 'Inter Miami CF',
    description: 'Equipo de club al que pertenece',
  })
  @Column('text')
  club: string;

  @ApiProperty({
    example: 'https://example.com/messi.jpg',
    description: 'URL de la imagen del jugador',
    nullable: true,
  })
  @Column('text', {
    nullable: true,
  })
  imageUrl: string;

  @ApiProperty({
    example: 95,
    description: 'Estadística de dribling (0-100)',
    minimum: 0,
    maximum: 100,
  })
  @Column('int', {
    default: 50,
  })
  dribbling: number;

  @ApiProperty({
    example: 85,
    description: 'Estadística de velocidad (0-100)',
    minimum: 0,
    maximum: 100,
  })
  @Column('int', {
    default: 50,
  })
  speed: number;

  @ApiProperty({
    example: 90,
    description: 'Estadística de regate (0-100)',
    minimum: 0,
    maximum: 100,
  })
  @Column('int', {
    default: 50,
  })
  tackle: number;

  @ApiProperty({
    example: 92,
    description: 'Estadística de tiro (0-100)',
    minimum: 0,
    maximum: 100,
  })
  @Column('int', {
    default: 50,
  })
  shooting: number;

  @ApiProperty({
    example: 88,
    description: 'Estadística de pase (0-100)',
    minimum: 0,
    maximum: 100,
  })
  @Column('int', {
    default: 50,
  })
  passing: number;

  @ApiProperty({
    example: 70,
    description: 'Estadística de defensa (0-100)',
    minimum: 0,
    maximum: 100,
  })
  @Column('int', {
    default: 50,
  })
  defense: number;

  @ApiProperty({
    example: 80,
    description: 'Estadística física (0-100)',
    minimum: 0,
    maximum: 100,
  })
  @Column('int', {
    default: 50,
  })
  physical: number;

  @ApiProperty({
    type: () => Team,
    description: 'Selección a la que pertenece',
  })
  @ManyToOne(() => Team, (team) => team.players)
  team: Team;
}
