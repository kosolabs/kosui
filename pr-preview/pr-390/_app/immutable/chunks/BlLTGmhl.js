import{n as e}from"./BLXQ4ufn.js";import{$ as t,Dt as b,E as r,Et as i,H,L,O,P,Q,R,S,_,_t as p,a,bt as h,d,et as f,j,mt as y,n,pt as x,r as g,rt as A,t as D,tt as T,ut as E,w,xt as s,z}from"./Cbzvd-rd.js";import{C,a as v,n as M,u}from"./BggvQJ47.js";import{t as c}from"./sp4MCs4t.js";import{t as F}from"./DriK7Coo.js";import{n as I,t as o}from"./PqgoJiLx.js";var N={name:`calendar`,size:24,node:[[`path`,{d:`M8 2v3`}],[`path`,{d:`M16 2v3`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`}],[`path`,{d:`M3 9h18`}]]};N.node;var k=new Set([`$$slots`,`$$events`,`$$legacy`]);function B(e,t){let b=n(t,k);c(e,g(()=>b,{get icon(){return N}}))}var V={name:`house`,size:24,node:[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`}]],aliases:[`home`]};V.node;var m=new Set([`$$slots`,`$$events`,`$$legacy`]);function U(e,t){let b=n(t,m);c(e,g(()=>b,{get icon(){return V}}))}var W=new Set([`$$slots`,`$$events`,`$$legacy`,`orientation`,`el`,`class`,`children`]),G=z(`<nav><!></nav>`);function K(e,t){s(t,!0);let r=D(t,`orientation`,3,`horizontal`),i=D(t,`el`,15),H=n(t,W);var O=G();d(O,e=>({class:e,...H}),[()=>C(`flex text-m3-on-surface-variant`,r()===`horizontal`&&`min-h-16 items-stretch justify-around bg-m3-surface-container pb-[env(safe-area-inset-bottom)] [&>a]:flex-1`,r()===`vertical`&&`w-20 shrink-0 flex-col items-center gap-3 overflow-y-auto bg-m3-surface py-4`,t.class)]);var P=Q(O);j(P,()=>t.children),b(O),a(O,e=>i(e),()=>i()),L(e,O),h()}var q=new Set([`$$slots`,`$$events`,`$$legacy`,`href`,`icon`,`current`,`badge`,`el`,`class`,`children`]),J=z(`<a><span class="relative isolate flex h-8 w-14 items-center justify-center rounded-full group-focus-visible:outline-3 group-focus-visible:outline-offset-2 group-focus-visible:outline-m3-secondary group-aria-[current=page]:text-m3-on-secondary-container before:absolute before:inset-0 before:-z-10 before:scale-x-50 before:rounded-full before:bg-m3-secondary-container before:opacity-0 group-aria-[current=page]:before:scale-x-100 group-aria-[current=page]:before:opacity-100 after:absolute after:inset-0 after:rounded-full group-hover:after:bg-m3-on-surface/8 motion-safe:before:transition-[opacity,scale] motion-safe:before:duration-200 motion-safe:before:ease-out"><!></span> <span class="max-w-full truncate"><!></span></a>`);function Y(e,r){s(r,!0);let i=D(r,`current`,3,!1),H=D(r,`el`,15),P=n(r,q);var _=J();d(_,e=>({href:r.href,"aria-current":i()?`page`:void 0,class:e,...P}),[()=>C(`group flex min-w-0 flex-col items-center justify-center gap-1 py-1 text-xs font-medium outline-none aria-[current=page]:text-m3-on-surface`,r.class)]);var p=Q(_),f=Q(p),y=e=>{v(e,{get content(){return r.badge},children:(e,b)=>{var i=R(),H=t(i);S(H,()=>r.icon,(e,t)=>{t(e,{class:`size-6`})}),L(e,i)},$$slots:{default:!0}})},x=e=>{var b=R(),i=t(b);S(i,()=>r.icon,(e,t)=>{t(e,{class:`size-6`})}),L(e,b)};O(f,e=>{r.badge?e(y):e(x,-1)}),b(p);var g=T(p,2),A=Q(g);j(A,()=>r.children),b(g),b(_),a(_,e=>H(e),()=>H()),L(e,_),h()}var X=z(`<!> <!>`,1),Z=z(`<div><!> <p class="flex grow items-center justify-center p-4 text-sm" aria-live="polite"> </p></div>`),l=e({docs:()=>$}),$={intro:"A navigation bar switches between an app's top destinations, three to five of them, each with an icon and a short label. It's Material 3's navigation bar along the bottom of small screens, and its navigation rail down the side of larger ones: set `orientation` to `\"vertical\"` for a rail. The current destination's icon sits in a filled indicator. For more destinations, or ones in groups, use a [Drawer](/drawer) with [Nav Items](/nav-item).",examples:[{title:`Responsive`,description:"Switch between a bar and a rail with the screen's width, here with Svelte's `MediaQuery`. The bar goes below the content and the rail beside it. A rail can hold an action above its destinations, like a compose button. Make this window narrower to see the bar.",source:`<script lang="ts">
  import { Button, NavBar, NavBarItem } from "#lib/index.js";
  import { Calendar, House, Inbox, Pencil, Settings } from "@lucide/svelte";
  import { MediaQuery } from "svelte/reactivity";

  const DESTINATIONS = [
    { name: "Home", icon: House },
    { name: "Inbox", icon: Inbox },
    { name: "Calendar", icon: Calendar },
    { name: "Settings", icon: Settings },
  ];

  const wide = new MediaQuery("(min-width: 48rem)");
  let current = $state("Inbox");
<\/script>

<div
  class={[
    "flex h-104 w-full max-w-xl overflow-hidden rounded-md border",
    wide.current ? "flex-row" : "flex-col-reverse",
  ]}
>
  <NavBar
    orientation={wide.current ? "vertical" : "horizontal"}
    aria-label="Mail"
  >
    {#if wide.current}
      <Button
        variant="tonal"
        size="lg"
        shape="lg"
        icon={Pencil}
        aria-label="Compose"
        class="mb-4"
      />
    {/if}
    {#each DESTINATIONS as destination (destination.name)}
      <NavBarItem
        href="#{destination.name.toLowerCase()}"
        icon={destination.icon}
        current={current === destination.name}
        onclick={(event) => {
          event.preventDefault();
          current = destination.name;
        }}
      >
        {destination.name}
      </NavBarItem>
    {/each}
  </NavBar>
  <p
    class="flex grow items-center justify-center p-4 text-sm"
    aria-live="polite"
  >
    {current}
  </p>
</div>
`,component:function(e,R){s(R,!0);let S=[{name:`Home`,icon:U},{name:`Inbox`,icon:F},{name:`Calendar`,icon:B},{name:`Settings`,icon:o}],a=new u(`(min-width: 48rem)`),d=y(`Inbox`);var j=Z(),n=Q(j);{let e=p(()=>a.current?`vertical`:`horizontal`);K(n,{get orientation(){return A(e)},"aria-label":`Mail`,children:(e,b)=>{var r=X(),Q=t(r),R=e=>{M(e,{variant:`tonal`,size:`lg`,shape:`lg`,get icon(){return I},"aria-label":`Compose`,class:`mb-4`})};O(Q,e=>{a.current&&e(R)});var _=T(Q,2);w(_,17,()=>S,e=>e.name,(e,t)=>{{let b=p(()=>A(t).name.toLowerCase()),r=p(()=>A(d)===A(t).name);Y(e,{get href(){return`#${A(b)??``}`},get icon(){return A(t).icon},get current(){return A(r)},onclick:e=>{e.preventDefault(),x(d,A(t).name,!0)},children:(e,b)=>{i();var r=H();E(()=>P(r,A(t).name)),L(e,r)},$$slots:{default:!0}})}}),L(e,r)},$$slots:{default:!0}})}var g=T(n,2),D=f(g,!0);b(j),E(()=>{_(j,1,r([`flex h-104 w-full max-w-xl overflow-hidden rounded-md border`,a.current?`flex-row`:`flex-col-reverse`])),P(D,A(d))}),L(e,j),h()}}],accessibility:['NavBar renders a `<nav>`, a navigation landmark. Name it with `aria-label`, like "Main".','Each `NavBarItem` is a link. The current one gets `aria-current="page"`, which screen readers announce, as well as the filled indicator.',`The label names the link and the icon is decorative, so keep labels short rather than hiding them.`,`A badge's text is part of the link's name, read before the label. For a count, add visually hidden words with a snippet, like \`3<span class="sr-only"> unread</span>\`.`,`The bar along the bottom pads itself above the home indicator on phones that have one.`],api:[{name:`NavBar`,rows:[{name:`children`,type:`Snippet`,description:"The bar's `NavBarItem`s. A rail can hold other content above them, like a button."},{name:`orientation`,type:`"horizontal" | "vertical"`,default:`"horizontal"`,description:`A bar whose destinations share its width, or a rail that stacks them.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<nav>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<nav>`. Your classes override the bar's."}],note:"Every other attribute, event handler and attachment passes through to the `<nav>`."},{name:`NavBarItem`,rows:[{name:`href`,type:`string`,description:`Where the item links.`},{name:`icon`,type:`LucideIcon`,description:`The destination's icon, above its label.`},{name:`children`,type:`Snippet`,description:`The label, a word or two.`},{name:`current`,type:`boolean`,default:`false`,description:`Whether the item is the current page. In SvelteKit, compare href with page.url.pathname.`},{name:`badge`,type:`string | Snippet`,description:`A [Badge](/badge) on the icon, like a count.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<a>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<a>`. Your classes override the item's."}],note:"Every other attribute, event handler and attachment passes through to the `<a>`."}]};export{U as a,K as i,l as n,B as o,Y as r,$ as t};