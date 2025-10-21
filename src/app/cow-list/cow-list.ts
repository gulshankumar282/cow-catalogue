import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import getCows from '../data/data';

@Component({
  selector: 'app-cow-list',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './cow-list.html',
  styleUrl: './cow-list.scss'
})

export class CowList {
  cows: Cow[] = [];
  currentView: 'list' | 'add' | 'detail' = 'list';
  selectedCow: Cow | null = null;
  searchTerm: string = '';
  statusFilter: string = '';
  penFilter: string = '';
  showFilters: boolean = false;
  cowForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.loadCows();
    this.initializeForm();
  }

  initializeForm() {
    this.cowForm = this.fb.group({
      earTag: ['', [Validators.required, this.duplicateEarTagValidator.bind(this)]],
      sex: ['', Validators.required],
      pen: ['', Validators.required],
      status: ['Active', Validators.required],
      weight: ['', [Validators.min(0.01)]]
    });
  }

  duplicateEarTagValidator(control: any) {
    const earTag = control.value;
    const exists = this.cows.some(cow => cow.earTag.toLowerCase() === earTag.toLowerCase());
    return exists ? { duplicate: true } : null;
  }

  loadCows() {
    const stored = localStorage.getItem('cowCatalog');
    if (stored) {
      this.cows = JSON.parse(stored).map((cow: any) => ({
        ...cow,
        events: cow.events.map((e: any) => ({ ...e, date: new Date(e.date) }))
      }));
    } else {
      this.cows = this.getInitialData();
      this.saveCows();
    }
  }

  saveCows() {
    localStorage.setItem('cowCatalog', JSON.stringify(this.cows));
  }

  getInitialData(): Cow[] {
    return getCows();
  }

  getFilteredCows(): Cow[] {
    return this.cows.filter(cow => {
      const matchesSearch = this.searchTerm === '' || 
        cow.earTag.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesStatus = this.statusFilter === '' || cow.status === this.statusFilter;
      const matchesPen = this.penFilter === '' || cow.pen === this.penFilter;
      return matchesSearch && matchesStatus && matchesPen;
    });
  }

  getUniquePens(): string[] {
    return [...new Set(this.cows.map(cow => cow.pen))].sort();
  }

  toggleFilters() {
    this.showFilters = !this.showFilters;
  }

  clearFilters() {
    this.statusFilter = '';
    this.penFilter = '';
  }

  openAddForm() {
    this.currentView = 'add';
    this.cowForm.reset({ status: 'Active' });
  }

  saveCow() {
    if (this.cowForm.valid) {
      const formValue = this.cowForm.value;
      const newCow: Cow = {
        id: Date.now().toString(),
        earTag: formValue.earTag,
        sex: formValue.sex,
        pen: formValue.pen,
        status: formValue.status,
        weight: formValue.weight || undefined,
        events: [
          {
            type: 'Added',
            date: new Date(),
            details: 'Initial registration',
            weight: formValue.weight || undefined
          }
        ]
      };
      this.cows.push(newCow);
      this.saveCows();
      this.backToList();
    }
  }

  viewCowDetail(cow: Cow) {
    this.selectedCow = cow;
    this.currentView = 'detail';
  }

  backToList() {
    this.currentView = 'list';
    this.selectedCow = null;
  }

  getLastEventDate(cow: Cow): Date {
    if (cow.events.length === 0) return new Date();
    return new Date(Math.max(...cow.events.map(e => new Date(e.date).getTime())));
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  }

  getSortedEvents(events: CowEvent[]): CowEvent[] {
    return [...events].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  calculateDailyWeightGain(events: CowEvent[]): string | null {
    const weightEvents = events.filter(e => e.weight).sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    
    if (weightEvents.length < 2) return null;
    
    const first = weightEvents[0];
    const last = weightEvents[weightEvents.length - 1];
    const daysDiff = Math.max(1, 
      (new Date(last.date).getTime() - new Date(first.date).getTime()) / (1000 * 60 * 60 * 24)
    );
    const weightDiff = last.weight! - first.weight!;
    
    return (weightDiff / daysDiff).toFixed(2) + ' kg/day';
  }
}
