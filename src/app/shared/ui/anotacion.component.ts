import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Trazos disponibles. Los de ahora son provisionales: se sustituyen por los SVG de Cristina. */
export type Trazo = 'flecha-curva' | 'flecha-recta' | 'circulo' | 'subrayado';

/*
 * TODO Cristina: estos trazos son marcadores de posición dibujados por código. Cuando me pases
 * tus SVG (trazo, sin relleno, a ser posible un solo path y en un viewBox de 100 × 60), se
 * sustituyen aquí y todas las anotaciones de la web cambian a la vez.
 */
const TRAZOS: Record<Trazo, { viewBox: string; d: string }> = {
  'flecha-curva': { viewBox: '0 0 100 60', d: 'M4 52C18 20 46 8 86 12M86 12l-11-7M86 12l-9 10' },
  'flecha-recta': { viewBox: '0 0 100 60', d: 'M6 46L88 16M88 16l-12-2M88 16l-6 10' },
  circulo: { viewBox: '0 0 100 60', d: 'M60 6C30 2 6 14 6 31s24 27 48 25 42-12 40-27S70 4 46 8' },
  subrayado: { viewBox: '0 0 100 60', d: 'M4 40c18-5 40-7 62-5 10 1 20 2 30 5' },
};

/**
 * Anotación a mano: un trazo y, si hace falta, una nota corta, colocados sobre un elemento
 * con position:relative. Es siempre decorativa (aria-hidden): lo que dice tiene que estar
 * también en el texto de la página. No captura el puntero ni el foco.
 * Por debajo de 720 px se oculta, salvo [movil]="true", para no tapar contenido.
 *
 *   <app-anotacion trazo="flecha-curva" [x]="62" [y]="10" [giro]="-12" [ancho]="120" nota="columna fija" />
 */
@Component({
  selector: 'app-anotacion',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    '[class.movil]': 'movil()',
    '[style.left.%]': 'x()',
    '[style.top.%]': 'y()',
    '[style.width.px]': 'ancho()',
    '[style.--giro]': 'giro() + "deg"',
    '[attr.data-facet]': 'faceta()',
  },
  template: `
    <svg [attr.viewBox]="svg().viewBox" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" focusable="false">
      <path [attr.d]="svg().d" pathLength="1" />
    </svg>
    @if (nota()) { <span class="nota">{{ nota() }}</span> }
  `,
  styles: [`
    :host{position:absolute;z-index:4;pointer-events:none;color:var(--f,var(--facet-design,var(--ink)));transform:rotate(var(--giro,0deg));display:grid;gap:2px}
    svg{display:block;width:100%;height:auto;overflow:visible}
    .nota{font:700 var(--fs-0,.875rem)/1.2 var(--f-sans);color:var(--ink);background:var(--sheet);padding:2px 6px;border-radius:4px;
      border:1px solid currentColor;justify-self:start;white-space:nowrap}
    @media (max-width:719px){:host(:not(.movil)){display:none}}
    @media (prefers-reduced-motion:no-preference){
      path{stroke-dasharray:1;stroke-dashoffset:1;animation:trazar .9s cubic-bezier(.22,1,.36,1) .3s forwards}
    }
    @keyframes trazar{to{stroke-dashoffset:0}}
    @media (forced-colors:active){:host{color:CanvasText}}
  `],
})
export class AnotacionComponent {
  readonly trazo = input<Trazo>('flecha-curva');
  /** posición dentro del contenedor, en % */
  readonly x = input(0);
  readonly y = input(0);
  readonly giro = input(0);
  readonly ancho = input(110);
  readonly nota = input('');
  readonly faceta = input<'design' | 'code' | 'system' | null>(null);
  readonly movil = input(false);
  protected readonly svg = computed(() => TRAZOS[this.trazo()]);
}
