import { Injectable, signal } from '@angular/core';

/**
 * Recuerda desde qué bloque de la home se entró en una demo o un caso (el caso 02, «Detalles»…)
 * para que «← Portfolio» devuelva a ese punto y no siempre al principio de «Casos».
 * Vive en memoria: si se entra directamente por URL, se vuelve al bloque por defecto de cada sitio.
 */
@Injectable({ providedIn: 'root' })
export class RetornoService {
  private readonly ancla = signal<string | null>(null);

  recordar(id: string): void {
    this.ancla.set(id);
  }

  /** Ancla a la que volver, o la que se indique si no se llegó desde la home. */
  volverA(porDefecto: string): string {
    return this.ancla() ?? porDefecto;
  }
}
