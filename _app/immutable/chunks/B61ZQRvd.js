import{n as e}from"./BLXQ4ufn.js";import{$ as t,A,C,D,Et as h,I,L,N,Q,R,T,Tt as f,V,Z,a,bt as y,et as _,ft as v,g,gt as b,lt as O,n,nt as d,pt as w,r,t as E,u,x,yt as k}from"./5qOUCoW0.js";import{C as S,a as j,n as M,u as c}from"./CDzUtwvK.js";import{t as P}from"./BTmhJeIi.js";import{t as F}from"./cwOGs4H5.js";import{n as o,t as s}from"./BPMVrAlz.js";var i={name:`calendar`,size:24,node:[[`path`,{d:`M8 2v3`}],[`path`,{d:`M16 2v3`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`}],[`path`,{d:`M3 9h18`}]]};i.node;var z=new Set([`$$slots`,`$$events`,`$$legacy`]);function B(e,t){let A=n(t,z);P(e,r(()=>A,{get icon(){return i}}))}var p={name:`house`,size:24,node:[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`}]],aliases:[`home`]};p.node;var H=new Set([`$$slots`,`$$events`,`$$legacy`]);function U(e,t){let A=n(t,H);P(e,r(()=>A,{get icon(){return p}}))}var W=new Set([`$$slots`,`$$events`,`$$legacy`,`orientation`,`el`,`class`,`children`]),G=R(`<nav><!></nav>`);function K(e,t){y(t,!0);let C=E(t,`orientation`,3,`horizontal`),D=E(t,`el`,15),L=n(t,W);var N=G();u(N,e=>({class:e,...L}),[()=>S(`flex text-m3-on-surface-variant`,C()===`horizontal`&&`min-h-16 items-stretch justify-around bg-m3-surface-container pb-[env(safe-area-inset-bottom)] [&>a]:flex-1`,C()===`vertical`&&`w-20 shrink-0 flex-col items-center gap-3 overflow-y-auto bg-m3-surface py-4`,t.class)]);var Q=Z(N);A(Q,()=>t.children),h(N),a(N,e=>D(e),()=>D()),I(e,N),k()}var q=new Set([`$$slots`,`$$events`,`$$legacy`,`href`,`icon`,`current`,`badge`,`el`,`class`,`children`]),J=R(`<a><span class="relative isolate flex h-8 w-14 items-center justify-center rounded-full group-focus-visible:outline-3 group-focus-visible:outline-offset-2 group-focus-visible:outline-m3-secondary group-aria-[current=page]:text-m3-on-secondary-container before:absolute before:inset-0 before:-z-10 before:scale-x-50 before:rounded-full before:bg-m3-secondary-container before:opacity-0 group-aria-[current=page]:before:scale-x-100 group-aria-[current=page]:before:opacity-100 after:absolute after:inset-0 after:rounded-full group-hover:after:bg-m3-on-surface/8 motion-safe:before:transition-[opacity,scale] motion-safe:before:duration-200 motion-safe:before:ease-out"><!></span> <span class="max-w-full truncate"><!></span></a>`);function Y(e,t){y(t,!0);let C=E(t,`current`,3,!1),N=E(t,`el`,15),R=n(t,q);var T=J();u(T,e=>({href:t.href,"aria-current":C()?`page`:void 0,class:e,...R}),[()=>S(`group flex min-w-0 flex-col items-center justify-center gap-1 py-1 text-xs font-medium outline-none aria-[current=page]:text-m3-on-surface`,t.class)]);var f=Z(T),V=Z(f),v=e=>{j(e,{get content(){return t.badge},children:(e,A)=>{var C=L(),D=Q(C);x(D,()=>t.icon,(e,t)=>{t(e,{class:`size-6`})}),I(e,C)},$$slots:{default:!0}})},g=e=>{var A=L(),C=Q(A);x(C,()=>t.icon,(e,t)=>{t(e,{class:`size-6`})}),I(e,A)};D(V,e=>{t.badge?e(v):e(g,-1)}),h(f);var b=_(f,2),O=Z(b);A(O,()=>t.children),h(b),h(T),a(T,e=>N(e),()=>N()),I(e,T),k()}var X=R(`<!> <!>`,1),m=R(`<div><!> <p class="flex grow items-center justify-center p-4 text-sm" aria-live="polite"> </p></div>`),l=e({docs:()=>$}),$={intro:"A navigation bar switches between an app's top destinations, three to five of them, each with an icon and a short label. It's Material 3's navigation bar along the bottom of small screens, and its navigation rail down the side of larger ones: set `orientation` to `\"vertical\"` for a rail. The current destination's icon sits in a filled indicator. For more destinations, or ones in groups, use a [Drawer](/drawer) with [Nav Items](/nav-item).",examples:[{title:`Responsive`,description:"Switch between a bar and a rail with the screen's width, here with Svelte's `MediaQuery`. The bar goes below the content and the rail beside it. A rail can hold an action above its destinations, like a compose button. Make this window narrower to see the bar.",source:`<script lang="ts">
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
`,component:function(e,A){y(A,!0);let L=[{name:`Home`,icon:U},{name:`Inbox`,icon:F},{name:`Calendar`,icon:B},{name:`Settings`,icon:s}],R=new c(`(min-width: 48rem)`),a=w(`Inbox`);var n=m(),r=Z(n);{let e=b(()=>R.current?`vertical`:`horizontal`);K(r,{get orientation(){return d(e)},"aria-label":`Mail`,children:(e,t)=>{var A=X(),h=Q(A),T=e=>{M(e,{variant:`tonal`,size:`lg`,shape:`lg`,get icon(){return o},"aria-label":`Compose`,class:`mb-4`})};D(h,e=>{R.current&&e(T)});var Z=_(h,2);C(Z,17,()=>L,e=>e.name,(e,t)=>{{let A=b(()=>d(t).name.toLowerCase()),C=b(()=>d(a)===d(t).name);Y(e,{get href(){return`#${d(A)??``}`},get icon(){return d(t).icon},get current(){return d(C)},onclick:e=>{e.preventDefault(),v(a,d(t).name,!0)},children:(e,A)=>{f();var C=V();O(()=>N(C,d(t).name)),I(e,C)},$$slots:{default:!0}})}}),I(e,A)},$$slots:{default:!0}})}var E=_(r,2),u=t(E,!0);h(n),O(()=>{g(n,1,T([`flex h-104 w-full max-w-xl overflow-hidden rounded-md border`,R.current?`flex-row`:`flex-col-reverse`])),N(u,d(a))}),I(e,n),k()}}],accessibility:['NavBar renders a `<nav>`, a navigation landmark. Name it with `aria-label`, like "Main".','Each `NavBarItem` is a link. The current one gets `aria-current="page"`, which screen readers announce, as well as the filled indicator.',`The label names the link and the icon is decorative, so keep labels short rather than hiding them.`,`A badge's text is part of the link's name, read before the label. For a count, add visually hidden words with a snippet, like \`3<span class="sr-only"> unread</span>\`.`,`The bar along the bottom pads itself above the home indicator on phones that have one.`],api:[{name:`NavBar`,rows:[{name:`children`,type:`Snippet`,description:"The bar's `NavBarItem`s. A rail can hold other content above them, like a button."},{name:`orientation`,type:`"horizontal" | "vertical"`,default:`"horizontal"`,description:`A bar whose destinations share its width, or a rail that stacks them.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<nav>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<nav>`. Your classes override the bar's."}],note:"Every other attribute, event handler and attachment passes through to the `<nav>`."},{name:`NavBarItem`,rows:[{name:`href`,type:`string`,description:`Where the item links.`},{name:`icon`,type:`LucideIcon`,description:`The destination's icon, above its label.`},{name:`children`,type:`Snippet`,description:`The label, a word or two.`},{name:`current`,type:`boolean`,default:`false`,description:`Whether the item is the current page. In SvelteKit, compare href with page.url.pathname.`},{name:`badge`,type:`string | Snippet`,description:`A [Badge](/badge) on the icon, like a count.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<a>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<a>`. Your classes override the item's."}],note:"Every other attribute, event handler and attachment passes through to the `<a>`."}]};export{U as a,K as i,l as n,B as o,Y as r,$ as t};