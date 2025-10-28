import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';
import { Home } from './home/home';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { About } from './about/about';
import { ContactUs } from './contact-us/contact-us';
import { ProductComponent } from './product/product.component';
import { authGuard } from './auth-guard';
import { EmployeesComponent } from './employees/employees.component';



export const routes: Routes = [
    {path:'home', component:Home, canActivate:[authGuard]},
    {path:'', component:Login},
    {path:'register', component:Register},
    {path:'navbar', component:Navbar, canActivate:[authGuard]},
    {path:'footer', component:Footer, canActivate:[authGuard]},
    {path:'about', component:About, canActivate:[authGuard] },
    {path:'contactUs', component:ContactUs, canActivate:[authGuard] },
    {path:'product', component:ProductComponent, canActivate:[authGuard]},
    {path:'employees',component:EmployeesComponent, canActivate:[authGuard]},
    {path:"**", redirectTo:""},
    
    

];
