import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeliveryPartnerService } from '../../services/delivery-partner.service';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="history">
      <h2>📊 Delivery History</h2>
      <div class="filters">
        <select (change)="filterByPartner($event)" class="filter-select">
          <option value="">All Partners</option>
          <option *ngFor="let partner of allPartners" [value]="partner.id">
            {{ partner.name }}
          </option>
        </select>
        <input type="date" (change)="filterByDate($event)" class="filter-date">
      </div>
      
      <div class="history-list">
        <div *ngFor="let delivery of filteredHistory" class="delivery-card">
          <div class="delivery-header">
            <h4>{{ delivery.partnerName }}</h4>
            <span class="delivery-date">{{ delivery.date | date:'short' }}</span>
          </div>
          <div class="delivery-details">
            <p><strong>Route:</strong> {{ delivery.route }}</p>
            <p><strong>Distance:</strong> {{ delivery.distance }} km</p>
            <p><strong>Duration:</strong> {{ delivery.duration }}</p>
            <p><strong>Status:</strong> 
              <span [class]="'status-' + delivery.status">{{ delivery.status }}</span>
            </p>
          </div>
          <div class="route-map">
            <iframe 
              [src]="getRouteMapUrl(delivery.waypoints)"
              width="100%" 
              height="200"
              style="border:0; border-radius:8px"
              loading="lazy">
            </iframe>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./history.component.scss']
})
export class HistoryComponent implements OnInit {
  allPartners: any[] = [];
  deliveryHistory: any[] = [];
  filteredHistory: any[] = [];

  constructor(private deliveryService: DeliveryPartnerService) {}

  ngOnInit() {
    this.loadHistory();
    this.loadPartners();
  }

  loadHistory() {
    this.deliveryService.getDeliveryHistory().subscribe(history => {
      this.deliveryHistory = history;
      this.filteredHistory = history;
    });
  }

  loadPartners() {
    this.deliveryService.getAllPartners().subscribe(partners => {
      this.allPartners = partners;
    });
  }

  filterByPartner(event: any) {
    const partnerId = event.target.value;
    this.applyFilters(partnerId, undefined);
  }

  filterByDate(event: any) {
    const date = event.target.value;
    this.applyFilters(undefined, date);
  }

  applyFilters(partnerId?: string, date?: string) {
    this.filteredHistory = this.deliveryHistory.filter(delivery => {
      const partnerMatch = !partnerId || delivery.partnerId === partnerId;
      const dateMatch = !date || delivery.date.includes(date);
      return partnerMatch && dateMatch;
    });
  }

  getRouteMapUrl(waypoints: string): string {
    return `https://www.google.com/maps/embed/v1/directions?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dOWTgHz-TvSFQ4&origin=${waypoints.split('|')[0]}&destination=${waypoints.split('|').pop()}&waypoints=${waypoints.split('|').slice(1, -1).join('|')}`;
  }
}