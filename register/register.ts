import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { loginService } from '../services/login.service';



@Component({
  selector: 'app-register',
  standalone:true,
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  username: string ="";
  email:  string | number ="";
  password: string="";

  constructor(private router:Router, private loginService:loginService){}// this constractor allows us to use the router and the login service in this calss

  //this function runs when the user clicks the register button
  onRegisterClick(){
    //check if any input is empty
    if(!this.username || !this.email || !this.password){
      alert('please enter all the credintiles');
      return;
    }

    // to add the register 
    this.loginService.registerUser(this.username, this.email, this.password).subscribe( ()=>{
      alert("Register sucessful!"); //call the registerUser method from LoginService 
      this.router.navigate(['']);  //go back to login page 
    }, error =>{
      alert('register failed');
    });
  }

}
