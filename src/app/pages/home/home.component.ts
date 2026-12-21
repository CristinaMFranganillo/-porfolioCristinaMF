import { PrivacidadComponent } from '../../shared/ui/privacidad.component';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ThemeService } from '../../core/theme.service';
import { RetornoService } from '../../core/retorno.service';
import { TabsDirective } from '../../shared/tabs.directive';
import { MarcoComponent } from '../../shared/ui/marco.component';
import { ComparacionComponent } from '../../shared/ui/comparacion.component';
import { AnotacionComponent } from '../../shared/ui/anotacion.component';
import { CODE } from './code-snippets';
import { FRAGMENTOS } from './fragmentos';
import { MARCAS, semanticos } from '../../demos/design-system/ds.data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, TabsDirective, MarcoComponent, ComparacionComponent, AnotacionComponent, PrivacidadComponent],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  readonly theme = inject(ThemeService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly doc = inject(DOCUMENT);
  private readonly retorno = inject(RetornoService);

  /** Fragmentos de código estáticos y escritos por mí: se marcan como seguros. */
  readonly code: Record<string, SafeHtml> = Object.fromEntries(
    Object.entries(CODE).map(([k, v]) => [k, this.sanitizer.bypassSecurityTrustHtml(v)]),
  );

  /** Código real del repositorio para «Detalles de interfaz» (lo genera scripts/fragmentos.mjs). */
  readonly frag = FRAGMENTOS;
  readonly fragHtml: Record<string, SafeHtml> = Object.fromEntries(
    Object.entries(FRAGMENTOS).map(([k, v]) => [k, this.sanitizer.bypassSecurityTrustHtml(v.html)]),
  );

  /** Tabla «valor → token» del caso del design system: los primeros tokens de la marca Atalaya, en el tema activo. */
  readonly tokensDs = computed(() => semanticos(MARCAS[0], this.theme.isDark() ? 'oscuro' : 'claro').slice(0, 5));

  /**
   * Lámina «fundamentos» del caso 03: pinta con los tokens reales de la marca Atalaya, en el tema activo,
   * y no con los de este portfolio. Redefine las variables que usan las muestras y los componentes.
   */
  readonly estiloDs = computed(() => {
    const t = Object.fromEntries(semanticos(MARCAS[0], this.theme.isDark() ? 'oscuro' : 'claro').map((s) => [s.token, s.valor]));
    return {
      '--ultra': t['color-action-primary'],
      '--ultra-soft': t['color-action-subtle'],
      '--on-ultra': t['color-on-action'],
      '--ink': t['color-text'],
      '--ink-soft': t['color-text-muted'],
      '--paper': t['color-surface'],
      '--rule': t['color-border'],
      '--spec': t['color-danger'],
      '--spec-soft': t['color-danger-subtle'],
    };
  });

  /** Posición del comparador Figma / código del hero, en %. */
  readonly pos = signal(50);
  /** Tras la primera interacción se quita la pista animada del comparador. */
  readonly touched = signal(false);

  readonly copyLabel = signal('copiar');
  readonly copyStatus = signal('');

  constructor() {
    // Estilo «producto limpio» solo mientras se ve la home (las demos mantienen el suyo)
    this.doc.documentElement.classList.add('limpio');
    inject(DestroyRef).onDestroy(() => this.doc.documentElement.classList.remove('limpio'));
  }

  /** Al salir a una demo o un caso, guarda el bloque más cercano con id (caso-02, detalles…) para volver ahí. */
  recordarSalida(ev: MouseEvent): void {
    const a = (ev.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="/demos"], a[href^="/responsive"], a[href^="/casos"]');
    const bloque = a?.parentElement?.closest('[id]:not(main)');
    if (bloque) this.retorno.recordar(bloque.id);
  }

  onCompare(ev: Event): void {
    this.touched.set(true);
    this.pos.set(Number((ev.target as HTMLInputElement).value));
  }

  copyMail(el: HTMLElement): void {
    const text = el.textContent?.trim() ?? '';
    const select = () => {
      const r = document.createRange();
      r.selectNodeContents(el);
      const s = getSelection();
      s?.removeAllRanges();
      s?.addRange(r);
      this.copyLabel.set('seleccionado');
    };
    navigator.clipboard?.writeText(text).then(() => {
      this.copyLabel.set('copiado');
      this.copyStatus.set('Email copiado');
      setTimeout(() => this.copyLabel.set('copiar'), 1800);
    }, select) ?? select();
  }
}
