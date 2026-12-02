import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  private readonly STORAGE_KEY = 'supply-sphere-theme';

  initialize(): void {

    const theme = localStorage.getItem(this.STORAGE_KEY);

    if (theme === 'dark') {
      document.body.classList.add('theme-dark');
    }
  }

  toggle(): void {

    const isDark =
      document.body.classList.toggle('theme-dark');

    localStorage.setItem(
      this.STORAGE_KEY,
      isDark ? 'dark' : 'light'
    );
  }
}