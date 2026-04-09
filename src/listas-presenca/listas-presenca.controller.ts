import { Controller, Get, Post, Body, Param, ParseIntPipe } from '@nestjs/common';
import { ListasPresencaService } from './listas-presenca.service';
import { CreateListaPresencaDto } from './dto/create-lista-presenca.dto';

@Controller('listas-presenca')
export class ListasPresencaController {
  constructor(private readonly service: ListasPresencaService) {}

  @Post()
  create(@Body() dto: CreateListaPresencaDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }
}
