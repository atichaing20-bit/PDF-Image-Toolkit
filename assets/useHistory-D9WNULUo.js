import{c as p,a as t}from"./index-BoB_3POM.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=p("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=p("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);function b(c,n=60){const[a,s]=t.useState({past:[],present:c,future:[]}),o=t.useRef(a);o.current=a;const f=t.useCallback((e,d)=>{s(r=>{const u=typeof e=="function"?e(r.present):e;return u===r.present?r:d?.replace?{...r,present:u}:{past:[...r.past,r.present].slice(-n),present:u,future:[]}})},[n]),l=t.useCallback(()=>{s(e=>({past:[...e.past,e.present].slice(-n),present:e.present,future:[]}))},[n]),h=t.useCallback(()=>{s(e=>e.past.length?{past:e.past.slice(0,-1),present:e.past[e.past.length-1],future:[e.present,...e.future]}:e)},[]),i=t.useCallback(()=>{s(e=>e.future.length?{past:[...e.past,e.present],present:e.future[0],future:e.future.slice(1)}:e)},[]),k=t.useCallback(e=>s({past:[],present:e,future:[]}),[]);return{state:a.present,set:f,checkpoint:l,undo:h,redo:i,reset:k,canUndo:a.past.length>0,canRedo:a.future.length>0}}export{g as R,y as S,b as u};
