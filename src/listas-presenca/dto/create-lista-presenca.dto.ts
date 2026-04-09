export class CreateListaPresencaDto {
  cultoId: number;
  servico: string;
  data: string;
  hora: string;
  atendidoPor?: string;
  responsavel?: string;
  pessoas: Array<{
    membroId: number;
    nome: string;
    responsavel?: string | null;
    sexo?: string | null;
    presente: boolean;
  }>;
  resumo: { meninas: number; meninos: number };
  faltantes: string[];
}
