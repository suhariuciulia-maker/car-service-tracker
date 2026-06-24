import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { ServiceStatsComponent } from './service-stats/service-stats';

interface CarService {
  id: string;
  type: string;
  cost: number;
  date: string;
  mileage: number;
  serviceName: string;
}

type SortColumn = 'type' | 'cost' | 'date' | 'mileage' | 'serviceName';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, FormsModule, NzButtonModule, ServiceStatsComponent],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class ServicesComponent {
  private readonly storageKey = 'carServices';

  services = signal<CarService[]>(this.loadServices());

  searchTerm = signal('');
  sortColumn = signal<SortColumn>('date');
  sortDirection = signal<'asc' | 'desc'>('desc');

  newService: CarService = {
    id: '',
    type: '',
    cost: 0,
    date: '',
    mileage: 0,
    serviceName: ''
  };

  editingId: string | null = null;

  editedService: CarService = {
    id: '',
    type: '',
    cost: 0,
    date: '',
    mileage: 0,
    serviceName: ''
  };

  constructor(private router: Router) {}

  totalCost = computed(() =>
    this.services().reduce((sum, service) => sum + service.cost, 0)
  );

  filteredServices = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();

    const filtered = this.services().filter(service =>
      service.type.toLowerCase().includes(term) ||
      service.serviceName.toLowerCase().includes(term) ||
      service.date.toLowerCase().includes(term) ||
      service.cost.toString().includes(term) ||
      service.mileage.toString().includes(term)
    );

    return filtered.sort((a, b) => {
      const column = this.sortColumn();
      const direction = this.sortDirection() === 'asc' ? 1 : -1;

      if (a[column] < b[column]) return -1 * direction;
      if (a[column] > b[column]) return 1 * direction;
      return 0;
    });
  });

  addService() {
    if (!this.isServiceValid(this.newService)) {
      alert('Completeaza toate campurile corect!');
      return;
    }

    const serviceToAdd: CarService = {
      ...this.newService,
      id: Date.now().toString()
    };

    this.services.update(current => {
      const updated = [...current, serviceToAdd];
      this.saveServices(updated);
      return updated;
    });

    this.newService = {
      id: '',
      type: '',
      cost: 0,
      date: '',
      mileage: 0,
      serviceName: ''
    };
  }

  deleteService(id: string) {
    this.services.update(current => {
      const updated = current.filter(service => service.id !== id);
      this.saveServices(updated);
      return updated;
    });
  }

  startEdit(service: CarService) {
    this.editingId = service.id;
    this.editedService = { ...service };
  }

  saveEdit() {
    if (!this.isServiceValid(this.editedService)) {
      alert('Completeaza toate campurile corect!');
      return;
    }

    this.services.update(current => {
      const updated = current.map(service =>
        service.id === this.editingId ? { ...this.editedService } : service
      );

      this.saveServices(updated);
      return updated;
    });

    this.cancelEdit();
  }

  cancelEdit() {
    this.editingId = null;
    this.editedService = {
      id: '',
      type: '',
      cost: 0,
      date: '',
      mileage: 0,
      serviceName: ''
    };
  }

  onSearch(value: string) {
    this.searchTerm.set(value);
  }

  clearSearch() {
    this.searchTerm.set('');
  }

  sortBy(column: SortColumn) {
    if (this.sortColumn() === column) {
      this.sortDirection.set(this.sortDirection() === 'asc' ? 'desc' : 'asc');
    } else {
      this.sortColumn.set(column);
      this.sortDirection.set('asc');
    }
  }

  logout() {
    localStorage.removeItem('user');
    sessionStorage.removeItem('user');
    this.router.navigate(['/']);
  }

  private isServiceValid(service: CarService): boolean {
    return !!service.type &&
      !!service.date &&
      !!service.serviceName &&
      service.cost > 0 &&
      service.mileage > 0;
  }

  private saveServices(services: CarService[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(services));
  }

  private loadServices(): CarService[] {
    const savedServices = localStorage.getItem(this.storageKey);

    if (savedServices) {
      return JSON.parse(savedServices);
    }

    return [
      {
        id: '1',
        type: 'Schimb ulei',
        cost: 300,
        date: '2025-03-10',
        mileage: 120000,
        serviceName: 'AutoFix Brasov'
      },
      {
        id: '2',
        type: 'Placute frana',
        cost: 500,
        date: '2025-02-15',
        mileage: 118000,
        serviceName: 'Service Rapid'
      }
    ];
  }
}