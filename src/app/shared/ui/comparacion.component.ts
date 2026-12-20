import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Comparación ❌/✅: lo que evité y lo que hice. El estado se dice con icono y con texto,
 * nunca solo con color, y los dos lados van en tinta: el rojo y el verde se los quedan
 * las facetas. El lado «mal» lleva además borde discontinuo.
 *
 *   <app-comparacion pie="Antes, 1,1:1. Después, 16,3:1.">
 *     <div mal>…</div>
 *     <div bien>…</div>
 *   </app-comparacion>
 *
 * Si el ejemplo malo incumple WCAG a propósito (un contraste de 1,1:1), va como imagen con
 * un alt que lo describe, para que no se lea como un fallo real de la página.
 */
@Component({
  selector: 'app-comparacion',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure class="cmp">
      <div class="lado mal">
        <p class="estado">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          {{ etiquetaMal() }}
        </p>
        <div class="contenido"><ng-content select="[mal]" /></div>
      </div>
      <div class="lado bien">
        <p class="estado">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          {{ etiquetaBien() }}
        </p>
        <div class="contenido"><ng-content select="[bien]" /></div>
      </div>
      @if (pie()) { <figcaption>{{ pie() }}</figcaption> }
    </figure>
  `,
  styles: [`
    :host{display:block;min-width:0;container-type:inline-size}
    .cmp{margin:0;display:grid;gap:var(--s2,16px)}
    @container (min-width:440px){.cmp{grid-template-columns:repeat(2,minmax(0,1fr))}}
    .lado{display:grid;align-content:start;gap:10px;padding:14px;border-radius:var(--r-card,12px);background:var(--sheet);min-width:0}
    .mal{border:1.5px dashed var(--ink-soft)}
    .bien{border:1.5px solid var(--ink)}
    .estado{display:inline-flex;align-items:center;gap:8px;margin:0;font-size:var(--fs-0,.875rem);font-weight:700;color:var(--ink)}
    .estado svg{flex:none;width:22px;height:22px;padding:3px;border-radius:50%}
    .mal .estado svg{border:1.5px solid var(--ink)}
    .bien .estado svg{background:var(--ink);color:var(--sheet)}
    .contenido{min-width:0;color:var(--ink-soft);font-size:var(--fs-0,.875rem)}
    figcaption{grid-column:1/-1;font-size:var(--fs-0,.875rem);color:var(--ink-soft)}
    @media (forced-colors:active){.bien .estado svg{background:CanvasText;color:Canvas}}
  `],
})
export class ComparacionComponent {
  readonly etiquetaMal = input('Antes');
  readonly etiquetaBien = input('Después');
  readonly pie = input<string>('');
}
