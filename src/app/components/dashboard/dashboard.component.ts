import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeliveryPartnerService } from '../../services/delivery-partner.service';
import { LiveTrackingComponent } from '../live-tracking/live-tracking.component';
import { HistoryComponent } from '../history/history.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, LiveTrackingComponent, HistoryComponent],
  template: `
    <div class="dashboard">
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Active Partners</h3>
          <div class="stat-value">{{ activePartners }}</div>
        </div>
        <div class="stat-card">
          <h3>Total Deliveries</h3>
          <div class="stat-value">{{ totalDeliveries }}</div>
        </div>
        <div class="stat-card">
          <h3>Avg Distance</h3>
          <div class="stat-value">{{ avgDistance }} km</div>
        </div>
      </div>
      
      <div class="main-content">
        <div class="live-section">
          <app-live-tracking></app-live-tracking>
        </div>
        <div class="history-section">
          <app-history></app-history>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, OnDestroy {
  activePartners = 0;
  totalDeliveries = 0;
  avgDistance = 0;

  constructor(private deliveryService: DeliveryPartnerService) {}

  ngOnInit() {
    this.loadStats();
    this.deliveryService.startLiveTracking();
  }

  ngOnDestroy() {
    this.deliveryService.stopLiveTracking();
  }

  loadStats() {
    this.deliveryService.getStats().subscribe(stats => {
      this.activePartners = stats.activePartners;
      this.totalDeliveries = stats.totalDeliveries;
      this.avgDistance = stats.avgDistance;
    });
  }
}