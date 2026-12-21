/* Generado por scripts/fragmentos.mjs a partir del código real del repositorio. No lo edites a mano. */
export interface Fragmento { archivo: string; ruta: string; desde: number; hasta: number; html: string }
export const FRAGMENTOS: Record<string, Fragmento> = {
  "sticky": {
    "archivo": "scroll-shadow.directive.ts",
    "ruta": "src/app/shared/scroll-shadow.directive.ts",
    "desde": 22,
    "hasta": 28,
    "html": "<span class=\"ln\"><span class=\"k\">@HostListener</span>(<span class=\"s\">'scroll'</span>)</span><span class=\"ln\"><span class=\"a\">update</span>(): <span class=\"k\">void</span> {</span><span class=\"ln\">  <span class=\"k\">const</span> e = <span class=\"k\">this</span>.el;</span><span class=\"ln\">  e.classList.<span class=\"a\">toggle</span>(<span class=\"s\">'is-scrolled-x'</span>, e.scrollLeft &gt; <span class=\"s\">0</span>);</span><span class=\"ln\">  e.classList.<span class=\"a\">toggle</span>(<span class=\"s\">'has-more-x'</span>, Math.<span class=\"a\">ceil</span>(e.scrollLeft + e.clientWidth) &lt; e.scrollWidth);</span><span class=\"ln\">  e.classList.<span class=\"a\">toggle</span>(<span class=\"s\">'is-scrolled-y'</span>, e.scrollTop &gt; <span class=\"s\">0</span>);</span><span class=\"ln\">}</span>"
  },
  "errores": {
    "archivo": "web.component.ts",
    "ruta": "src/app/demos/web/web.component.ts",
    "desde": 90,
    "hasta": 98,
    "html": "<span class=\"ln\"><span class=\"a\">siguiente</span>(): <span class=\"k\">void</span> {</span><span class=\"ln\">  <span class=\"k\">this</span>.intento.<span class=\"a\">set</span>(<span class=\"k\">true</span>);</span><span class=\"ln\">  <span class=\"k\">const</span> e = Object.<span class=\"a\">keys</span>(<span class=\"k\">this</span>.<span class=\"a\">errores</span>());</span><span class=\"ln\">  <span class=\"k\">if</span> (e.length) { <span class=\"a\">queueMicrotask</span>(() =&gt; document.<span class=\"a\">getElementById</span>(<span class=\"s\">'w-'</span> + e[<span class=\"s\">0</span>])?.<span class=\"a\">focus</span>()); <span class=\"k\">return</span>; }</span><span class=\"ln\">  <span class=\"k\">if</span> (<span class=\"k\">this</span>.<span class=\"a\">paso</span>() === <span class=\"s\">3</span>) <span class=\"k\">this</span>.referencia = <span class=\"s\">'PR-'</span> + Math.<span class=\"a\">floor</span>(<span class=\"s\">10000</span> + Math.<span class=\"a\">random</span>() * <span class=\"s\">89999</span>);</span><span class=\"ln\">  <span class=\"k\">this</span>.paso.<span class=\"a\">update</span>((p) =&gt; (p + <span class=\"s\">1</span>) as Paso);</span><span class=\"ln\">  <span class=\"k\">this</span>.intento.<span class=\"a\">set</span>(<span class=\"k\">false</span>);</span><span class=\"ln\">  <span class=\"k\">this</span>.<span class=\"a\">enfocar</span>();</span><span class=\"ln\">}</span>"
  },
  "teclado": {
    "archivo": "tabs.directive.ts",
    "ruta": "src/app/shared/tabs.directive.ts",
    "desde": 26,
    "hasta": 37,
    "html": "<span class=\"ln\"><span class=\"k\">const</span> next: Record&lt;string, number&gt; = {</span><span class=\"ln\">  ArrowRight: (i + <span class=\"s\">1</span>) % tabs.length,</span><span class=\"ln\">  ArrowLeft: (i - <span class=\"s\">1</span> + tabs.length) % tabs.length,</span><span class=\"ln\">  Home: <span class=\"s\">0</span>,</span><span class=\"ln\">  End: tabs.length - <span class=\"s\">1</span>,</span><span class=\"ln\">};</span><span class=\"ln\"><span class=\"k\">if</span> (e.key <span class=\"k\">in</span> next) {</span><span class=\"ln\">  e.<span class=\"a\">preventDefault</span>();</span><span class=\"ln\">  <span class=\"k\">const</span> t = tabs[next[e.key]];</span><span class=\"ln\">  <span class=\"k\">this</span>.<span class=\"a\">select</span>(t);</span><span class=\"ln\">  t.<span class=\"a\">focus</span>();</span><span class=\"ln\">}</span>"
  },
  "crece": {
    "archivo": "asistente.component.scss",
    "ruta": "src/app/demos/asistente/asistente.component.scss",
    "desde": 50,
    "hasta": 58,
    "html": "<span class=\"ln\"><span class=\"c\">/* La caja crece de 2 a 8 líneas y después desplaza. */</span></span><span class=\"ln\"><span class=\"c\">/* 12px = su padding vertical. Sin soporte, usa rows=\"2\". */</span></span><span class=\"ln\"><span class=\"k\">@supports</span> (<span class=\"a\">field-sizing</span>: content) {</span><span class=\"ln\">  .composer textarea {</span><span class=\"ln\">    <span class=\"a\">field-sizing</span>: content;</span><span class=\"ln\">    <span class=\"a\">min-block-size</span>: calc(<span class=\"s\">2lh</span> + <span class=\"s\">12px</span>);</span><span class=\"ln\">    <span class=\"a\">max-block-size</span>: calc(<span class=\"s\">8lh</span> + <span class=\"s\">12px</span>);</span><span class=\"ln\">  }</span><span class=\"ln\">}</span>"
  }
};
