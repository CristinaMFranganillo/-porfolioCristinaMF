import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type TipoMarco = 'figma' | 'editor' | 'browser';

/**
 * Marco de ventana para enseñar trabajo: barra superior con tres puntos y título, y el
 * contenido proyectado debajo. Los tres puntos son las tres facetas (diseño, código y
 * sistema), no botones: son decorativos y no reciben foco.
 *
 *   <app-marco tipo="editor" titulo="tabs.directive.ts">
 *     <div marco-acciones>…pestañas u otros controles…</div>
 *     …contenido…
 *   </app-marco>
 *
 * - figma: el título va precedido del símbolo de marco (#).
 * - editor: el título se lee como una pestaña de archivo, en monoespaciada.
 * - browser: el título va en una barra de dirección.
 * El sello (monograma) se puede quitar con [sello]="false".
 */
@Component({
  selector: 'app-marco',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'marco', '[attr.data-tipo]': 'tipo()' },
  template: `
    <div class="marco-bar">
      <span class="marco-dots" aria-hidden="true"><i data-facet="design"></i><i data-facet="code"></i><i data-facet="system"></i></span>
      <span class="marco-title">
        @if (tipo() === 'figma') { <span class="marco-ico" aria-hidden="true">#</span> }
        {{ titulo() }}
      </span>
      <ng-content select="[marco-acciones]" />
      @if (sello()) {
        <!-- TODO Cristina: monograma provisional. Cámbialo por tu avatar o tu tesela cuando lo decidas. -->
        <span class="marco-sello" aria-hidden="true" title="Cristina Martínez Franganillo">CMF</span>
      }
    </div>
    <div class="marco-body"><ng-content /></div>
  `,
  styles: [`
    :host{display:block;background:var(--sheet);border:1px solid var(--rule);border-radius:var(--r-card,12px);overflow:hidden;min-width:0}
    .marco-bar{display:flex;align-items:center;gap:8px 12px;flex-wrap:wrap;padding:10px 12px;background:var(--subtle,var(--paper));border-bottom:1px solid var(--rule)}
    .marco-dots{display:inline-flex;gap:6px;flex:none}
    .marco-dots i{display:block;width:9px;height:9px;border-radius:50%;background:var(--f,var(--rule))}
    .marco-title{flex:1 1 auto;min-width:0;font-size:var(--t-sm,.875rem);font-weight:600;color:var(--ink-soft);
      white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .marco-ico{color:var(--facet-design,var(--ink-soft));font-weight:700;margin-right:2px}
    :host([data-tipo="editor"]) .marco-title{font-family:var(--f-mono);font-weight:500;flex:0 1 auto;
      background:var(--sheet);border:1px solid var(--rule);border-bottom-color:transparent;border-radius:6px 6px 0 0;
      padding:3px 10px;margin-bottom:-11px;padding-bottom:9px}
    :host([data-tipo="editor"]) .marco-bar{flex-wrap:nowrap}
    :host([data-tipo="browser"]) .marco-title{flex:0 1 auto;font-weight:500;background:var(--sheet);border:1px solid var(--rule);
      border-radius:999px;padding:2px 14px}
    .marco-sello{margin-left:auto;flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;
      font:700 .625rem/1 var(--f-sans);letter-spacing:.02em;color:var(--ink);background:var(--sheet);border:1px solid var(--rule)}
    .marco-body{min-width:0}
    @media (forced-colors:active){.marco-dots i{background:CanvasText}}
  `],
})
export class MarcoComponent {
  readonly tipo = input<TipoMarco>('browser');
  readonly titulo = input.required<string>();
  readonly sello = input(true);
}
