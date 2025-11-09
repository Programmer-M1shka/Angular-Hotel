import { Component, DoCheck } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.css'],
})
export class NavigationComponent implements DoCheck {
  currentUrl!: string;

  constructor(public router: Router) {}

  ngDoCheck(): void {
    this.getUrl();
  }

  getUrl() {
    this.currentUrl = this.router.url;
  }
}
