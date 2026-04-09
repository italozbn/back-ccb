import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('aniversariante')
export class Aniversariante {
  @PrimaryGeneratedColumn({ name: 'Id' })
  id: number;

  /** Coluna Data no banco (data de nascimento / aniversário) */
  @Column({ type: 'datetime', nullable: true, name: 'Data' })
  data: Date | string | null;

  @Column({ type: 'varchar' })
  nome: string;

  @Column({ type: 'varchar', nullable: true })
  responsavel: string | null;
}
