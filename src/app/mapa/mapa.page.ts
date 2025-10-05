import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import * as L from 'leaflet';
import axios from 'axios';


@Component({
  selector: 'app-mapa',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule, FormsModule],
  templateUrl: './mapa.page.html',
  styleUrls: ['./mapa.page.scss'],
})
export class MapaPage implements AfterViewInit {
  map: any;
  cep = '';
  numero = '';
  enderecos: any[] = [];

  ngAfterViewInit() {
  setTimeout(() => {
    this.map = L.map('map').setView([-22.9, -43.2], 13);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);
    this.map.invalidateSize();
  }, 0);
}

  async salvarEndereco() {
  if (!this.cep || !this.numero) {
    alert('Preencha o CEP e o número.');
    return;
  }

  try {
    const viaCep = await axios.get(`https://viacep.com.br/ws/${this.cep}/json/`);
    if (viaCep.data.erro) {
      alert('CEP inválido.');
      return;
    }

    const endereco = `${viaCep.data.logradouro}, ${this.numero}, ${viaCep.data.localidade}`;
    const geo = await axios.get(`https://nominatim.openstreetmap.org/search`, {
      params: {
        format: 'json',
        q: endereco
      }
    });

    if (!geo.data || geo.data.length === 0) {
      alert('Endereço não encontrado no mapa.');
      return;
    }

    const lat = parseFloat(geo.data[0].lat);
    const lon = parseFloat(geo.data[0].lon);

    console.log('Coordenadas:', lat, lon); // ✅ Verifique no console

    // ✅ Adiciona marcador
const icon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  shadowSize: [41, 41]
});

L.marker([lat, lon], { icon }).addTo(this.map).bindPopup(endereco).openPopup();

    this.map.setView([lat, lon], 16); // Centraliza no local
    this.enderecos.push({ endereco, lat, lon });
  } catch (error) {
    console.error('Erro ao salvar endereço:', error);
    alert('Erro ao buscar o endereço.');
  }
}}