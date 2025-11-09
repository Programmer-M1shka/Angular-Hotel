import { Component, OnInit } from '@angular/core';
import { faStar } from '@fortawesome/free-regular-svg-icons';
import { ApiService } from '../../Services/api.service';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome'; 
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {
  star = faStar;

  constructor(public api: ApiService) {}

  public favouriteRooms!: any;

  ngOnInit(): void {
    this.getFavRooms();
  }

  getFavRooms() {
    this.api.getRooms().subscribe((data: any) => {
      this.favouriteRooms = data.rooms;
      console.log(data);
    });
  }
}
