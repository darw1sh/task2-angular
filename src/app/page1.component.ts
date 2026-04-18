import { Component, OnInit, OnDestroy } from '@angular/core';
import { DataService } from './data.service';
import { Subscription } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { NgForOf } from '@angular/common';

@Component({
  selector: 'app-page1',
  templateUrl: './page1.component.html',
  standalone: true,
  imports: [FormsModule, NgForOf],
})
export class Page1Component implements OnInit, OnDestroy {
  inputValue = '';
  items: string[] = [];
  private sub!: Subscription;

  constructor(public dataService: DataService) {}

  ngOnInit() {
    this.sub = this.dataService.data$.subscribe(data => {
      this.items = data;
    });
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

  add() {
    if (this.inputValue.trim()) {
      this.dataService.addItem(this.inputValue.trim());
      this.inputValue = '';
    }
  }
}
