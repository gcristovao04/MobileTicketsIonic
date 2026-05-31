import { Injectable } from '@angular/core';
import { Ticket } from '../models/ticket.model';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  private tickets: Ticket[] = [];
  private filaSP: Ticket[] = [];
  private filaSG: Ticket[] = [];
  private filaSE: Ticket[] = [];
  private ultimasChamadas: Ticket[] = [];
  private ultimaFoiPrioritaria: boolean = false;

  constructor() {
    // Ao iniciar o serviço, tenta carregar os dados salvos
    this.carregarDados();
  }

  // --- LOGICA DE PERSISTÊNCIA ---

  private salvarDados() {
    localStorage.setItem('tickets', JSON.stringify(this.tickets));
    localStorage.setItem('filaSP', JSON.stringify(this.filaSP));
    localStorage.setItem('filaSG', JSON.stringify(this.filaSG));
    localStorage.setItem('filaSE', JSON.stringify(this.filaSE));
    localStorage.setItem('ultimasChamadas', JSON.stringify(this.ultimasChamadas));
    localStorage.setItem('ultimaPrioritaria', JSON.stringify(this.ultimaFoiPrioritaria));
  }

  private carregarDados() {
    const t = localStorage.getItem('tickets');
    const fSP = localStorage.getItem('filaSP');
    const fSG = localStorage.getItem('filaSG');
    const fSE = localStorage.getItem('filaSE');
    const uC = localStorage.getItem('ultimasChamadas');
    const uP = localStorage.getItem('ultimaPrioritaria');

    if (t) this.tickets = JSON.parse(t);
    if (fSP) this.filaSP = JSON.parse(fSP);
    if (fSG) this.filaSG = JSON.parse(fSG);
    if (fSE) this.filaSE = JSON.parse(fSE);
    if (uC) this.ultimasChamadas = JSON.parse(uC);
    if (uP) this.ultimaFoiPrioritaria = JSON.parse(uP);
  }

  // --- REGRAS DE NEGÓCIO ---

  gerarSenha(tipo: 'SP' | 'SG' | 'SE'): Ticket | string {
    const agora = new Date();
    const hora = agora.getHours();

    // Regra do PDF: Atendimento das 07h às 17h
    if (hora < 7 || hora >= 17) {
      return "Sistema fechado. Atendimento das 07h às 17h.";
    }

    const novaSenha: Ticket = {
      id: this.formatarID(tipo),
      tipo: tipo,
      dataEmissao: agora,
      atendido: false
    };

    if (tipo === 'SP') this.filaSP.push(novaSenha);
    else if (tipo === 'SE') this.filaSE.push(novaSenha);
    else this.filaSG.push(novaSenha);

    this.tickets.push(novaSenha);
    
    this.salvarDados(); // Persiste a nova senha
    return novaSenha;
  }

  chamarProximo(numeroGuiche: number): Ticket | null {
    let selecionado: Ticket | undefined;

    // Lógica de alternância: [SP] -> [Não-SP]
    if (!this.ultimaFoiPrioritaria && this.filaSP.length > 0) {
      selecionado = this.filaSP.shift();
      this.ultimaFoiPrioritaria = true;
    } else {
      selecionado = this.filaSE.shift() || this.filaSG.shift();
      this.ultimaFoiPrioritaria = false;
      
      if (!selecionado && this.filaSP.length > 0) {
        selecionado = this.filaSP.shift();
        this.ultimaFoiPrioritaria = true;
      }
    }

    if (selecionado) {
      // Regra do PDF: 5% de descarte (não comparecimento)
      if (Math.random() < 0.05) {
        selecionado.atendido = false;
        this.salvarDados();
        return this.chamarProximo(numeroGuiche); 
      }

      selecionado.atendido = true;
      selecionado.dataAtendimento = new Date();
      selecionado.guiche = numeroGuiche;

      this.ultimasChamadas.unshift(selecionado);
      if (this.ultimasChamadas.length > 5) this.ultimasChamadas.pop();
      
      this.salvarDados(); // Persiste a chamada
    }

    return selecionado || null;
  }

  private formatarID(tipo: string): string {
    const d = new Date();
    const ano = d.getFullYear().toString().slice(-2);
    const mes = (d.getMonth() + 1).toString().padStart(2, '0');
    const dia = d.getDate().toString().padStart(2, '0');
    
    // Sequência baseada no total de tickets do mesmo tipo no dia
    const seq = (this.tickets.filter(t => t.tipo === tipo).length + 1)
                .toString().padStart(2, '0');
                
    return `${ano}${mes}${dia}-${tipo}${seq}`;
  }

  getUltimasChamadas() { 
    return this.ultimasChamadas; 
  }

  // Método extra para limpar tudo (útil para testes)
  limparTudo() {
    localStorage.clear();
    location.reload();
  }
}