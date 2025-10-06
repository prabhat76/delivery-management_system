import { Injectable } from '@angular/core';
import { Observable, of, interval } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DeliveryPartnerService {
  private mockPartners = [
    { id: '1', name: 'John Doe', status: 'active', lat: 28.6139, lon: 77.2090, currentLocation: 'Connaught Place, Delhi' },
    { id: '2', name: 'Jane Smith', status: 'delivering', lat: 28.5355, lon: 77.3910, currentLocation: 'Noida Sector 18' },
    { id: '3', name: 'Mike Johnson', status: 'idle', lat: 28.4595, lon: 77.0266, currentLocation: 'Gurgaon Cyber City' }
  ];

  private mockHistory = [
    {
      id: '1',
      partnerId: '1',
      partnerName: 'John Doe',
      date: '2024-01-15T10:30:00',
      route: 'Delhi → Noida → Ghaziabad',
      distance: 45.2,
      duration: '2h 15m',
      status: 'completed',
      waypoints: '28.6139,77.2090|28.5355,77.3910|28.6692,77.4538'
    },
    {
      id: '2',
      partnerId: '2',
      partnerName: 'Jane Smith',
      date: '2024-01-15T14:20:00',
      route: 'Gurgaon → Delhi → Faridabad',
      distance: 38.7,
      duration: '1h 45m',
      status: 'completed',
      waypoints: '28.4595,77.0266|28.6139,77.2090|28.4089,77.3178'
    }
  ];

  startLiveTracking() {
    // Simulate live tracking updates
    interval(5000).subscribe(() => {
      this.updatePartnerLocations();
    });
  }

  stopLiveTracking() {
    // Stop tracking logic
  }

  getLivePartners(): Observable<any[]> {
    return of(this.mockPartners.map(partner => ({
      ...partner,
      lastUpdate: new Date()
    })));
  }

  getAllPartners(): Observable<any[]> {
    return of(this.mockPartners);
  }

  getDeliveryHistory(): Observable<any[]> {
    return of(this.mockHistory);
  }

  getStats(): Observable<any> {
    return of({
      activePartners: this.mockPartners.filter(p => p.status === 'active').length,
      totalDeliveries: this.mockHistory.length,
      avgDistance: this.mockHistory.reduce((sum, h) => sum + h.distance, 0) / this.mockHistory.length
    });
  }

  private updatePartnerLocations() {
    // Simulate location updates
    this.mockPartners.forEach(partner => {
      partner.lat += (Math.random() - 0.5) * 0.001;
      partner.lon += (Math.random() - 0.5) * 0.001;
    });
  }
}