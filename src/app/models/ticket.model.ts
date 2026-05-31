export interface Ticket {
  id: string;              // Ex: 250619-SP01 (AnoMesDia-TipoSequencial) 
  tipo: 'SP' | 'SG' | 'SE'; // Tipos: Prioritária, Geral ou Exame [cite: 32, 35, 37]
  dataEmissao: Date;        // Data e hora da emissão 
  dataAtendimento?: Date;   // Data e hora do atendimento (opcional até ser atendido) 
  guiche?: number;          // Número do guichê responsável 
  atendido: boolean;        // Para controlar se houve o SA ou se foi descartada [cite: 58, 74]
}