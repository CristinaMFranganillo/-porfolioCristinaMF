import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Trazos disponibles. */
export type Trazo = 'flecha-curva' | 'flecha-recta' | 'circulo' | 'subrayado';

/*
 * Trazos de las anotaciones: líneas de grosor uniforme con un pulso de mano muy leve
 * (generados una vez y guardados aquí). viewBox de 100 × 60; se pintan con currentColor.
 */
const TRAZOS: Record<Trazo, { viewBox: string; d: string }> = {
  'flecha-curva': { viewBox: '0 0 100 60', d: 'M6.0 50.0C6.4 49.1 7.7 46.3 8.7 44.6C9.6 42.8 10.6 41.1 11.7 39.5C12.8 38.0 13.9 36.5 15.1 35.1C16.3 33.7 17.6 32.3 18.9 31.0C20.2 29.7 21.6 28.6 23.1 27.4C24.5 26.3 26.0 25.1 27.5 24.1C29.1 23.1 30.7 22.3 32.3 21.4C33.8 20.6 35.4 19.8 37.0 19.0C38.6 18.2 40.2 17.4 41.9 16.8C43.6 16.2 45.3 15.6 47.1 15.2C48.8 14.7 50.6 14.4 52.5 14.0C54.4 13.7 56.5 13.4 58.4 13.1C60.4 12.9 62.2 12.7 64.2 12.6C66.2 12.5 68.4 12.4 70.5 12.5C72.6 12.5 74.6 12.5 76.8 12.6C78.9 12.7 81.1 12.9 83.3 13.1C85.5 13.4 88.9 13.9 90.0 14.0M90.0 14.0L82.4 9.2M90.0 14.0L81.7 17.6' },
  'flecha-recta': { viewBox: '0 0 100 60', d: 'M8.0 48.0C9.0 47.6 12.1 46.4 14.2 45.7C16.3 44.9 18.4 44.1 20.4 43.3C22.5 42.5 24.4 41.7 26.5 40.8C28.6 40.0 30.7 39.1 32.8 38.2C35.0 37.3 37.1 36.5 39.2 35.7C41.3 34.9 43.3 34.2 45.3 33.4C47.4 32.6 49.6 31.6 51.7 30.7C53.8 29.9 55.9 29.1 58.0 28.3C60.1 27.5 62.2 26.6 64.3 25.8C66.4 25.0 68.5 24.2 70.7 23.4C72.8 22.5 75.0 21.7 77.1 20.8C79.3 20.0 81.4 19.2 83.6 18.4C85.7 17.6 88.9 16.4 90.0 16.0M90.0 16.0L81.1 14.8M90.0 16.0L84.0 22.8' },
  'circulo': { viewBox: '0 0 100 60', d: 'M90.5 20.7C90.9 21.3 92.2 23.1 92.8 24.3C93.3 25.6 93.7 26.8 93.9 28.1C94.1 29.3 94.1 30.6 93.9 31.8C93.8 33.1 93.4 34.3 92.9 35.6C92.3 36.8 91.6 38.0 90.8 39.1C89.9 40.3 88.8 41.3 87.6 42.4C86.4 43.5 85.0 44.5 83.5 45.4C82.0 46.4 80.3 47.2 78.6 48.0C76.8 48.7 74.9 49.4 73.0 50.0C71.0 50.6 68.9 51.1 66.8 51.5C64.7 51.9 62.5 52.2 60.3 52.5C58.1 52.7 55.9 52.9 53.7 52.9C51.4 53.0 49.1 53.0 46.9 52.8C44.7 52.7 42.4 52.5 40.2 52.2C38.1 51.9 36.0 51.5 33.9 51.0C31.9 50.5 29.8 49.9 27.9 49.2C26.0 48.5 24.2 47.6 22.5 46.7C20.9 45.9 19.4 44.9 18.0 44.0C16.6 43.1 15.5 42.2 14.4 41.2C13.3 40.2 12.4 39.0 11.6 37.9C10.9 36.8 10.4 35.6 10.0 34.5C9.6 33.3 9.4 32.1 9.4 31.0C9.4 29.8 9.7 28.7 10.0 27.5C10.3 26.4 10.8 25.2 11.5 24.1C12.2 23.0 13.0 21.8 14.1 20.8C15.1 19.7 16.3 18.7 17.7 17.7C19.0 16.8 20.6 16.0 22.2 15.1C23.8 14.3 25.6 13.6 27.4 12.9C29.2 12.2 31.2 11.5 33.2 10.9C35.2 10.4 37.3 10.0 39.4 9.7C41.5 9.4 43.6 9.2 45.8 9.0C48.0 8.9 50.2 8.9 52.4 8.9C54.6 8.9 56.9 9.1 59.1 9.3C61.3 9.5 63.6 9.7 65.7 10.0C67.9 10.4 70.0 11.0 72.0 11.5C74.0 12.0 75.9 12.6 77.7 13.3C79.5 14.0 81.2 14.7 82.8 15.5C84.4 16.3 85.9 17.1 87.2 18.0C88.4 19.0 89.6 19.9 90.6 20.9C91.6 21.9 92.4 22.9 93.0 23.9C93.7 25.0 94.2 26.1 94.5 27.2C94.8 28.2 95.0 29.4 95.0 30.4C94.9 31.5 94.7 32.6 94.3 33.7C93.9 34.7 93.3 35.8 92.6 36.8C91.9 37.8 90.4 39.2 90.0 39.7' },
  'subrayado': { viewBox: '0 0 100 60', d: 'M4.0 40.0C4.9 39.8 7.5 39.3 9.3 39.0C11.1 38.7 12.9 38.5 14.8 38.2C16.7 37.9 18.7 37.6 20.6 37.3C22.5 37.1 24.5 36.8 26.4 36.6C28.4 36.4 30.3 36.2 32.3 36.1C34.3 35.9 36.3 35.7 38.4 35.6C40.4 35.5 42.5 35.4 44.5 35.3C46.6 35.2 48.7 35.1 50.8 35.1C52.8 35.0 54.9 34.9 57.0 34.8C59.2 34.8 61.4 34.8 63.6 34.8C65.8 34.8 67.9 34.9 70.1 35.0C72.2 35.0 74.4 35.1 76.5 35.2C78.7 35.4 80.9 35.5 83.1 35.7C85.2 35.8 87.4 36.0 89.6 36.3C91.7 36.5 94.9 36.9 96.0 37.0' },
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
