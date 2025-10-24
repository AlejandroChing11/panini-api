import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Player } from '../../players/entities/player.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity({ name: 'teams' })
export class Team {
  @ApiProperty({
    format: 'uuid',
    description: 'Unique identifier',
    uniqueItems: true,
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    example: 'Argentina',
    description: 'País de la selección',
  })
  @Column('text', {
    unique: true,
  })
  country: string;

  @ApiProperty({
    example: 'CONMEBOL',
    description: 'Confederación a la que pertenece',
    enum: ['CONMEBOL', 'CONCACAF', 'UEFA', 'CAF', 'AFC', 'OFC'],
  })
  @Column('text')
  confederation: string;

  @ApiProperty({
    example: 3,
    description: 'Número de veces campeón del mundo',
    default: 0,
  })
  @Column('int', {
    default: 0,
  })
  worldCupTitles: number;

  @ApiProperty({
    example: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Flag_of_Argentina.svg/1200px-Flag_of_Argentina.svg.png',
    description: 'URL del escudo de la selección',
    nullable: true,
  })
  @Column('text', {
    nullable: true,
  })
  shieldUrl: string;

  @ApiProperty({
    example: 'argentina',
    description: 'Slug del país',
    uniqueItems: true,
  })
  @Column('text', {
    unique: true,
  })
  slug: string;

  @ApiProperty({
    type: () => Player,
    isArray: true,
    description: 'Lista de jugadores de la selección',
  })
  @OneToMany(() => Player, (player) => player.team, {
    cascade: true,
    eager: true,
  })
  players?: Player[];

  @BeforeInsert()
  checkSlugInsert() {
    if (!this.slug) {
      this.slug = this.country;
    }
    this.slug = this.slug
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replaceAll(' ', '_')
      .replaceAll("'", '');
  }

  @BeforeUpdate()
  checkSlugUpdate() {
    if (this.slug) {
      this.slug = this.slug
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replaceAll(' ', '_')
        .replaceAll("'", '');
    }
  }
}
