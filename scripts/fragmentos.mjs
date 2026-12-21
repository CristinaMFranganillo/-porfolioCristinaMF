// Saca de este mismo repositorio los fragmentos de código que enseña «Detalles de interfaz».
// Se copian tal cual, por rango de líneas, y se resaltan aquí (en el build, sin coste en el navegador).
// Si el archivo original cambia y la primera línea ya no coincide con «empieza», el build falla:
// así el código de la web nunca se separa del código real.
// Uso: node scripts/fragmentos.mjs   (se ejecuta solo antes de «npm run build»)
import fs from 'node:fs';

const FRAGMENTOS = [
  { id: 'sticky', archivo: 'src/app/shared/scroll-shadow.directive.ts', desde: 22, hasta: 28, empieza: "@HostListener('scroll')" },
  { id: 'errores', archivo: 'src/app/demos/web/web.component.ts', desde: 90, hasta: 98, empieza: 'siguiente(): void {' },
  { id: 'teclado', archivo: 'src/app/shared/tabs.directive.ts', desde: 26, hasta: 37, empieza: 'const next: Record<string, number> = {' },
  { id: 'crece', archivo: 'src/app/demos/asistente/asistente.component.scss', desde: 50, hasta: 58, empieza: '/* La caja crece de 2 a 8 líneas' },
];

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Resaltado mínimo para TS y SCSS: comentarios, cadenas, palabras clave y propiedades. */
function resaltar(linea, lenguaje) {
  const reglas = lenguaje === 'scss'
    ? [[/\/\*.*?(\*\/|$)/y, 'c'], [/@[\w-]+/y, 'k'], [/[\w-]+(?=\s*:)/y, 'a'], [/\d+(\.\d+)?(px|lh|%|rem)?/y, 's']]
    : [[/\/\/.*$/y, 'c'], [/'[^']*'|"[^"]*"|`[^`]*`/y, 's'],
       [/\b(const|let|if|return|void|for|of|new|this|private|readonly|true|false|in)\b/y, 'k'],
       [/@\w+/y, 'k'], [/\b\d+\b/y, 's'], [/\b[A-Za-z_]\w*(?=\()/y, 'a']];
  let out = '';
  let i = 0;
  while (i < linea.length) {
    let hecho = false;
    for (const [re, cls] of reglas) {
      re.lastIndex = i;
      const m = re.exec(linea);
      if (m && m[0].length) { out += `<span class="${cls}">${esc(m[0])}</span>`; i += m[0].length; hecho = true; break; }
    }
    if (!hecho) {
      // avanza hasta el siguiente carácter que pueda abrir un token
      const m = /^[\w$]+|^./.exec(linea.slice(i));
      out += esc(m[0]); i += m[0].length;
    }
  }
  return out;
}

const salida = {};
for (const f of FRAGMENTOS) {
  const lineas = fs.readFileSync(f.archivo, 'utf8').split(/\r?\n/);
  const trozo = lineas.slice(f.desde - 1, f.hasta);
  if (!trozo[0]?.includes(f.empieza)) {
    console.error(`fragmentos: ${f.archivo}:${f.desde} ya no empieza por «${f.empieza}». Revisa el rango.`);
    process.exit(1);
  }
  // quita la sangría común para que el fragmento empiece en la columna 0
  const sangria = Math.min(...trozo.filter((l) => l.trim()).map((l) => l.match(/^\s*/)[0].length));
  const lenguaje = f.archivo.endsWith('.scss') ? 'scss' : 'ts';
  salida[f.id] = {
    archivo: f.archivo.split('/').pop(),
    ruta: f.archivo,
    desde: f.desde,
    hasta: f.hasta,
    html: trozo.map((l) => `<span class="ln">${resaltar(l.slice(sangria), lenguaje)}</span>`).join(''),
  };
}

const ts = `/* Generado por scripts/fragmentos.mjs a partir del código real del repositorio. No lo edites a mano. */
export interface Fragmento { archivo: string; ruta: string; desde: number; hasta: number; html: string }
export const FRAGMENTOS: Record<string, Fragmento> = ${JSON.stringify(salida, null, 2)};
`;
fs.writeFileSync('src/app/pages/home/fragmentos.ts', ts);
console.log(`fragmentos: ${FRAGMENTOS.length} fragmentos generados`);
