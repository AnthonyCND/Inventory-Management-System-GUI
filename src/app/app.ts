import { Component, HostListener, OnInit, signal } from '@angular/core';
import { Main } from './components/main/main';
import { SideBar } from './components/side-bar/side-bar';

@Component({
  selector: 'app-root',
  imports: [Main, SideBar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('ims-app');
  isSideBarCollapsed = signal(false);
  screenWidth = signal(window.innerWidth);

  ngOnInit(): void {
    this.isSideBarCollapsed.set(this.screenWidth() < 768);
  }

  @HostListener('window:resize')
  onResize() {
    this.screenWidth.set(window.innerWidth);
    if (this.screenWidth() < 768) {
      this.isSideBarCollapsed.set(true);
    } else {
      this.isSideBarCollapsed.set(false);
    }
  }

  collapseSidebar(value: boolean): void {
    this.isSideBarCollapsed.set(value);
  }
}
