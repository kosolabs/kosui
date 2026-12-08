import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Ct as r,E as i,Et as a,F as o,G as s,K as c,M as l,R as u,Tt as d,W as f,_ as p,a as m,bt as h,d as g,dt as _,et as v,gt as y,it as b,k as x,mt as S,n as C,nt as w,pt as T,r as E,rt as D,t as O,tt as k,u as A,yt as j}from"./CC0BzYSy.js";import{b as M,g as N,n as P}from"./4pSatGAh.js";import{t as F}from"./GrGiChdR.js";import{t as ee}from"./PfixBySl.js";import{t as I}from"./JQ1qWQkQ.js";import{n as L,t as R}from"./DkBH6R7M.js";var z={name:`eraser`,size:24,node:[[`path`,{d:`M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21`}],[`path`,{d:`m5.082 11.09 8.828 8.828`}]]};z.node;var B=new Set([`$$slots`,`$$events`,`$$legacy`]);function V(e,t){let n=C(t,B);F(e,E(()=>n,{get icon(){return z}}))}var H={name:`grip-horizontal`,size:24,node:[[`circle`,{cx:`12`,cy:`9`,r:`1`}],[`circle`,{cx:`19`,cy:`9`,r:`1`}],[`circle`,{cx:`5`,cy:`9`,r:`1`}],[`circle`,{cx:`12`,cy:`15`,r:`1`}],[`circle`,{cx:`19`,cy:`15`,r:`1`}],[`circle`,{cx:`5`,cy:`15`,r:`1`}]]};H.node;var U=new Set([`$$slots`,`$$events`,`$$legacy`]);function te(e,t){let n=C(t,U);F(e,E(()=>n,{get icon(){return H}}))}var W={name:`highlighter`,size:24,node:[[`path`,{d:`m9 11-6 6v3h9l3-3`}],[`path`,{d:`m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4`}]]};W.node;var G=new Set([`$$slots`,`$$events`,`$$legacy`]);function K(e,t){let n=C(t,G);F(e,E(()=>n,{get icon(){return W}}))}var q={name:`pen`,size:24,node:[[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`}]],aliases:[`edit-2`]};q.node;var ne=new Set([`$$slots`,`$$events`,`$$legacy`]);function re(e,t){let n=C(t,ne);F(e,E(()=>n,{get icon(){return q}}))}var J={name:`undo-2`,size:24,node:[[`path`,{d:`M9 14 4 9l5-5`}],[`path`,{d:`M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11`}]]};J.node;var ie=new Set([`$$slots`,`$$events`,`$$legacy`]);function Y(e,t){let n=C(t,ie);F(e,E(()=>n,{get icon(){return J}}))}var X=[{x:0,y:0},{x:.5,y:0},{x:1,y:0},{x:0,y:.5},{x:1,y:.5},{x:0,y:1},{x:.5,y:1},{x:1,y:1}],ae=.1;function oe(e,t,n){let r=t=>Math.hypot((t.x-e.x)*n.x,(t.y-e.y)*n.y);return{...t.reduce((e,t)=>!e||r(t)<r(e)?t:e,void 0)??e}}function se(e,t,n,r){if(t.length===0){let t=(e,t)=>Math.min(Math.max(e+t*ae,0),1);return{x:t(e.x,n),y:t(e.y,r)}}let i=t=>(t.x-e.x)*n+(t.y-e.y)*r,a=t=>Math.abs((t.x-e.x)*r)+Math.abs((t.y-e.y)*n),o=e=>i(e)+2*a(e);return{...t.filter(e=>i(e)>1e-6).reduce((e,t)=>!e||o(t)<o(e)?t:e,void 0)??e}}var Z=16,ce={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};function Q(e,t){return t>0?Math.min(Math.max(e/t,0),1):0}var le=new Set([`$$slots`,`$$events`,`$$legacy`,`place`,`snaps`,`shape`,`orientation`,`el`,`class`,`children`]),ue=n(`<div><button type="button" aria-label="Move toolbar" aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight"><!></button> <!></div>`);function de(e,n){h(n,!0);let r=O(n,`place`,31,()=>D({x:.5,y:1})),o=O(n,`snaps`,3,X),d=O(n,`shape`,3,`full`),f=O(n,`orientation`,3,`horizontal`),v=O(n,`el`,15),E=C(n,le),k=S(void 0),P=y(()=>b(k)?.place??r()),F=y(()=>f()===`auto`?I(r()):f());function I(e){return Math.abs(e.x-.5)>.25?`vertical`:`horizontal`}function L(e){if(b(k)||e.button!==0||!v())return;e.currentTarget.setPointerCapture(e.pointerId);let t=v().getBoundingClientRect(),n=document.documentElement;T(k,{pointerId:e.pointerId,grab:{x:e.clientX-t.left,y:e.clientY-t.top},room:{x:Math.max(n.clientWidth-t.width-32,0),y:Math.max(n.clientHeight-t.height-32,0)},place:r()},!0)}function R(e){e.pointerId===b(k)?.pointerId&&(b(k).place={x:Q(e.clientX-b(k).grab.x-Z,b(k).room.x),y:Q(e.clientY-b(k).grab.y-Z,b(k).room.y)})}function z(e){if(e.pointerId!==b(k)?.pointerId)return;let t=document.documentElement;r(oe(b(k).place,o(),{x:t.clientWidth,y:t.clientHeight})),T(k,void 0)}function B(e){e.pointerId===b(k)?.pointerId&&T(k,void 0)}function V(e){let t=ce[e.key];t&&(e.preventDefault(),r(se(r(),o(),...t)))}var H=ue();g(H,e=>({role:`toolbar`,"aria-orientation":b(F),class:e,...E,[A]:{left:`calc(16px + ${b(P).x??``} * (100% - 32px))`,top:`calc(16px + ${b(P).y??``} * (100% - 32px))`,translate:`${-100*b(P).x}% ${-100*b(P).y}%`}}),[()=>M(`fixed z-10 flex items-center gap-1 bg-m3-surface-container p-1 shadow-md shadow-m3-shadow/20`,N({shape:d()}),b(F)===`vertical`&&`flex-col`,!b(k)&&`transition-[left,top,translate] duration-200 ease-out motion-reduce:transition-none`,n.class)]);var U=t(H),W=t(U),G=e=>{te(e,{size:20})},K=e=>{ee(e,{size:20})};x(W,e=>{b(F)===`vertical`?e(G):e(K,-1)}),a(U);var q=w(U,2);l(q,()=>n.children,()=>b(F)),a(H),m(H,e=>v(e),()=>v()),_(e=>p(U,1,e),[()=>i(M(`cursor-grab touch-none p-1 text-m3-on-surface-variant focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary`,N({shape:d()}),b(k)&&`cursor-grabbing`))]),s(`pointerdown`,U,L),s(`pointermove`,U,R),s(`pointerup`,U,z),c(`pointercancel`,U,B),s(`keydown`,U,V),u(e,H),j()}f([`pointerdown`,`pointermove`,`pointerup`,`keydown`]);var fe=n(`<!> <!> <!>`,1),pe=n(`<!> <!>`,1),me=n(`<div class="flex flex-col items-center gap-4"><label class="flex items-center gap-3 text-sm"><!> Show the palette</label> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1);function he(e,n){h(n,!0);let i=`kosui-example.palette`,s=X.filter(({y:e})=>e>0),c=S(D(JSON.parse(localStorage.getItem(i)??`null`)??{x:1,y:.5})),l=S(!1),f=S(`pen`);function p(e){T(c,e,!0),localStorage.setItem(i,JSON.stringify(e))}var m=me(),g=v(m),y=t(g),C=t(y);I(C,{get checked(){return b(l)},set checked(e){T(l,e,!0)}}),d(),a(y);var E=w(y,2),O=k(E);a(g);var A=w(g,2),M=e=>{var t=()=>b(c),n=p;de(e,{"aria-label":`Palette`,orientation:`auto`,get snaps(){return s},get place(){return t()},set place(e){n(e)},children:(e,t=r)=>{var n=pe(),i=v(n);R(i,{get orientation(){return t()},"aria-label":`Tool`,get value(){return b(f)},set value(e){T(f,e,!0)},children:(e,t)=>{var n=fe(),r=v(n);L(r,{value:`pen`,"aria-label":`Pen`,children:(e,t)=>{re(e,{size:18})},$$slots:{default:!0}});var i=w(r,2);L(i,{value:`highlighter`,"aria-label":`Highlighter`,children:(e,t)=>{K(e,{size:18})},$$slots:{default:!0}});var a=w(i,2);L(a,{value:`eraser`,"aria-label":`Eraser`,children:(e,t)=>{V(e,{size:18})},$$slots:{default:!0}}),u(e,n)},$$slots:{default:!0}});var a=w(i,2);P(a,{variant:`plain`,get icon(){return Y},tooltip:`Undo`}),u(e,n)},$$slots:{default:!0}})};x(A,e=>{b(l)&&e(M)}),_(()=>o(O,`Kept place: x ${b(c).x??``}, y ${b(c).y??``}`)),u(e,m),j()}var ge=`<script lang="ts">
  import {
    Button,
    FLOATING_TOOLBAR_SNAPS,
    FloatingToolbar,
    Switch,
    ToggleButton,
    ToggleGroup,
  } from "#lib/index.js";
  import { Eraser, Highlighter, Pen, Undo2 } from "@lucide/svelte";

  const KEY = "kosui-example.palette";
  const BELOW_THE_HEADER = FLOATING_TOOLBAR_SNAPS.filter(({ y }) => y > 0);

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
    snaps={BELOW_THE_HEADER}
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
`,_e=e({docs:()=>$}),$={intro:`A floating toolbar holds an app's tools above its content, like the pens in a drawing app. It's Material 3's floating toolbar, and like the tool palette on an iPad, people can drag it by its grip. When they let go, it snaps to the nearest corner or the middle of an edge, so it doesn't settle over their work. The app can choose other places to snap to, or turn snapping off. It stays 16 pixels inside the window, and keeps its corner when the window changes shape, like when a tablet turns.`,examples:[{title:`An ink palette`,description:"`place` is where the toolbar sits, from 0 to 1 across and down the room the window leaves it, so `{ x: 0.5, y: 1 }` is the bottom center. It changes when a drag ends or an arrow key moves the toolbar, not on every move, so bind it with a getter and setter to save it, here in `localStorage`. To show or hide the toolbar, render it or don't. This palette leaves out the snaps along the top, so it never covers the site's header. With `orientation=\"auto\"`, it's vertical anywhere on the left or right side. The `children` snippet receives the orientation, so the Toggle Group inside can turn with it.",source:ge,component:he}],accessibility:['FloatingToolbar is a `role="toolbar"`. Give it a name with `aria-label`, like "Ink" or "Formatting".',`The grip is a button named "Move toolbar". With it focused, the arrow keys move the toolbar to the next snap in that direction, or a tenth of the way across without snaps, so it can be moved without a mouse.`,`Tab moves to the grip and then to each control in order.`,"The toolbar's `aria-orientation` says whether it's a row or a column, including when `auto` turns it.",`Only the grip drags the toolbar, and only with the pointer that pressed it, so a pen or another finger keeps working on the page underneath.`,`With reduced motion, the toolbar snaps into place without sliding.`],api:[{rows:[{name:`children`,type:`Snippet<[orientation]>`,description:'The toolbar\'s controls, after the grip. It receives the toolbar\'s orientation, `"horizontal"` or `"vertical"`, to pass to controls like Toggle Group.'},{name:`place`,type:`{ x: number; y: number }`,default:`{ x: 0.5, y: 1 }`,description:`Bindable. Where the toolbar sits, from 0 to 1 across and down the room the window leaves it. Dragging and the arrow keys set it.`},{name:`snaps`,type:`{ x: number; y: number }[]`,default:`FLOATING_TOOLBAR_SNAPS`,description:"The places the toolbar snaps to when it's dropped, as `place` values. The default, exported as `FLOATING_TOOLBAR_SNAPS`, is the four corners and the middle of each edge; filter it to keep the toolbar off something. Pass `[]` to turn snapping off, so the toolbar stays where it's dropped."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`The toolbar's corner radius. The default is Material 3's floating toolbar shape.`},{name:`orientation`,type:`"horizontal" | "vertical" | "auto"`,default:`"horizontal"`,description:"Whether the controls sit in a row or a column. With `auto`, the toolbar is a column on the left and right sides, corners included, and a row in the middle of the top and bottom. It turns when it's dropped or moved, not while it's dragged."},{name:`el`,type:`HTMLElement`,description:"Bindable. The toolbar's `<div>`."},{name:`class`,type:`ClassValue`,description:"Classes for the toolbar's `<div>`."}],note:"Every other attribute, event handler and attachment passes through to the toolbar's `<div>`."}]};export{Y as a,X as i,_e as n,de as r,$ as t};