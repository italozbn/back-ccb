import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('foto')
export class Foto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  nome: string;

  @Column({ length: 255 })
  local: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  dia: string | null;

  @Column({ length: 255 })
  filename: string;
}
