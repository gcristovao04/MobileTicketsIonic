import { Component } from '@angular/core';
import { TicketService } from '../services/ticket.service';
import { Ticket } from '../models/ticket.model';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false // Importante para não dar erro de módulo
})
export class Tab1Page {
  ultimaSenhaEmitida: Ticket | null = null;

  constructor(private ticketService: TicketService) {}

  solicitarSenha(tipo: 'SP' | 'SG' | 'SE') {
    const resultado = this.ticketService.gerarSenha(tipo);

    // Se o serviço retornar uma string, é a mensagem de "Sistema Fechado"
    if (typeof resultado === 'string') {
      alert(resultado);
    } else {
      this.ultimaSenhaEmitida = resultado;
      // Opcional: Alerta de confirmação
      console.log('Senha gerada com sucesso:', resultado.id);
    }
  }
}