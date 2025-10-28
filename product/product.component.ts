import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { loginService } from '../services/login.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css'] // Fixed typo here as styleUrl should be styleUrls
})
export class ProductComponent implements OnInit {
  
  @Input() name: string = '';
  @Input() price: string = '';
  deleteId: number |null = null;
  editId: number | null = null;

  products: any[] = [];
  editProduct: any  = []; // for storing product details to edit

  showAddForm: boolean = false;
  showDeleteForm: boolean = false;
  showEditForm: boolean = false;

  constructor(private productService: loginService, private route: Router) {}

  ngOnInit(): void {
    console.log('ngOnInit called');
    this.getProducts();
  }

  // Get products from the service
  getProducts() {
    this.productService.getProducts().subscribe(data => {
      this.products = data;
    });
  }

  // Toggle between Add and Delete forms
  togglerForm(mode: string) {
    if (mode === 'add') {
      this.showAddForm = !this.showAddForm;
      this.showDeleteForm = false; // Hides delete form if add form is shown
      this.showEditForm = false;
    } else if (mode === 'delete') {
      this.showDeleteForm = !this.showDeleteForm;
      this.showAddForm = false; // Hides add form if delete form is shown
      this.showEditForm = false;
    }else if(mode === 'edit'){
      this.showEditForm = !this.showEditForm;
      this.showAddForm = false;
      this.showDeleteForm = false;
    }
  }

  // Reset form fields
  resetForm() {
    this.name = '';
    this.price = '';
    this.deleteId = null;
  }

  // Add product
  onAdd() {
    const parsedPrice = typeof this.price === 'string' ? parseFloat(this.price) : this.price;
    if (!this.name || !this.price || isNaN(parsedPrice)) {
      alert('Please fill in all fields with valid data.');
      return;
    }

    // Check if the product already exists
    this.productService.getProducts().subscribe({
      next: (products) => {
        const exists = products.some(product => product.name === this.name);
        if (exists) {
          alert('Product already exists');
          return;
        }

        // Add product
        this.productService.addProduct(this.name, parsedPrice).subscribe({
          next: () => {
            alert('Product added to DB');
            this.getProducts();  // Refresh product list
            this.resetForm();     // Reset form fields
          },
          error: (err) => {
            console.error('Error adding product:', err);
            alert('Failed to add product to DB');
          }
        });
      },
      error: (err) => {
        console.error('Error fetching products:', err);
        alert('Failed to verify existing products');
      }
    });
  }

  //fech the product by id
  fetchProductById() {
  if (!this.editId) {
    alert('Please enter a valid product ID.');
    return;
  }

  this.productService.getProductById(this.editId).subscribe({
    next: (product) => {
      this.editProduct = product; // Product exists
    },
    error: (err) => {
      if (err.status === 404) {
        alert('Product not found'); // Product with ID doesn't exist
      } else {
        console.error('Error fetching product', err);
        alert('Failed to fetch product'); // Other errors
      }
    }
  });
}

  //submit edited product
  onUpdate(){
    if(!this.editProduct.price || !this.editProduct.name ){
      alert("please fill all the fields to update product.");
      return;
    }

    //check if the product already exist
    this.productService.getProducts().subscribe({
      next: (products) => {
        const exists = products.some(product => product.name === this.editProduct.name && product.id !== this.editProduct.id);
        if (exists) {
          alert('Product already exists');
          return;
        }
        //send put request to update the product
        this.productService.updateProduct(this.editProduct).subscribe({
          next:()=>{
            alert('product updated successfully');
            this.getProducts();
            this.resetForm();
          }
        });
      },
      error: err => {
      console.error('Error updating product', err);
      alert('Filed to update product');
      }
    });
  }

  // Delete product by ID
  onDelete() {
    if (!this.deleteId || this.deleteId <= 0) {
     alert('Please provide a valid Product ID to delete');
     return;
    }

    // Check if the product exists first
    this.productService.getProductById(this.deleteId).subscribe({
      next: () => {
         // Product exists, proceed to delete
         this.productService.deleteProduct(this.deleteId!).subscribe({
           next: () => {
            alert('Product deleted successfully');
            this.getProducts();
            this.resetForm();
          },
          error: (err) => {
           console.error('Error deleting product:', err);
           alert('Failed to delete product');
          }
        });
      },
      error: (err) => {
        if (err.status === 404) {
        alert('Product with the provided ID does not exist.');
        } else {
         console.error('Error fetching product:', err);
         alert('Failed to verify product existence');
        }
      }
    });
  }

}
