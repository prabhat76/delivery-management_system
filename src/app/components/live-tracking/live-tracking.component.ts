import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeliveryPartnerService } from '../../services/delivery-partner.service';

@Component({
  selector: 'app-live-tracking',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="live-tracking">
      <h2>📍 Live Tracking</h2>
      <div class="partners-list">
        <div *ngFor="let partner of livePartners" class="partner-card">
          <div class="partner-info">
            <h4>{{ partner.name }}</h4>
            <span class="status" [class]="partner.status">{{ partner.status }}</span>
          </div>
          <div class="location-info">
            <p>📍 {{ partner.currentLocation }}</p>
            <p>🕒 {{ partner.lastUpdate | date:'short' }}</p>
          </div>
          <div class="map-preview">
            <iframe 
              [src]="getMapUrl(partner.lat, partner.lon)"
              width="100%" 
              height="150"
              style="border:0; border-radius:8px"
              loading="lazy">
            </iframe>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./live-tracking.component.scss']
})
export class LiveTrackingComponent implements OnInit {
  livePartners: any[] = [];

  constructor(private deliveryService: DeliveryPartnerService) {}

  ngOnInit() {
    this.deliveryService.getLivePartners().subscribe(partners => {
      this.livePartners = partners;
    });
  }

  getMapUrl(lat: number, lon: number): string {
    return `https://www.google.com/maps/embed/v1/view?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dOWTgHz-TvSFQ4&center=${lat},${lon}&zoom=15`;
  }
}