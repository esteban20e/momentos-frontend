import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface Foto {
  url: string;
  thumbUrl: string;
  publicId: string;
}

@Component({
  selector: 'app-galeria',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './galeria.component.html',
  styleUrl: './galeria.component.css'
})
export class GaleriaComponent implements OnInit {
  fotos: Foto[] = [];
  cargando = true;
  fotoAEliminar: Foto | null = null;
  fotoAmpliada: Foto | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.cargarFotos();
    setInterval(() => this.cargarFotos(), 10000);
  }

  cargarFotos() {
    this.http.get<Foto[]>('https://momentos-backend-x579.onrender.com/fotos').subscribe({
      next: (data) => {
        this.fotos = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error(err);
        this.cargando = false;
      }
    });
  }

  ampliarFoto(foto: Foto) {
    this.fotoAmpliada = foto;
  }

  cerrarAmpliada() {
    this.fotoAmpliada = null;
  }

  pedirConfirmacion(foto: Foto, event: Event) {
    event.stopPropagation(); // para que no dispare también ampliarFoto
    this.fotoAEliminar = foto;
  }

  cancelarEliminacion() {
    this.fotoAEliminar = null;
  }

  confirmarEliminacion() {
    if (!this.fotoAEliminar) return;
    const publicId = this.fotoAEliminar.publicId;

    this.http.delete('https://momentos-backend-x579.onrender.com/fotos', { body: { publicId } }).subscribe({
      next: () => {
        this.fotos = this.fotos.filter(f => f.publicId !== publicId);
        this.fotoAEliminar = null;
      },
      error: (err) => {
        console.error(err);
        this.fotoAEliminar = null;
      }
    });
  }
}