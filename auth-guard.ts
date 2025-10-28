import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { loginService } from './services/login.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(loginService);  //get an instance of LoginService 
  const router = inject(Router);  //get an instance of router

  if (authService.isLoggedIn()) {  //check if user is logged in 
    return true;  //allow access to the route
  } else {
    router.navigate(['/']); // redirect to login page 
    return false;   //block access to route 
  }
};
