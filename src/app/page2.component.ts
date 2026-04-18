import { Component, OnInit, OnDestroy } from '@angular/core';
import { DataService } from './data.service';
import { Subscription } from 'rxjs';
import { NgForOf } from '@angular/common';

@Component({
  selector: 'app-page2',
  templateUrl: './page2.component.html',
  standalone: true,
  imports: [NgForOf],
})
export class Page2Component implements OnInit, OnDestroy {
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
}
