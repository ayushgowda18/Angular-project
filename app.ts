// app.component.ts
import { Component, signal } from '@angular/core';
import { NavigationEnd, Router, RouterModule, RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";
import { Footer } from "./footer/footer";
import { CommonModule, NgIf } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, NgIf, Footer, CommonModule ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('project01');
  showLayout = true; //This variable decides whether to show the layout (like the navbar and footer).

  constructor(private router: Router) {
    const hiddenRoutes = [ '/', '/login', '/register',];  //Define Routes Where Layout Should Be Hidden

    const updateLayout = (url: string) => {
      const cleanUrl = url.split('?')[0].split('#')[0]; //Remove query params (?) and hash (#) from the URL
      console.log('Current route:', cleanUrl);
      this.showLayout = !hiddenRoutes.some(route =>cleanUrl === route || cleanUrl.startsWith(route + '/')); //// Hide layout if the route is in the hiddenRoutes list
    };
  
    // Initial check
    updateLayout(this.router.url); //This line runs the function once immediately, using the current route when the page loads.

    // Update on navigation
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        updateLayout(event.urlAfterRedirects);
      }
    });
  }
}
