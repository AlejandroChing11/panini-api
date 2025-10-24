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
import { PlayersService } from './players.service';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';
import { PaginationDto } from '../common/dtos/pagination.dto';
import { Player } from './entities/player.entity';

@ApiTags('Players')
@Controller('players')
export class PlayersController {
  constructor(private readonly playersService: PlayersService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo jugador' })
  @ApiResponse({
    status: 201,
    description: 'Jugador creado exitosamente',
    type: Player,
  })
  @ApiResponse({ status: 400, description: 'Bad Request' })
  create(@Body() createPlayerDto: CreatePlayerDto) {
    return this.playersService.create(createPlayerDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los jugadores' })
  @ApiResponse({
    status: 200,
    description: 'Lista de jugadores',
    type: [Player],
  })
  findAll(@Query() paginationDto: PaginationDto) {
    return this.playersService.findAll(paginationDto);
  }

  @Get('team/:teamId')
  @ApiOperation({ summary: 'Obtener jugadores por equipo' })
  @ApiResponse({
    status: 200,
    description: 'Lista de jugadores del equipo',
    type: [Player],
  })
  @ApiResponse({ status: 404, description: 'Equipo no encontrado' })
  findByTeam(
    @Param('teamId') teamId: string,
    @Query() paginationDto: PaginationDto,
  ) {
    return this.playersService.findByTeam(teamId, paginationDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un jugador por ID' })
  @ApiResponse({
    status: 200,
    description: 'Jugador encontrado',
    type: Player,
  })
  @ApiResponse({ status: 404, description: 'Jugador no encontrado' })
  findOne(@Param('id') id: string) {
    return this.playersService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un jugador' })
  @ApiResponse({
    status: 200,
    description: 'Jugador actualizado',
    type: Player,
  })
  @ApiResponse({ status: 404, description: 'Jugador no encontrado' })
  update(@Param('id') id: string, @Body() updatePlayerDto: UpdatePlayerDto) {
    return this.playersService.update(id, updatePlayerDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un jugador' })
  @ApiResponse({ status: 200, description: 'Jugador eliminado' })
  @ApiResponse({ status: 404, description: 'Jugador no encontrado' })
  remove(@Param('id') id: string) {
    return this.playersService.remove(id);
  }
}
