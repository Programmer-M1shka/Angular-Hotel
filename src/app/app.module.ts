import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavigationComponent } from './navigation/navigation.component';
import { HomeComponent } from './home/home.component';
import { RoomsComponent } from './rooms/rooms.component';
import { HotelsComponent } from './hotels/hotels.component';
import { BookedRoomsComponent } from './booked-rooms/booked-rooms.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { FooterComponent } from './footer/footer.component';
import { DetailsComponent } from './details/details.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { LoadingComponent } from './loading/loading.component';
import { InterceptService } from './intercept.service';
import { HotelRoomsComponent } from './hotel-rooms/hotel-rooms.component';
import { HotelFilterComponent } from './hotel-filter/hotel-filter.component';
import { CommonModule } from '@angular/common';


@NgModule({
declarations: [
    AppComponent,
    NavigationComponent,
    HomeComponent,
    RoomsComponent,
    HotelsComponent,
    BookedRoomsComponent,
    FooterComponent,
    DetailsComponent,
    LoadingComponent,
    HotelRoomsComponent,      // ✓ დამატებულია
    HotelFilterComponent,     // ✓ დამატებულია
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FontAwesomeModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule

  ],
  providers: [
    provideClientHydration(),
    {
      provide: HTTP_INTERCEPTORS,
      useClass:InterceptService,
      multi:true,
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
