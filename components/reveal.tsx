import type { CSSProperties, ReactNode } from "react";

// Las animaciones de entrada son solo CSS (ver .reveal en globals.css).
// El script REVEAL_SCRIPT del layout marca con data-in cada bloque cuando entra en pantalla,
// sin esperar a que cargue React, así el contenido aparece aunque el JS tarde en el móvil.

type Direction = "up" | "left" | "right" | "scale";

type RevealProps = {
  children: ReactNode;
  className?: string;
  from?: Direction;
  delay?: number;
};

/** Fades and slides a block into place the first time it scrolls into view. */
export function Reveal({ children, className, from = "up", delay = 0 }: RevealProps) {
  return (
    <div
      className={className ? `reveal ${className}` : "reveal"}
      data-from={from}
      style={delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined}
    
      suppressHydrationWarning
    >
      {children}
    </div>
  );
}

type RevealGroupProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul";
  stagger?: number;
};

/** Container whose RevealItem children settle into place one after another. */
export function RevealGroup({ children, className, as = "div", stagger = 0.1 }: RevealGroupProps) {
  const Component = as;
  return (
    <Component className={className} data-reveal-group={stagger} suppressHydrationWarning>
      {children}
    </Component>
  );
}

type RevealItemProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
  from?: Direction;
};

export function RevealItem({ children, className, as = "div", from = "up" }: RevealItemProps) {
  const Component = as;
  return (
    <Component
      className={className ? `reveal ${className}` : "reveal"}
      data-from={from}
      data-reveal-item=""
      suppressHydrationWarning
    >
      {children}
    </Component>
  );
}

/**
 * Se inserta en el <head>. Activa las animaciones (clase "js") y observa los bloques .reveal;
 * también los que aparecen después (navegación entre páginas, acordeones, etc.).
 */
export const REVEAL_SCRIPT = `(function(){
var d=document,h=d.documentElement;h.classList.add("js");
function show(el){el.setAttribute("data-in","")}
function showGroup(g){var s=parseFloat(g.getAttribute("data-reveal-group"))||0,items=g.querySelectorAll("[data-reveal-item]");
show(g);for(var i=0;i<items.length;i++){items[i].style.setProperty("--reveal-delay",i*s+"s");show(items[i])}}
if(!("IntersectionObserver" in window)){h.classList.remove("js");return}
var io=new IntersectionObserver(function(entries){entries.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);
if(e.target.hasAttribute("data-reveal-group"))showGroup(e.target);else show(e.target)})},{rootMargin:"0px 0px -10% 0px"});
function scan(){var els=d.querySelectorAll(".reveal:not([data-reveal-item]):not([data-obs]),[data-reveal-group]:not([data-obs])");
for(var i=0;i<els.length;i++){els[i].setAttribute("data-obs","");io.observe(els[i])}
var late=d.querySelectorAll("[data-reveal-group][data-in] [data-reveal-item]:not([data-in])");for(var j=0;j<late.length;j++)show(late[j])}
function start(){scan();new MutationObserver(scan).observe(d.body,{childList:true,subtree:true})}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",start);else start();
})();`;
