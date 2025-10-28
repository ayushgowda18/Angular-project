import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, switchMap} from 'rxjs';

interface User{
  id:number;
  username: string;
  password: string;
} // defines the structure of user 

interface Product{
  id: number;
  name: string;
  price: string;
} // defines the structure of product 


@Injectable({
  providedIn: 'root'                 
})


export class loginService {
  private baseUrl = 'http://localhost:3000'; // url of the json server

  constructor(private http:HttpClient){}

  
  //function to validate login values
  //this function checks if the username and the passord exist in the users list.
  validateUser(username: string, password: string): Observable<boolean>{
    const url = `${this.baseUrl}/users`;  //users API

    return this.http.get<User[]>
    (url).pipe(
      map(users =>{
        //find a user that matches username and password
        const user = users.find(user =>user.username === username && user.password === password);
        if(user){
          // save login status in SessionStorage
          sessionStorage.setItem('isLoggedIn', 'true');  //store user in localStorage or session
          sessionStorage.setItem('username', username);
          return true; // login successful
        }
        return false; // login failed
      }) 
    );
  }

  isLoggedIn(): boolean{
    return sessionStorage.getItem('isLoggedIn') === 'true';
  }  // this function tells us whether the user is currently logged in or not

  login(){
    sessionStorage.setItem('isLoggedIn', 'true');
  } // we are making the user as logged in

  logout(): void{
    sessionStorage.removeItem('isLoggedIn');//removes login status and user info from sessionstorage
    sessionStorage.removeItem('username');
    sessionStorage.removeItem('password');  //optional
  }


  
  //to get users
  getUsers(): Observable<User[]>{
    const url = `${this.baseUrl}/users`;  //set the url to fetch users from the localstorage(json server)
    return this.http.get<User[]>(url);   //make a get request to url and return the list of users as an observable
  }


  //for register new user 
  registerUser(username: string, email: string | number, password: string): Observable<any>{
    // first, get the current list of users
    return this.getUsers().pipe(
      map(users =>{
       
        const id= parseInt(this.getNextId(users));  //generate a new id by finding the max existing id and adding 1

        const newUser ={ id, username, email, password};  // Create a new user object with id, username, email, and password

        return newUser; // Return the new user object so it can be passed to the next step
      }),

      switchMap(newUser=> this.http.post(`${this.baseUrl}/users`, newUser)) // Now send a POST request to add the new user to the backend(json server)

    );
  }

  //function for id numbering 
  getNextId(colleaction: any []): string{

    const ids = colleaction.map(item =>parseInt(item.id));// Map all IDs from the collection and convert them to numbers

    return(Math.max(...ids)+ 1).toString();  // Map all IDs from the collection and convert them to numbers
  }


  //to getproducts 
  getProducts(): Observable<Product[]>{

    const url = `${this.baseUrl}/products`;  // Set the URL to get products from the backend (JSON server)

    return this.http.get<Product[]>(url);  // Make a GET request to fetch the products and return them as an Observable
  }



  //for adding new probucts 
  addProduct(name: string, price:number |string ): Observable<any>{
    // First, get the list of existing products
    return this.getProducts().pipe(  
      map(products =>{

        const id = parseInt(this.getNextId(products)); // Generate a new product ID using the helper function

        const newProduct = {id, name, price}; // Create a new product object with id, name, and price

        return newProduct;  // Return the new product to be passed to the next step

      }),

      switchMap(newProduct => this.http.post(`${this.baseUrl}/products`, newProduct))  // Send a POST request to add the new product to the backend(json server)
    );
  }

  //get product ny ID
  getProductById(id:number):Observable<any>{
    const url =`${ this.baseUrl}/products/${id}`;
    return this.http.get<any>(url);
  }

  //update an existing product
  updateProduct(product:any):Observable<any>{
    const url = `${this.baseUrl}/products/${product.id}`;
    return this.http.put<any>(url, product);
  }

   // Delete product
  deleteProduct(id: number): Observable<any> {
    const url = `${this.baseUrl}/products/${id}`;
    return this.http.delete(url);
  }
}
