import{n as e}from"./XKyaHtl9.js";import{F as t,J as n,M as r,Q as i,St as a,Tt as o,U as s,V as c,Y as l,_ as u,a as d,bt as f,ct as p,d as m,dt as h,ft as g,k as _,lt as v,mt as y,n as b,ot as x,q as S,r as C,rt as w,st as T,t as E,u as ee,ut as D,v as te,xt as O,yt as ne}from"./DE1w6tlj.js";import{b as k,g as A,n as j}from"./CRQpPrUW.js";import{n as M}from"./CPVBTvBZ.js";import{t as N}from"./yW3KgXBI.js";import{n as P,t as F}from"./vS8fHqq_.js";var I={name:`eraser`,size:24,node:[[`path`,{d:`M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21`}],[`path`,{d:`m5.082 11.09 8.828 8.828`}]]};I.node;var L=new Set([`$$slots`,`$$events`,`$$legacy`]);function R(e,t){let n=b(t,L);M(e,C(()=>n,{get icon(){return I}}))}var z={name:`grip-horizontal`,size:24,node:[[`circle`,{cx:`12`,cy:`9`,r:`1`}],[`circle`,{cx:`19`,cy:`9`,r:`1`}],[`circle`,{cx:`5`,cy:`9`,r:`1`}],[`circle`,{cx:`12`,cy:`15`,r:`1`}],[`circle`,{cx:`19`,cy:`15`,r:`1`}],[`circle`,{cx:`5`,cy:`15`,r:`1`}]]};z.node;var B=new Set([`$$slots`,`$$events`,`$$legacy`]);function re(e,t){let n=b(t,B);M(e,C(()=>n,{get icon(){return z}}))}var V={name:`grip-vertical`,size:24,node:[[`circle`,{cx:`9`,cy:`12`,r:`1`}],[`circle`,{cx:`9`,cy:`5`,r:`1`}],[`circle`,{cx:`9`,cy:`19`,r:`1`}],[`circle`,{cx:`15`,cy:`12`,r:`1`}],[`circle`,{cx:`15`,cy:`5`,r:`1`}],[`circle`,{cx:`15`,cy:`19`,r:`1`}]]};V.node;var H=new Set([`$$slots`,`$$events`,`$$legacy`]);function ie(e,t){let n=b(t,H);M(e,C(()=>n,{get icon(){return V}}))}var U={name:`highlighter`,size:24,node:[[`path`,{d:`m9 11-6 6v3h9l3-3`}],[`path`,{d:`m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4`}]]};U.node;var ae=new Set([`$$slots`,`$$events`,`$$legacy`]);function oe(e,t){let n=b(t,ae);M(e,C(()=>n,{get icon(){return U}}))}var W={name:`pen`,size:24,node:[[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`}]],aliases:[`edit-2`]};W.node;var G=new Set([`$$slots`,`$$events`,`$$legacy`]);function K(e,t){let n=b(t,G);M(e,C(()=>n,{get icon(){return W}}))}var q={name:`undo-2`,size:24,node:[[`path`,{d:`M9 14 4 9l5-5`}],[`path`,{d:`M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11`}]]};q.node;var se=new Set([`$$slots`,`$$events`,`$$legacy`]);function J(e,t){let n=b(t,se);M(e,C(()=>n,{get icon(){return q}}))}function Y({x:e,y:t}){let n=e=>Math.round(e*2)/2,r={x:n(e),y:n(t)};return r.x!==.5||r.y!==.5?r:Math.abs(e-.5)>Math.abs(t-.5)?{x:e<.5?0:1,y:.5}:{x:.5,y:t<.5?0:1}}function ce(e,t,n){let r=(e,t)=>Math.min(Math.max(e+t/2,0),1),i=Y(e),a={x:r(i.x,t),y:r(i.y,n)};return a.x===.5&&a.y===.5?{x:r(a.x,t),y:r(a.y,n)}:a}var X=16,le={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};function Z(e,t){return t>0?Math.min(Math.max(e/t,0),1):0}var ue=new Set([`$$slots`,`$$events`,`$$legacy`,`place`,`shape`,`orientation`,`el`,`class`,`children`]),de=s(`<div><button type="button" aria-label="Move toolbar" aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight"><!></button> <!></div>`);function Q(e,t){f(t,!0);let o=E(t,`place`,31,()=>D({x:.5,y:1})),s=E(t,`shape`,3,`full`),p=E(t,`orientation`,3,`horizontal`),S=E(t,`el`,15),C=b(t,ue),T=g(void 0),O=y(()=>i(T)?.place??o()),j=y(()=>p()===`auto`?M(o()):p());function M(e){return Y(e).y===.5?`vertical`:`horizontal`}function N(e){if(i(T)||e.button!==0||!S())return;e.currentTarget.setPointerCapture(e.pointerId);let t=S().getBoundingClientRect(),n=document.documentElement;h(T,{pointerId:e.pointerId,grab:{x:e.clientX-t.left,y:e.clientY-t.top},room:{x:Math.max(n.clientWidth-t.width-32,0),y:Math.max(n.clientHeight-t.height-32,0)},place:o()},!0)}function P(e){e.pointerId===i(T)?.pointerId&&(i(T).place={x:Z(e.clientX-i(T).grab.x-X,i(T).room.x),y:Z(e.clientY-i(T).grab.y-X,i(T).room.y)})}function F(e){e.pointerId===i(T)?.pointerId&&(o(Y(i(T).place)),h(T,void 0))}function I(e){e.pointerId===i(T)?.pointerId&&h(T,void 0)}function L(e){let t=le[e.key];t&&(e.preventDefault(),o(ce(o(),...t)))}var R=de();m(R,e=>({role:`toolbar`,"aria-orientation":i(j),class:e,...C,[ee]:{left:`calc(16px + ${i(O).x??``} * (100% - 32px))`,top:`calc(16px + ${i(O).y??``} * (100% - 32px))`,translate:`${-100*i(O).x}% ${-100*i(O).y}%`}}),[()=>k(`fixed z-10 flex items-center gap-1 bg-m3-surface-container p-1 shadow-md shadow-m3-shadow/20`,A({shape:s()}),i(j)===`vertical`&&`flex-col`,!i(T)&&`transition-[left,top,translate] duration-200 ease-out motion-reduce:transition-none`,t.class)]);var z=x(R),B=x(z),V=e=>{re(e,{size:20})},H=e=>{ie(e,{size:20})};_(B,e=>{i(j)===`vertical`?e(V):e(H,-1)}),a(z);var U=v(z,2);r(U,()=>t.children,()=>i(j)),a(R),d(R,e=>S(e),()=>S()),w(e=>u(z,1,e),[()=>te(k(`cursor-grab touch-none p-1 text-m3-on-surface-variant focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary`,A({shape:s()}),i(T)&&`cursor-grabbing`))]),n(`pointerdown`,z,N),n(`pointermove`,z,P),n(`pointerup`,z,F),l(`pointercancel`,z,I),n(`keydown`,z,L),c(e,R),ne()}S([`pointerdown`,`pointermove`,`pointerup`,`keydown`]);var fe=s(`<!> <!> <!>`,1),pe=s(`<!> <!>`,1),me=s(`<div class="flex flex-col items-center gap-4"><label class="flex items-center gap-3 text-sm"><!> Show the palette</label> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1);function he(e){let n=`kosui-example.palette`,r=g(D(JSON.parse(localStorage.getItem(n)??`null`)??{x:1,y:.5})),s=g(!1),l=g(`pen`);function u(e){h(r,e,!0),localStorage.setItem(n,JSON.stringify(e))}var d=me(),f=T(d),m=x(f),y=x(m);N(y,{get checked(){return i(s)},set checked(e){h(s,e,!0)}}),O(),a(m);var b=v(m,2),S=p(b);a(f);var C=v(f,2),E=e=>{var t=()=>i(r),n=u;Q(e,{"aria-label":`Palette`,orientation:`auto`,get place(){return t()},set place(e){n(e)},children:(e,t=o)=>{var n=pe(),r=T(n);F(r,{get orientation(){return t()},"aria-label":`Tool`,get value(){return i(l)},set value(e){h(l,e,!0)},children:(e,t)=>{var n=fe(),r=T(n);P(r,{value:`pen`,"aria-label":`Pen`,children:(e,t)=>{K(e,{size:18})},$$slots:{default:!0}});var i=v(r,2);P(i,{value:`highlighter`,"aria-label":`Highlighter`,children:(e,t)=>{oe(e,{size:18})},$$slots:{default:!0}});var a=v(i,2);P(a,{value:`eraser`,"aria-label":`Eraser`,children:(e,t)=>{R(e,{size:18})},$$slots:{default:!0}}),c(e,n)},$$slots:{default:!0}});var a=v(r,2);j(a,{variant:`plain`,get icon(){return J},tooltip:`Undo`}),c(e,n)},$$slots:{default:!0}})};_(C,e=>{i(s)&&e(E)}),w(()=>t(S,`Kept place: x ${i(r).x??``}, y ${i(r).y??``}`)),c(e,d)}var ge=`<script lang="ts">
  import {
    Button,
    FloatingToolbar,
    Switch,
    ToggleButton,
    ToggleGroup,
  } from "#lib/index.js";
  import { Eraser, Highlighter, Pen, Undo2 } from "@lucide/svelte";

  const KEY = "kosui-example.palette";

  let place = $state(
    JSON.parse(localStorage.getItem(KEY) ?? "null") ?? { x: 1, y: 0.5 },
  );
  let shown = $state(false);
  let tool = $state("pen");

  function keep(to: { x: number; y: number }) {
    place = to;
    localStorage.setItem(KEY, JSON.stringify(to));
  }
<\/script>

<div class="flex flex-col items-center gap-4">
  <label class="flex items-center gap-3 text-sm">
    <Switch bind:checked={shown} />
    Show the palette
  </label>
  <p class="text-sm" aria-live="polite">
    Kept place: x {place.x}, y {place.y}
  </p>
</div>

{#if shown}
  <FloatingToolbar
    aria-label="Palette"
    orientation="auto"
    bind:place={() => place, keep}
  >
    {#snippet children(orientation)}
      <ToggleGroup bind:value={tool} {orientation} aria-label="Tool">
        <ToggleButton value="pen" aria-label="Pen">
          <Pen size={18} />
        </ToggleButton>
        <ToggleButton value="highlighter" aria-label="Highlighter">
          <Highlighter size={18} />
        </ToggleButton>
        <ToggleButton value="eraser" aria-label="Eraser">
          <Eraser size={18} />
        </ToggleButton>
      </ToggleGroup>
      <Button variant="plain" icon={Undo2} tooltip="Undo" />
    {/snippet}
  </FloatingToolbar>
{/if}
`,_e=e({docs:()=>$}),$={intro:`A floating toolbar holds an app's tools above its content, like the pens in a drawing app. It's Material 3's floating toolbar, and like the tool palette on an iPad, people can drag it by its grip. When they let go, it snaps to the nearest corner or the middle of an edge, so it doesn't settle over their work. It stays 16 pixels inside the window, and keeps its corner when the window changes shape, like when a tablet turns.`,examples:[{title:`An ink palette`,description:'`place` is where the toolbar sits, from 0 to 1 across and down the room the window leaves it, so `{ x: 0.5, y: 1 }` is the bottom center. It changes when a drag ends or an arrow key moves the toolbar, not on every move, so bind it with a getter and setter to save it, here in `localStorage`. To show or hide the toolbar, render it or don\'t. With `orientation="auto"`, the palette turns vertical in the middle of the left or right edge. The `children` snippet receives the orientation, so the Toggle Group inside can turn with it.',source:ge,component:he}],accessibility:['FloatingToolbar is a `role="toolbar"`. Give it a name with `aria-label`, like "Ink" or "Formatting".',`The grip is a button named "Move toolbar". With it focused, the arrow keys move the toolbar to the next corner or middle of an edge, so it can be moved without a mouse.`,`Tab moves to the grip and then to each control in order.`,"The toolbar's `aria-orientation` says whether it's a row or a column, including when `auto` turns it.",`Only the grip drags the toolbar, and only with the pointer that pressed it, so a pen or another finger keeps working on the page underneath.`,`With reduced motion, the toolbar snaps into place without sliding.`],api:[{rows:[{name:`children`,type:`Snippet<[orientation]>`,description:'The toolbar\'s controls, after the grip. It receives the toolbar\'s orientation, `"horizontal"` or `"vertical"`, to pass to controls like Toggle Group.'},{name:`place`,type:`{ x: number; y: number }`,default:`{ x: 0.5, y: 1 }`,description:`Bindable. Where the toolbar sits, from 0 to 1 across and down the room the window leaves it. Dragging and the arrow keys set it to a corner or the middle of an edge.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`The toolbar's corner radius. The default is Material 3's floating toolbar shape.`},{name:`orientation`,type:`"horizontal" | "vertical" | "auto"`,default:`"horizontal"`,description:"Whether the controls sit in a row or a column. With `auto`, the toolbar is a column in the middle of the left or right edge and a row everywhere else, and turns when it's dropped there."},{name:`el`,type:`HTMLElement`,description:"Bindable. The toolbar's `<div>`."},{name:`class`,type:`ClassValue`,description:"Classes for the toolbar's `<div>`."}],note:"Every other attribute, event handler and attachment passes through to the toolbar's `<div>`."}]};export{J as i,_e as n,Q as r,$ as t};