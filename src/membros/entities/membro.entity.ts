import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('membro')
export class Membro {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  nome: string;

  @Column({ length: 255, nullable: true })
  responsavel: string | null;

  @Column({ type: 'date', nullable: true })
  dataNascimento: string | null;

  @Column({ length: 1 })
  sexo: string;
}
