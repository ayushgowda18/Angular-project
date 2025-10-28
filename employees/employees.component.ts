import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../services/employee.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.css']
})
export class EmployeesComponent implements OnInit {
  name: string = "";
  email: string = "";
  phone: string = "";
  salary!: number;
  
  
  employees: any[] = [];
  editEmployee:any =[]; // for storing Employee detailes to edit 

  showEditForm:boolean = false;
  showAddForm:boolean = false;

  constructor(private employeeService: EmployeeService) {}


  ngOnInit(): void {
    this.allEmployees();
  }

  // Fetch all employees from the service
  allEmployees() {
    this.employeeService.getEmployees().subscribe(data =>{
      this.employees= data;
    });
  }

  toggleForm(){
    
    this.showAddForm = !this.showAddForm;
    if(this.showAddForm){
      this.showEditForm = false;
      this.resetForm();
    } 
  }
  //function to reset the form
  resetForm(){
    this.name = ''; 
    this.email = '';
    this.phone = '';
    this.salary = 0;
    this.editEmployee = '';
  }

  // Function to add a new employee
  onAdd() {
    // Check if all fields are filled
    if (!this.name || !this.email || !this.phone || !this.salary) {
      alert('Please fill all the details.');
      return;
    }

    // Check for existing employees with the same email or phone
    this.employeeService.getEmployees().subscribe({
      next: (employees) => {
        const exists = employees.some(emp =>
          emp.email === this.email || emp.phone === this.phone
        );

        if (exists) {
          alert('Employee already exists!');
          return;
        }

        // Create a new employee object if no duplicates
        const newEmployee = { name: this.name, email: this.email, phone: this.phone, salary: this.salary };

        // Send a POST request to add the new employee
        this.employeeService.addEmployee(newEmployee).subscribe({
          next: () => {
            alert('Employee added successfully!');
            this.allEmployees();  // Refresh employee list
            this.resetForm();// Reset form fields
            
          },
          error: (err) => {
            console.error('Error adding employee:', err);
            alert('Failed to add employee.');
          }
        });
      },
      error: (err) => {
        console.error('Error fetching employees:', err);
        alert('Failed to verify existing employees.');
      }
    });
  }

  //Click edit icon
  onEditClick(emp:any){
    this.editEmployee = { ...emp }; //Clone the selected employee into editEmployee
    this.showEditForm = true;
    this.showAddForm = false;
    
  }
  
  //click edit cancle
  onCancleEdit(){
    this.showEditForm = false;
    this.resetForm();
  }
  

  //to update or edit ane existing employee
  onUpdate(){
    if (!this.editEmployee.name || !this.editEmployee.email || !this.editEmployee.phone || !this.editEmployee.salary){
      alert ('please fill all the fields.');
      return;
    }

    this.employeeService.updateEmployee(this.editEmployee).subscribe({
      next: ()=>{
        alert ('Employee updated successfully!');
        this.allEmployees();
        this.resetForm();
      },
      error: err=>{
        console.error('Error updating employee:', err);
        alert ('Failed to update employee.')
      }
    });
  }

  //Delete Employee directly
  onDelete(empId: number | string){
    if (!confirm('Are you sure you want to delete this employee?')) return;

    this.employeeService.deleteEmployee(empId).subscribe({
      next: () =>{
        alert ('Employee deleted sucessfully!');
        this.allEmployees();
      },
      error: err =>{
        console.error('Error deleting employee:', err);
        alert ('Failed to delete employee.')
      }
    });
  }
}
