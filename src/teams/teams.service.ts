import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { Team } from './entities/team.entity';
import { PaginationDto } from '../common/dtos/pagination.dto';

@Injectable()
export class TeamsService {
  constructor(
    @InjectRepository(Team)
    private readonly teamRepository: Repository<Team>,
  ) {}

  async create(createTeamDto: CreateTeamDto) {
    try {
      const team = this.teamRepository.create(createTeamDto);
      await this.teamRepository.save(team);
      return team;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async findAll(paginationDto: PaginationDto) {
    const { limit = 10, offset = 0 } = paginationDto;

    const teams = await this.teamRepository.find({
      take: limit,
      skip: offset,
      relations: ['players'],
    });

    return teams;
  }

  async findOne(term: string) {
    let team: Team;

    // Check if it's a UUID
    if (term.match(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)) {
      team = await this.teamRepository.findOne({
        where: { id: term },
        relations: ['players'],
      });
    } else {
      // Search by slug or country
      const queryBuilder = this.teamRepository.createQueryBuilder('team');
      team = await queryBuilder
        .where('LOWER(team.slug) = LOWER(:slug) OR LOWER(team.country) = LOWER(:country)', {
          slug: term.toLowerCase(),
          country: term.toLowerCase(),
        })
        .leftJoinAndSelect('team.players', 'players')
        .getOne();
    }

    if (!team) {
      throw new NotFoundException(`Team with term "${term}" not found`);
    }

    return team;
  }

  async update(id: string, updateTeamDto: UpdateTeamDto) {
    const team = await this.teamRepository.preload({
      id: id,
      ...updateTeamDto,
    });

    if (!team) {
      throw new NotFoundException(`Team with id "${id}" not found`);
    }

    try {
      await this.teamRepository.save(team);
      return team;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async remove(id: string) {
    const team = await this.findOne(id);
    await this.teamRepository.remove(team);
    return { message: `Team "${team.country}" removed successfully` };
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
