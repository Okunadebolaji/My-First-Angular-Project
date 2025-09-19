import { Component } from '@angular/core';
import { MENU_ITEMS, MenuItem } from '../app/menu-items';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Royal-Restro';
  menuItems: MenuItem[] = MENU_ITEMS;
  filteredItems: MenuItem[] = [];
  selectedCategory: string = 'All';

  constructor() {
    this.filteredItems = this.menuItems; // Initialize with all items
  }

 
  filterItems(category: string, event: Event) {
    event.preventDefault();
    this.selectedCategory = category;
    if (category === 'All') {
      this.filteredItems = this.menuItems;
    } else {
      this.filteredItems = this.menuItems.filter(item => item.category === category);
    }
  }
  
}

      

 // namesOfimages=[
  //   // {
  //   //   names :' Biryani ',
  //   //   fullName:'Chicken Biryani',
  //   //   price:'₹140'

  //   // },
  //   {
  //     names:'Biryani',
  //     fullName:'Egg Biryani',
  //     price:'120'  
  //   }
  // ]