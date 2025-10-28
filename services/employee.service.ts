import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface Employee {
  name: string;
  email: string;
  phone: string;
  salary: number;
}

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private baseUrl = 'http://localhost:5226';

  constructor(private http: HttpClient) {}

  //get all employees
  getEmployees(): Observable<any[]> {
    const url =`${this.baseUrl}/api/employee`;  //full api endpoint
    return this.http.get<any[]>(url);  //Return an observable thta emits  employee list
  }

  // Add a new employee
  addEmployee(employee: Employee): Observable<any> {
    const url = `${this.baseUrl}/api/employee`;
    return this.http.post(url, employee, {
    headers: { 'Content-Type': 'application/json' }  // set content type as json
    });
  }

  //get Employee by ID
  //featch a single employee data using their unique id
  getEmployeeById(id:number| string):Observable<any>{
    const url = `${this.baseUrl}/api/employee/${id}`;
    return this.http.get<any>(url);
  }

  //update an existing Employe by put method
  updateEmployee(employee:any): Observable<any>{
    const url = `${this.baseUrl}/api/employee/${employee.id}`;
    return this.http.put<any>(url, employee);
  }

  // delete Employee
  deleteEmployee(id: number| string):Observable<any>{
    const url =`${this.baseUrl}/api/employee/${id}`;
    return this.http.delete(url);
  }

}
