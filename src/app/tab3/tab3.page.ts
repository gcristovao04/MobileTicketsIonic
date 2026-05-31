import { Component } from '@angular/core';
import { TicketService } from '../services/ticket.service';
import { Ticket } from '../models/ticket.model';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false
})
export class Tab3Page {
  guicheNumero: number = 1;
  senhaAtual: Ticket | null = null;

  constructor(private ticketService: TicketService) {}

  chamarProximo() {
    const ticket = this.ticketService.chamarProximo(this.guicheNumero);
    if (ticket) {
      this.senhaAtual = ticket;
    } else {
      alert("Não há senhas na fila ou o expediente encerrou.");
    }
  }
}