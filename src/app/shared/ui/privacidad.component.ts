import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ModalComponent } from './modal.component';
import { ThemeService } from '../../core/theme.service';

/**
 * «0 cookies»: un panel de preferencias de privacidad con la estructura de uno de verdad
 * (categorías, qué guarda cada una y un interruptor para rechazar), pero sincero: esta web no
 * usa cookies y lo único que guarda es el tema elegido, que se puede borrar desde aquí.
 * Sin banner ni bloqueo: se abre solo si la persona quiere, desde el pie.
 */
@Component({
  selector: 'app-privacidad',
  standalone: true,
  imports: [ModalComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button type="button" class="pill" (click)="abierto.set(true)" aria-haspopup="dialog">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <path d="M21 12.5A9 9 0 1 1 11.5 3a3 3 0 0 0 3.5 3.5 3 3 0 0 0 3 3 3 3 0 0 0 3 3z"/>
        <path d="M4 4l16 16" stroke-linecap="round"/>
      </svg>
      0 cookies
    </button>
    <app-modal heading="Esta web no usa cookies" [open]="abierto()" (closed)="abierto.set(false)">
      <p class="intro">No hay analítica, publicidad ni servicios de terceros. Lo único que se guarda es el tema que eliges, y solo en tu navegador.</p>
      <ul class="cats">
        <li><div><b>Técnicas</b><span>Lo imprescindible para que la web funcione.</span></div><em>Ninguna</em></li>
        <li><div><b>Analítica</b><span>Medir visitas y comportamiento.</span></div><em>Ninguna</em></li>
        <li><div><b>Publicidad</b><span>Seguimiento entre sitios.</span></div><em>Ninguna</em></li>
        <li>
          <div><b id="pref-tema">Preferencias</b><span>Tu tema claro u oscuro, guardado en este navegador (no es una cookie).</span></div>
          <button type="button" class="switch" role="switch" [attr.aria-checked]="theme.recordado()" aria-labelledby="pref-tema pref-tema-est"
                  (click)="theme.recordado() ? theme.olvidar() : theme.recordar()">
            <span class="track" aria-hidden="true"><span class="thumb"></span></span>
            <span id="pref-tema-est">{{ theme.recordado() ? 'Recordar mi tema' : 'No guardar nada' }}</span>
          </button>
        </li>
      </ul>
      <p class="nota">Así diseño los paneles de consentimiento: cada categoría se ve, se explica y se puede rechazar con un clic.</p>
      <button actions type="button" class="ok" (click)="abierto.set(false)">Entendido</button>
    </app-modal>
  `,
  styles: [`
    :host{display:inline-flex}
    .pill{display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:0 12px;border-radius:999px;cursor:pointer;
      font:600 .75rem/1 var(--f-sans);color:inherit;background:transparent;border:1px solid currentColor;opacity:.9}
    .pill:hover{opacity:1}
    .intro{margin:0;color:var(--ink)}
    .cats{list-style:none;margin:0;padding:0;border:1px solid var(--rule);border-radius:8px}
    .cats li{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 14px}
    .cats li + li{border-top:1px solid var(--rule)}
    .cats div{display:grid;gap:2px;min-width:0}
    .cats b{color:var(--ink);font-size:.875rem}
    .cats span{color:var(--ink-soft);font-size:.8125rem}
    .cats em{font-style:normal;font-weight:700;font-size:.8125rem;color:var(--ink);white-space:nowrap}
    .switch{display:inline-flex;align-items:center;gap:8px;flex:none;border:0;background:transparent;color:var(--ink);cursor:pointer;
      font:600 .8125rem/1.2 var(--f-sans);padding:4px;border-radius:6px;text-align:left}
    .track{width:36px;height:20px;border-radius:999px;background:var(--rule);position:relative;flex:none;transition:background-color .2s ease;
      border:1px solid var(--ink-soft)}
    .thumb{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:var(--sheet);border:1px solid var(--ink-soft);transition:transform .2s ease}
    .switch[aria-checked="true"] .track{background:var(--ink);border-color:var(--ink)}
    .switch[aria-checked="true"] .thumb{transform:translateX(16px);border-color:var(--ink)}
    .nota{margin:0;color:var(--ink-soft);font-size:.8125rem}
    .ok{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:0 18px;border-radius:999px;border:0;background:var(--ink);color:var(--sheet);font:600 .875rem/1 var(--f-sans);cursor:pointer}
    @media (max-width:479px){.cats li{flex-direction:column;align-items:flex-start;gap:8px}}
    @media (prefers-reduced-motion:reduce){.track,.thumb{transition:none}}
    @media (forced-colors:active){.switch[aria-checked="true"] .track{background:Highlight}}
  `],
})
export class PrivacidadComponent {
  readonly theme = inject(ThemeService);
  readonly abierto = signal(false);
}
