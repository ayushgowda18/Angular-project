import { CommonModule, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { loginService} from '../services/login.service';



@Component({
  selector: 'app-login',
  standalone:true,
  imports: [FormsModule, CommonModule, RouterLink,  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  username: string="";
  password: string="";
  constructor(private router:Router, private loginService: loginService){}  //injuct router and login service

  onLoginClick(event:Event){
    event.preventDefault(); //prevents page reload

    console.log("Hello");

    if(!this.username || !this.password){
      alert('please enter all the credintiles');
    }

    if (!this.username){
      alert('plese enter correct username');
      return;
    }
    if(!this.password){
      alert('please enter correct password');
      return;
    }

    
    //call the login service to validate username and password 
    this.loginService.validateUser(this.username, this.password).subscribe(isValid => {
      if (isValid){
        this.router.navigate(['/home']);
        alert('login sucessfull');
      }
      else{
        alert('invalid username or password ');
      }
      

    });
  }
}