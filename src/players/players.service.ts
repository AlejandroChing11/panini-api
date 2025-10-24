import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';
import { Player } from './entities/player.entity';
import { PaginationDto } from '../common/dtos/pagination.dto';
import { Team } from '../teams/entities/team.entity';

@Injectable()
export class PlayersService {
  constructor(
    @InjectRepository(Player)
    private readonly playerRepository: Repository<Player>,
    @InjectRepository(Team)
    private readonly teamRepository: Repository<Team>,
  ) {}

  async create(createPlayerDto: CreatePlayerDto) {
    try {
      const { teamId, ...playerData } = createPlayerDto;

      // Verificar que el equipo existe
      const team = await this.teamRepository.findOne({
        where: { id: teamId },
      });

      if (!team) {
        throw new NotFoundException(`Team with id "${teamId}" not found`);
      }

      const player = this.playerRepository.create({
        ...playerData,
        team,
      });

      await this.playerRepository.save(player);
      return player;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async findAll(paginationDto: PaginationDto) {
    const { limit = 10, offset = 0 } = paginationDto;

    const players = await this.playerRepository.find({
      take: limit,
      skip: offset,
      relations: ['team'],
    });

    return players;
  }

  async findByTeam(teamId: string, paginationDto: PaginationDto) {
    const { limit = 10, offset = 0 } = paginationDto;

    const team = await this.teamRepository.findOne({
      where: { id: teamId },
    });

    if (!team) {
      throw new NotFoundException(`Team with id "${teamId}" not found`);
    }

    const players = await this.playerRepository.find({
      where: { team: { id: teamId } },
      take: limit,
      skip: offset,
      relations: ['team'],
    });

    return players;
  }

  async findOne(id: string) {
    const player = await this.playerRepository.findOne({
      where: { id },
      relations: ['team'],
    });

    if (!player) {
      throw new NotFoundException(`Player with id "${id}" not found`);
    }

    return player;
  }

  async update(id: string, updatePlayerDto: UpdatePlayerDto) {
    const { teamId, ...playerData } = updatePlayerDto;

    const player = await this.playerRepository.preload({
      id: id,
      ...playerData,
    });

    if (!player) {
      throw new NotFoundException(`Player with id "${id}" not found`);
    }

    // Si se proporciona un nuevo teamId, actualizar la relación
    if (teamId) {
      const team = await this.teamRepository.findOne({
        where: { id: teamId },
      });

      if (!team) {
        throw new NotFoundException(`Team with id "${teamId}" not found`);
      }

      player.team = team;
    }

    try {
      await this.playerRepository.save(player);
      return player;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async remove(id: string) {
    const player = await this.findOne(id);
    await this.playerRepository.remove(player);
    return { message: `Player "${player.name}" removed successfully` };
  }

  private handleDBExceptions(error: any) {
    if (error.code === '23505') {
      throw new BadRequestException(error.detail);
    }

    console.log(error);
    throw new InternalServerErrorException(
      'Unexpected error, check server logs',
    );
  }
}
