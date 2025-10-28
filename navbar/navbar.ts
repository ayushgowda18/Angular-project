import { Component,  } from '@angular/core';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { loginService } from '../services/login.service';


@Component({
  selector: 'app-navbar',
  standalone:true,
  imports: [RouterModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar{
  constructor (private router:Router, private loginService: loginService){}
  
  logOut(){
    this.loginService.logout();   // Calls the logout method in the login service (probably clears session)
    this.router.navigate(['']);
  }

  //Navbar toggle
  navbarOpen = false;   

  toggleNavbar(){
    this.navbarOpen =!this.navbarOpen;
  }

}
