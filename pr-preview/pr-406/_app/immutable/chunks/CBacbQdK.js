import{n as e}from"./BLXQ4ufn.js";import{$ as t,C,D,Dt as i,Et as p,H,L,P,Q,R,T,_t as f,a,bt as m,et as h,g,j,mt as v,n,pt as b,r,rt as S,t as y,tt as w,u,ut as E,x,xt as O,z}from"./BfAz6tnD.js";import{C as A,a as _,n as M,u as N}from"./gkDgEVcP.js";import{t as c}from"./o8BwM5Yy.js";import{t as F}from"./BXvq_lwp.js";import{n as I,t as s}from"./Cd5UZcWX.js";var d={name:`calendar`,size:24,node:[[`path`,{d:`M8 2v3`}],[`path`,{d:`M16 2v3`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`}],[`path`,{d:`M3 9h18`}]]};d.node;var k=new Set([`$$slots`,`$$events`,`$$legacy`]);function B(e,t){let C=n(t,k);c(e,r(()=>C,{get icon(){return d}}))}var V={name:`house`,size:24,node:[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`}]],aliases:[`home`]};V.node;var o=new Set([`$$slots`,`$$events`,`$$legacy`]);function U(e,t){let C=n(t,o);c(e,r(()=>C,{get icon(){return V}}))}var W=new Set([`$$slots`,`$$events`,`$$legacy`,`orientation`,`el`,`class`,`children`]),G=z(`<nav><!></nav>`);function K(e,t){O(t,!0);let C=y(t,`orientation`,3,`horizontal`),D=y(t,`el`,15),p=n(t,W);var H=G();u(H,e=>({class:e,...p}),[()=>A(`flex text-m3-on-surface-variant`,C()===`horizontal`&&`min-h-16 items-stretch justify-around bg-m3-surface-container pb-[env(safe-area-inset-bottom)] [&>a]:flex-1`,C()===`vertical`&&`w-20 shrink-0 flex-col items-center gap-3 overflow-y-auto bg-m3-surface py-4`,t.class)]);var P=Q(H);j(P,()=>t.children),i(H),a(H,e=>D(e),()=>D()),L(e,H),m()}var q=new Set([`$$slots`,`$$events`,`$$legacy`,`href`,`icon`,`current`,`badge`,`el`,`class`,`children`]),J=z(`<a><span class="relative isolate flex h-8 w-14 items-center justify-center rounded-full group-focus-visible:outline-3 group-focus-visible:outline-offset-2 group-focus-visible:outline-m3-secondary group-aria-[current=page]:text-m3-on-secondary-container before:absolute before:inset-0 before:-z-10 before:scale-x-50 before:rounded-full before:bg-m3-secondary-container before:opacity-0 group-aria-[current=page]:before:scale-x-100 group-aria-[current=page]:before:opacity-100 after:absolute after:inset-0 after:rounded-full group-hover:after:bg-m3-on-surface/8 motion-safe:before:transition-[opacity,scale] motion-safe:before:duration-200 motion-safe:before:ease-out"><!></span> <span class="max-w-full truncate"><!></span></a>`);function Y(e,C){O(C,!0);let p=y(C,`current`,3,!1),H=y(C,`el`,15),P=n(C,q);var T=J();u(T,e=>({href:C.href,"aria-current":p()?`page`:void 0,class:e,...P}),[()=>A(`group flex min-w-0 flex-col items-center justify-center gap-1 py-1 text-xs font-medium outline-none aria-[current=page]:text-m3-on-surface`,C.class)]);var f=Q(T),h=Q(f),g=e=>{_(e,{get content(){return C.badge},children:(e,D)=>{var i=R(),p=t(i);x(p,()=>C.icon,(e,t)=>{t(e,{class:`size-6`})}),L(e,i)},$$slots:{default:!0}})},v=e=>{var D=R(),i=t(D);x(i,()=>C.icon,(e,t)=>{t(e,{class:`size-6`})}),L(e,D)};D(h,e=>{C.badge?e(g):e(v,-1)}),i(f);var b=w(f,2),r=Q(b);j(r,()=>C.children),i(b),i(T),a(T,e=>H(e),()=>H()),L(e,T),m()}var X=z(`<!> <!>`,1),Z=z(`<div><!> <p class="flex grow items-center justify-center p-4 text-sm" aria-live="polite"> </p></div>`),l=e({docs:()=>$}),$={intro:"A navigation bar switches between an app's top destinations, three to five of them, each with an icon and a short label. It's Material 3's navigation bar along the bottom of small screens, and its navigation rail down the side of larger ones: set `orientation` to `\"vertical\"` for a rail. The current destination's icon sits in a filled indicator. For more destinations, or ones in groups, use a [Drawer](/drawer) with [Nav Items](/nav-item).",examples:[{title:`Responsive`,description:"Switch between a bar and a rail with the screen's width, here with Svelte's `MediaQuery`. The bar goes below the content and the rail beside it. A rail can hold an action above its destinations, like a compose button. Make this window narrower to see the bar.",source:`<script lang="ts">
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
`,component:function(e,R){O(R,!0);let a=[{name:`Home`,icon:U},{name:`Inbox`,icon:F},{name:`Calendar`,icon:B},{name:`Settings`,icon:s}],j=new N(`(min-width: 48rem)`),n=v(`Inbox`);var r=Z(),y=Q(r);{let e=f(()=>j.current?`vertical`:`horizontal`);K(y,{get orientation(){return S(e)},"aria-label":`Mail`,children:(e,i)=>{var Q=X(),R=t(Q),T=e=>{M(e,{variant:`tonal`,size:`lg`,shape:`lg`,get icon(){return I},"aria-label":`Compose`,class:`mb-4`})};D(R,e=>{j.current&&e(T)});var m=w(R,2);C(m,17,()=>a,e=>e.name,(e,t)=>{{let C=f(()=>S(t).name.toLowerCase()),D=f(()=>S(n)===S(t).name);Y(e,{get href(){return`#${S(C)??``}`},get icon(){return S(t).icon},get current(){return S(D)},onclick:e=>{e.preventDefault(),b(n,S(t).name,!0)},children:(e,C)=>{p();var D=H();E(()=>P(D,S(t).name)),L(e,D)},$$slots:{default:!0}})}}),L(e,Q)},$$slots:{default:!0}})}var u=w(y,2),x=h(u,!0);i(r),E(()=>{g(r,1,T([`flex h-104 w-full max-w-xl overflow-hidden rounded-md border`,j.current?`flex-row`:`flex-col-reverse`])),P(x,S(n))}),L(e,r),m()}}],accessibility:['NavBar renders a `<nav>`, a navigation landmark. Name it with `aria-label`, like "Main".','Each `NavBarItem` is a link. The current one gets `aria-current="page"`, which screen readers announce, as well as the filled indicator.',`The label names the link and the icon is decorative, so keep labels short rather than hiding them.`,`A badge's text is part of the link's name, read before the label. For a count, add visually hidden words with a snippet, like \`3<span class="sr-only"> unread</span>\`.`,`The bar along the bottom pads itself above the home indicator on phones that have one.`],api:[{name:`NavBar`,rows:[{name:`children`,type:`Snippet`,description:"The bar's `NavBarItem`s. A rail can hold other content above them, like a button."},{name:`orientation`,type:`"horizontal" | "vertical"`,default:`"horizontal"`,description:`A bar whose destinations share its width, or a rail that stacks them.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<nav>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<nav>`. Your classes override the bar's."}],note:"Every other attribute, event handler and attachment passes through to the `<nav>`."},{name:`NavBarItem`,rows:[{name:`href`,type:`string`,description:`Where the item links.`},{name:`icon`,type:`LucideIcon`,description:`The destination's icon, above its label.`},{name:`children`,type:`Snippet`,description:`The label, a word or two.`},{name:`current`,type:`boolean`,default:`false`,description:`Whether the item is the current page. In SvelteKit, compare href with page.url.pathname.`},{name:`badge`,type:`string | Snippet`,description:`A [Badge](/badge) on the icon, like a count.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<a>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<a>`. Your classes override the item's."}],note:"Every other attribute, event handler and attachment passes through to the `<a>`."}]};export{U as a,K as i,l as n,B as o,Y as r,$ as t};