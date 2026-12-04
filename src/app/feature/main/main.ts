import { Component } from '@angular/core';

import { nav } from '../../layout/nav/nav';
import { Home } from './home/home';
import { AboutUs } from './about-us/about-us';
import { Property } from './property/property';
import { Contact } from './contact/contact';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [nav, Home, AboutUs, Property, Contact],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {}
