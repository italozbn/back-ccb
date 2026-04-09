import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  ParseIntPipe,
  UseInterceptors,
  UploadedFile,
  Body,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { FotosService } from './fotos.service';
import { existsSync, mkdirSync } from 'fs';
import { resolveUploadDir } from '../common/upload-dir';

const uploadDir = resolveUploadDir();
if (!existsSync(uploadDir)) mkdirSync(uploadDir, { recursive: true });

const storage = diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniq = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = extname(file.originalname) || '.jpg';
    cb(null, `${uniq}${ext}`);
  },
});

@Controller('fotos')
export class FotosController {
  constructor(private readonly service: FotosService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage,
      limits: { fileSize: 10 * 1024 * 1024 },
      fileFilter: (req, file, cb) => {
        if (!file.mimetype.match(/\/(jpeg|jpg|png|gif|webp)$/)) {
          return cb(new BadRequestException('Apenas imagens são permitidas'), false);
        }
        cb(null, true);
      },
    }),
  )
  async create(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: { nome?: string; local?: string; dia?: string },
  ) {
    const nome = body?.nome?.trim();
    const local = body?.local?.trim();
    const dia = body?.dia?.trim() || null;
    if (!file || !nome || !local) {
      throw new BadRequestException('Envie nome, local e arquivo (multipart/form-data)');
    }
    return this.service.create(nome, local, dia || null, file.filename);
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
