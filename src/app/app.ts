import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppStore } from './store/app.store';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('supplychain');

  private readonly appStore = inject(AppStore);

  ngOnInit(): void {
    this.appStore.initialize();
  }
}
