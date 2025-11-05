import { AsyncPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { map, of } from 'rxjs';

@Component({
  selector: 'app-suppliers',
  imports: [AsyncPipe, FormsModule],
  templateUrl: './suppliers.html',
  styleUrl: './suppliers.css',
})
export class Suppliers {
  itemsPerPage = signal(10);
  currentPage = signal(1);
  totalItems = signal(125);
  suppliers = [
    {
      id: 1,
      name: 'Supplier A',
      address: 'Supplier A address',
      contactPerson: 'Contact person A',
      contactEmail: '@supplierA.com',
      contactNumber: '01456123789',
      isActive: true,
    },
    {
      id: 2,
      name: 'Supplier B',
      address: 'Supplier B address',
      contactPerson: 'Contact person B',
      contactEmail: '@supplierB.com',
      contactNumber: '0123789456',
      isActive: true,
    },
    {
      id: 3,
      name: 'Supplier C',
      address: 'Supplier C address',
      contactPerson: 'Contact person C',
      contactEmail: '@supplierC.com',
      contactNumber: '0123456789',
      isActive: false,
    },
    {
      id: 4,
      name: 'Supplier D',
      address: 'Supplier D address',
      contactPerson: 'Contact person D',
      contactEmail: '@supplierD.com',
      contactNumber: '0123456654',
      isActive: true,
    },
    {
      id: 5,
      name: 'Supplier E',
      address: 'Supplier E address',
      contactPerson: 'Contact person E',
      contactEmail: '@supplierE.com',
      contactNumber: '0123456789',
      isActive: false,
    },
  ];
  suppliers$ = of(this.suppliers);
  activeSuppliers$ = this.suppliers$.pipe(
    map((suppliers) => suppliers.filter((s) => s.isActive == true))
  );

  totalPages = computed(() => {
    return Math.ceil(this.totalItems() / this.itemsPerPage());
  });

  pages = computed(() => {
    return Array.from({ length: this.totalPages() }, (_, i) => i + 1);
  });

  startItem = computed(() => {
    return (this.currentPage() - 1) * this.itemsPerPage() + 1;
  });

  endItem = computed(() => {
    return Math.min(this.currentPage() * this.itemsPerPage(), this.totalItems());
  });

  visiblePages = computed(() => {
    const pages = [];
    const maxPages = 3; //number of visible page numbers
    let start = Math.max(this.currentPage() - 1, 1);
    let end = Math.min(start + maxPages - 1, this.totalPages());

    // Adjust start if at the end
    start = Math.max(end - maxPages + 1, 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  });

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages()) return;
    this.currentPage.set(page);
    // Load table data for this page
  }

  onItemsPerPageChange() {
    this.currentPage.set(1);
    // Reload table data with new items per page
  }
}
