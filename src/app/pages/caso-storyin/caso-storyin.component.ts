import { PrivacidadComponent } from '../../shared/ui/privacidad.component';
import { Component, DestroyRef, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ThemeService } from '../../core/theme.service';
import { RetornoService } from '../../core/retorno.service';

/** Caso de estudio de StoryIn: proyecto personal construido y documentado en público. */
@Component({
  selector: 'app-caso-storyin',
  standalone: true,
  imports: [RouterLink, PrivacidadComponent],
  templateUrl: './caso-storyin.component.html',
})
export class CasoStoryinComponent {
  readonly theme = inject(ThemeService);
  readonly retorno = inject(RetornoService);
  private readonly doc = inject(DOCUMENT);

  constructor() {
    this.doc.documentElement.classList.add('limpio');
    inject(DestroyRef).onDestroy(() => this.doc.documentElement.classList.remove('limpio'));
  }
}
