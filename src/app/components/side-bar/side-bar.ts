import { NgClass } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterModule, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-side-bar',
  imports: [RouterModule, RouterLinkActive, NgClass],
  templateUrl: './side-bar.html',
  styleUrl: './side-bar.css',
})
export class SideBar {
  items = [
    {
      routeLink: 'dashboard',
      icon: 'fa-regular fa-home',
      label: 'Dashboard',
    },
    {
      routeLink: 'products',
      icon: 'fa fa-archive',
      label: 'Products',
    },
    {
      routeLink: 'suppliers',
      icon: 'fa-regular fa-truck',
      label: 'Suppliers',
    },
    {
      routeLink: 'settings',
      icon: 'fa fa-cog',
      label: 'Settings',
    },
  ];

  isSidebarCollapsed = input.required<boolean>();
  sideBarToggle = output<boolean>();

  toggleCollapseSidebar(): void {
    this.sideBarToggle.emit(!this.isSidebarCollapsed());
  }
  CollapseSidebar(): void {
    this.sideBarToggle.emit(true);
  }
}
