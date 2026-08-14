import { Component } from '@angular/core';
import { UploadComponent } from './upload/upload.component';
import { GaleriaComponent } from './galeria/galeria.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UploadComponent, GaleriaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'frontend';
}