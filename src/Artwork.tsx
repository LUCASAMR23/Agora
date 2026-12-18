import { useRef } from 'react';
export default function Artwork({onOpen}:{onOpen:()=>void}){
 const frame=useRef<HTMLDivElement>(null);
 return <div className="hero-art" ref={frame} onPointerMove={e=>{if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=e.currentTarget.getBoundingClientRect();frame.current?.style.setProperty('--tilt-x',`${((e.clientY-r.top)/r.height-.5)*-3}deg`);frame.current?.style.setProperty('--tilt-y',`${((e.clientX-r.left)/r.width-.5)*4}deg`);}} onPointerLeave={()=>{frame.current?.style.setProperty('--tilt-x','0deg');frame.current?.style.setProperty('--tilt-y','0deg');}}>
  <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
  <div className="art-plane"><img src="./athens.jpg" alt="Platão e Aristóteles no centro de A Escola de Atenas, de Rafael" fetchPriority="high"/><div className="art-shadow"/></div>
  <div className="art-side-caption">UM ENCONTRO QUE ATRAVESSA O TEMPO</div>
  <button className="art-pin plato-pin" onClick={onOpen} aria-label="Explorar Platão na pintura"><span>+</span><small>PLATÃO</small></button>
  <button className="art-pin aristotle-pin" onClick={onOpen} aria-label="Explorar Aristóteles na pintura"><span>+</span></button>
  <div className="art-caption"><span>RAFAEL SANZIO</span><strong>A Escola de Atenas</strong><small>Afresco · detalhe · Vaticano</small></div>
 </div>;
}
