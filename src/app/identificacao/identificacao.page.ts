import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-identificacao',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule],
  templateUrl: './identificacao.page.html',
  styleUrls: ['./identificacao.page.scss'],
})
export class IdentificacaoPage {}