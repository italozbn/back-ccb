import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Foto } from './entities/foto.entity';
import * as fs from 'fs';
import * as path from 'path';
import { resolveUploadDir } from '../common/upload-dir';

@Injectable()
export class FotosService {
  private readonly uploadDir: string;

  constructor(
    @InjectRepository(Foto)
    private readonly repo: Repository<Foto>,
  ) {
    this.uploadDir = resolveUploadDir();
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  async create(
    nome: string,
    local: string,
    dia: string | null,
    filename: string,
  ): Promise<Foto> {
    const foto = this.repo.create({ nome, local, dia, filename });
    let lastError: unknown;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        return await this.repo.save(foto);
      } catch (err) {
        lastError = err;
        const msg = String(err?.message || '');
        if ((msg.includes('ECONNRESET') || msg.includes('ECONNREFUSED')) && attempt < 3) {
          await new Promise((r) => setTimeout(r, 500 * attempt));
        } else {
          throw err;
        }
      }
    }
    throw lastError;
  }

  async findAll(): Promise<Foto[]> {
    return this.repo.find({ order: { id: 'DESC' } });
  }

  async findOne(id: number): Promise<Foto | null> {
    return this.repo.findOne({ where: { id } });
  }

  async remove(id: number): Promise<void> {
    const foto = await this.repo.findOne({ where: { id } });
    if (foto) {
      const filePath = path.join(this.uploadDir, foto.filename);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      await this.repo.delete(id);
    }
  }

  getUploadDir(): string {
    return this.uploadDir;
  }
}
