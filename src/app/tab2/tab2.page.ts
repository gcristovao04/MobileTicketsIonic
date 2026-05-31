import { Component } from '@angular/core';
import { TicketService } from '../services/ticket.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false
})
export class Tab2Page {
  // Ao usar 'public', o HTML consegue ler o serviço diretamente
  constructor(public ticketService: TicketService) {}
}