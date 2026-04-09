import { Controller, Get, Post, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { CultosService } from './cultos.service';
import { CreateCultoDto } from './dto/create-culto.dto';

@Controller('cultos')
export class CultosController {
  constructor(private readonly service: CultosService) {}

  @Post()
  create(@Body() dto: CreateCultoDto) {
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

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
