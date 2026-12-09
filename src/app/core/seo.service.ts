import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

const SITE = 'https://cristinamartinezfranganillo.vercel.app';

/**
 * Metadatos por ruta: canonical, descripción, og:url, og:title y robots.
 * Sin esto, todas las páginas heredaban los de la home y se declaraban copia de ella,
 * así que Google no indexaba el caso StoryIn aunque se prerenderiza.
 * Se ejecuta también en el prerender: el HTML estático ya sale con sus metadatos.
 * Cada ruta define `title` y `data.description` en app.routes.ts; las hijas heredan los del padre.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly doc = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);

  init(): void {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => this.update(e.urlAfterRedirects));
  }

  private update(url: string): void {
    let route: ActivatedRouteSnapshot = this.router.routerState.snapshot.root;
    while (route.firstChild) route = route.firstChild;

    const path = url.split(/[?#]/)[0] || '/';
    const href = SITE + path;
    const title = this.nearest(route, (r) => r.title);
    const description = this.nearest(route, (r) => r.data['description'] as string | undefined);
    const robots = this.nearest(route, (r) => r.data['robots'] as string | undefined);

    this.canonical().setAttribute('href', href);
    this.meta.updateTag({ property: 'og:url', content: href });
    if (title) this.meta.updateTag({ property: 'og:title', content: title });
    if (description) {
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:description', content: description });
    }
    if (robots) this.meta.updateTag({ name: 'robots', content: robots });
    else this.meta.removeTag('name="robots"');
  }

  /** Valor de la ruta más profunda que lo defina, subiendo por los padres. */
  private nearest<T>(route: ActivatedRouteSnapshot | null, pick: (r: ActivatedRouteSnapshot) => T | undefined): T | undefined {
    for (let r = route; r; r = r.parent) {
      const v = pick(r);
      if (v) return v;
    }
    return undefined;
  }

  private canonical(): HTMLLinkElement {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    return link;
  }
}
