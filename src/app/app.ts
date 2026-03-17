import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('zbra-password-engine-challenge');

  update(): void {
    this.title.update(() => 'zbra-password-engine-challenge - updated');
  }
}
