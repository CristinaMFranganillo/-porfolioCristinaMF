import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Cristina Martínez Franganillo · Frontend UX/UI & Design Systems',
    data: { description: 'Cristina Martínez Franganillo, Frontend UX/UI & Design Systems Engineer. Diseño la interfaz y la programo en Angular y TypeScript, con design tokens y accesibilidad WCAG 2.2. Casos de estudio con demos interactivas.' },
  },
  {
    path: 'demos/cobros',
    title: 'Demo · Intranet de cobros · Cristina Martínez Franganillo',
    data: { description: 'Demo interactiva de una intranet de gestión de cobros: bandeja con filtros, ficha de expediente con pestañas, tablas con columnas fijas y acciones masivas. Datos ficticios.' },
    loadComponent: () => import('./demos/cobros/cobros-shell.component').then((m) => m.CobrosShellComponent),
    children: [
      { path: '', loadComponent: () => import('./demos/cobros/bandeja.component').then((m) => m.BandejaComponent) },
      { path: 'expediente/:id', loadComponent: () => import('./demos/cobros/ficha.component').then((m) => m.FichaComponent) },
      { path: 'ingresos', loadComponent: () => import('./demos/cobros/ingresos.component').then((m) => m.IngresosComponent) },
      { path: 'recaptacion', loadComponent: () => import('./demos/cobros/recaptacion.component').then((m) => m.RecaptacionComponent) },
      { path: 'facturas', loadComponent: () => import('./demos/cobros/facturas.component').then((m) => m.FacturasComponent) },
    ],
  },
  {
    path: 'demos/asistente',
    title: 'Demo · Asistente IA de planificación · Cristina Martínez Franganillo',
    data: { description: 'Demo interactiva de un asistente IA para planificar citas: opciones comparables con su porcentaje de ajuste, reservas temporales y memoria de contexto. Datos ficticios.' },
    loadComponent: () => import('./demos/asistente/asistente.component').then((m) => m.AsistenteComponent),
  },
  {
    path: 'demos/web-publica',
    title: 'Demo · Web corporativa · Cristina Martínez Franganillo',
    data: { description: 'Demo de una web corporativa responsive: catálogo de áreas filtrable y presupuesto en tres pasos con validación accesible.' },
    loadComponent: () => import('./demos/web/web.component').then((m) => m.WebComponent),
  },
  {
    path: 'demos/design-system',
    title: 'Demo · Design system multiempresa · Cristina Martínez Franganillo',
    data: { description: 'Demo de un design system multiempresa: tokens semánticos, varias marcas, tema claro y oscuro y contraste WCAG comprobado en vivo.' },
    loadComponent: () => import('./demos/design-system/design-system.component').then((m) => m.DesignSystemComponent),
  },
  {
    path: 'casos/storyin',
    title: 'StoryIn · caso de estudio · Cristina Martínez Franganillo',
    data: { description: 'StoryIn, caso de estudio: prototipo en Angular de una app con IA que te entrevista para contar tu experiencia, con tokens sincronizados con Figma y accesibilidad WCAG 2.2 AA.' },
    loadComponent: () => import('./pages/caso-storyin/caso-storyin.component').then((m) => m.CasoStoryinComponent),
  },
  {
    path: 'responsive/:demo',
    title: 'Vista responsive de las demos · Cristina Martínez Franganillo',
    // Repite las demos dentro de iframes: útil para verla, no para indexarla.
    data: { description: 'Las demos del portfolio funcionando a la vez en móvil, tablet y escritorio.', robots: 'noindex, follow' },
    loadComponent: () => import('./pages/responsive/responsive.component').then((m) => m.ResponsiveComponent),
  },
  { path: '**', redirectTo: '' },
];
