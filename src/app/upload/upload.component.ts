import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './upload.component.html',
  styleUrl: './upload.component.css'
})
export class UploadComponent {
  cargando = false;
  mensaje = '';
  fotoSeleccionada: File | null = null;
  previewUrl: string | null = null;

  constructor(private http: HttpClient) {}

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.fotoSeleccionada = input.files[0];
      this.previewUrl = URL.createObjectURL(this.fotoSeleccionada);
      this.mensaje = '';
    }
  }

  subirFoto() {
    if (!this.fotoSeleccionada) {
      this.mensaje = 'Elegí una foto primero';
      return;
    }

    const formData = new FormData();
    formData.append('foto', this.fotoSeleccionada);

    this.cargando = true;
    this.mensaje = '';

    this.http.post<{ url: string }>('https://momentos-backend-x579.onrender.com/upload', formData).subscribe({
      next: () => {
        this.cargando = false;
        this.mensaje = '¡Foto subida con éxito! Gracias por compartir este momento 💛';
        this.fotoSeleccionada = null;
        this.previewUrl = null;
      },
      error: (err) => {
        this.cargando = false;
        this.mensaje = 'Hubo un error al subir la foto. Probá de nuevo.';
        console.error(err);
      }
    });
  }
}