import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

type Theme = 'light' | 'dark';
const KEY = 'cmf-theme';

/**
 * Tema claro/oscuro: respeta el sistema y recuerda la elección del usuario.
 * En el prerender no hay window ni localStorage, así que solo se activa en el navegador;
 * el script en línea de index.html aplica el tema guardado antes del primer pintado.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly media = this.browser ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  private readonly systemDark = signal(this.media?.matches ?? false);
  private readonly choice = signal<Theme | null>(this.read());

  readonly isDark = computed(() => (this.choice() ?? (this.systemDark() ? 'dark' : 'light')) === 'dark');

  constructor() {
    this.media?.addEventListener('change', (e) => this.systemDark.set(e.matches));
    this.apply();
  }

  /**
   * Cambia el tema. Si el navegador tiene View Transitions y no se ha pedido movimiento reducido,
   * el tema nuevo se revela en un círculo que nace del botón pulsado.
   */
  toggle(ev?: MouseEvent): void {
    const run = () => {
      this.choice.set(this.isDark() ? 'light' : 'dark');
      this.apply();
      try { localStorage.setItem(KEY, this.choice()!); } catch { /* almacenamiento no disponible */ }
    };
    const doc = this.doc as Document & { startViewTransition?: (cb: () => void) => unknown };
    const reduce = this.browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!this.browser || !doc.startViewTransition || reduce) return run();
    const el = ev?.currentTarget as HTMLElement | undefined;
    const r = el?.getBoundingClientRect();
    const root = this.doc.documentElement;
    root.style.setProperty('--vt-x', r ? `${r.left + r.width / 2}px` : '100%');
    root.style.setProperty('--vt-y', r ? `${r.top + r.height / 2}px` : '0px');
    doc.startViewTransition(run);
  }

  /** Si hay un tema guardado en este navegador (lo único que guarda la web). */
  readonly recordado = computed(() => this.choice() !== null);

  /** Guarda el tema actual para la próxima visita. */
  recordar(): void {
    this.choice.set(this.isDark() ? 'dark' : 'light');
    this.apply();
    try { localStorage.setItem(KEY, this.choice()!); } catch { /* almacenamiento no disponible */ }
  }

  /** Borra el tema guardado: la web vuelve a seguir el tema del sistema. */
  olvidar(): void {
    try { localStorage.removeItem(KEY); } catch { /* almacenamiento no disponible */ }
    this.choice.set(null);
    if (this.browser) delete this.doc.documentElement.dataset['theme'];
  }

  private apply(): void {
    const c = this.choice();
    if (c && this.browser) this.doc.documentElement.dataset['theme'] = c;
  }

  private read(): Theme | null {
    if (!this.browser) return null;
    try {
      const v = localStorage.getItem(KEY);
      return v === 'light' || v === 'dark' ? v : null;
    } catch { return null; }
  }
}
