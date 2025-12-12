
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { ToolbarComponent } from './Core/components/toolbar/toolbar.component';
import { AuthService } from './Core/auth/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    ToolbarComponent,
  ],
  templateUrl: './app.component.html'
})
export class AppComponent {
  auth = inject(AuthService);
}
