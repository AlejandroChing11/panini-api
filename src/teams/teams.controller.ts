import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiResponse, ApiOperation } from '@nestjs/swagger';
import { TeamsService } from './teams.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { PaginationDto } from '../common/dtos/pagination.dto';
import { Team } from './entities/team.entity';

@ApiTags('Teams')
@Controller('teams')
export class TeamsController {
  constructor(private readonly teamsService: TeamsService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva selección' })
  @ApiResponse({
    status: 201,
    description: 'Selección creada exitosamente',
    type: Team,
  })
  @ApiResponse({ status: 400, description: 'Bad Request' })
  create(@Body() createTeamDto: CreateTeamDto) {
    return this.teamsService.create(createTeamDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las selecciones' })
  @ApiResponse({
    status: 200,
    description: 'Lista de selecciones',
    type: [Team],
  })
  findAll(@Query() paginationDto: PaginationDto) {
    return this.teamsService.findAll(paginationDto);
  }

  @Get(':term')
  @ApiOperation({
    summary: 'Obtener una selección por ID, slug o país',
  })
  @ApiResponse({
    status: 200,
    description: 'Selección encontrada',
    type: Team,
  })
  @ApiResponse({ status: 404, description: 'Selección no encontrada' })
  findOne(@Param('term') term: string) {
    return this.teamsService.findOne(term);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una selección' })
  @ApiResponse({
    status: 200,
    description: 'Selección actualizada',
    type: Team,
  })
  @ApiResponse({ status: 404, description: 'Selección no encontrada' })
  update(@Param('id') id: string, @Body() updateTeamDto: UpdateTeamDto) {
    return this.teamsService.update(id, updateTeamDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una selección' })
  @ApiResponse({ status: 200, description: 'Selección eliminada' })
  @ApiResponse({ status: 404, description: 'Selección no encontrada' })
  remove(@Param('id') id: string) {
    return this.teamsService.remove(id);
  }
}
