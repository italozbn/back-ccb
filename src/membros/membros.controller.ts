import { Controller, Get, Post, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { MembrosService } from './membros.service';
import { CreateMembroDto } from './dto/create-membro.dto';

@Controller('membros')
export class MembrosController {
  constructor(private readonly service: MembrosService) {}

  @Post()
  create(@Body() dto: CreateMembroDto) {
    return this.service.create(dto);
  }

  @Get()
  async findAll() {
    let dados = await this.service.findAll();
    // console.log('findAll', dados);
    return dados;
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
