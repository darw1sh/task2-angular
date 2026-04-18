import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DataService {
  private dataSubject = new BehaviorSubject<string[]>(['Initial Value']);
  data$: Observable<string[]> = this.dataSubject.asObservable();

  addItem(newItem: string) {
    const current = this.dataSubject.value;
    this.dataSubject.next([...current, newItem]);
  }
}
