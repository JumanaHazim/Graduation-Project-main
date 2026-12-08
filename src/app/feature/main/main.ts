import { Component } from '@angular/core';

import { nav } from '../../layout/nav/nav';
import { Sidebar } from '../../layout/sidebar/sidebar';
import { Home } from './home/home';
import { AboutUs } from './about-us/about-us';
import { Property } from './property/property';
import { Contact } from './contact/contact';
import { Footer } from './footer/footer';
import { Review } from './review/review';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [nav, Sidebar, Home, AboutUs, Property, Contact, Footer,Review],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {
  isSidebarOpen = false;

  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar(): void {
    this.isSidebarOpen = false;
  }
}
