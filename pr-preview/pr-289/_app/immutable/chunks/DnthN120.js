import{n as e}from"./XKyaHtl9.js";import{E as t,F as n,H as r,K as i,M as a,Q as o,St as s,U as c,V as l,_ as u,a as d,bt as f,ct as p,d as m,dt as h,ft as g,k as _,lt as v,mt as y,n as b,ot as x,r as S,rt as C,st as w,t as T,v as E,w as D,xt as O,yt as k}from"./DE1w6tlj.js";import{b as A,c as ee,n as j}from"./CRQpPrUW.js";import{t as M}from"./CyFcYhOe.js";import{t as N}from"./Dfxenz29.js";import{t as P}from"./Drt4GhGO.js";import{t as F}from"./DFUWQtSU.js";var I={name:`calendar`,size:24,node:[[`path`,{d:`M8 2v3`}],[`path`,{d:`M16 2v3`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`}],[`path`,{d:`M3 9h18`}]]};I.node;var L=new Set([`$$slots`,`$$events`,`$$legacy`]);function R(e,t){let n=b(t,L);N(e,S(()=>n,{get icon(){return I}}))}var z={name:`house`,size:24,node:[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`}]],aliases:[`home`]};z.node;var B=new Set([`$$slots`,`$$events`,`$$legacy`]);function V(e,t){let n=b(t,B);N(e,S(()=>n,{get icon(){return z}}))}var H={name:`settings`,size:24,node:[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}]]};H.node;var U=new Set([`$$slots`,`$$events`,`$$legacy`]);function W(e,t){let n=b(t,U);N(e,S(()=>n,{get icon(){return H}}))}var G=new Set([`$$slots`,`$$events`,`$$legacy`,`orientation`,`el`,`class`,`children`]),K=c(`<nav><!></nav>`);function q(e,t){f(t,!0);let n=T(t,`orientation`,3,`horizontal`),r=T(t,`el`,15),i=b(t,G);var o=K();m(o,e=>({class:e,...i}),[()=>A(`flex text-m3-on-surface-variant`,n()===`horizontal`&&`min-h-20 items-stretch justify-around bg-m3-surface-container pb-[env(safe-area-inset-bottom)] [&>a]:flex-1`,n()===`vertical`&&`w-20 shrink-0 flex-col items-center gap-3 overflow-y-auto bg-m3-surface py-4`,t.class)]);var c=x(o);a(c,()=>t.children),s(o),d(o,e=>r(e),()=>r()),l(e,o),k()}var J=new Set([`$$slots`,`$$events`,`$$legacy`,`href`,`icon`,`current`,`badge`,`el`,`class`,`children`]),Y=c(`<a><span class="flex h-8 w-14 items-center justify-center rounded-full group-hover:bg-m3-on-surface/8 group-focus-visible:outline-3 group-focus-visible:outline-offset-2 group-focus-visible:outline-m3-secondary group-aria-[current=page]:bg-m3-secondary-container group-aria-[current=page]:text-m3-on-secondary-container"><!></span> <span class="max-w-full truncate"><!></span></a>`);function X(e,t){f(t,!0);let n=T(t,`current`,3,!1),i=T(t,`el`,15),o=b(t,J);var c=Y();m(c,e=>({href:t.href,"aria-current":n()?`page`:void 0,class:e,...o}),[()=>A(`group flex min-w-0 flex-col items-center justify-center gap-1 py-1 text-xs font-medium outline-none aria-[current=page]:text-m3-on-surface`,t.class)]);var u=x(c),p=x(u),h=e=>{M(e,{get content(){return t.badge},children:(e,n)=>{var i=r(),a=w(i);D(a,()=>t.icon,(e,t)=>{t(e,{class:`size-6`})}),l(e,i)},$$slots:{default:!0}})},g=e=>{var n=r(),i=w(n);D(i,()=>t.icon,(e,t)=>{t(e,{class:`size-6`})}),l(e,n)};_(p,e=>{t.badge?e(h):e(g,-1)}),s(u);var y=v(u,2),S=x(y);a(S,()=>t.children),s(y),s(c),d(c,e=>i(e),()=>i()),l(e,c),k()}var Z=c(`<!> <!>`,1),Q=c(`<div><!> <p class="flex grow items-center justify-center p-4 text-sm" aria-live="polite"> </p></div>`);function te(e,r){f(r,!0);let a=[{name:`Home`,icon:V},{name:`Inbox`,icon:P},{name:`Calendar`,icon:R},{name:`Settings`,icon:W}],c=new ee(`(min-width: 48rem)`),d=g(`Inbox`);var m=Q(),b=x(m);{let e=y(()=>c.current?`vertical`:`horizontal`);q(b,{get orientation(){return o(e)},"aria-label":`Mail`,children:(e,r)=>{var s=Z(),u=w(s),f=e=>{j(e,{variant:`tonal`,size:`lg`,shape:`lg`,get icon(){return F},"aria-label":`Compose`,class:`mb-4`})};_(u,e=>{c.current&&e(f)});var p=v(u,2);t(p,17,()=>a,e=>e.name,(e,t)=>{{let r=y(()=>o(t).name.toLowerCase()),a=y(()=>o(d)===o(t).name);X(e,{get href(){return`#${o(r)??``}`},get icon(){return o(t).icon},get current(){return o(a)},onclick:e=>{e.preventDefault(),h(d,o(t).name,!0)},children:(e,r)=>{O();var a=i();C(()=>n(a,o(t).name)),l(e,a)},$$slots:{default:!0}})}}),l(e,s)},$$slots:{default:!0}})}var S=v(b,2),T=p(S,!0);s(m),C(()=>{u(m,1,E([`flex h-104 w-full max-w-xl overflow-hidden rounded-md border`,c.current?`flex-row`:`flex-col-reverse`])),n(T,o(d))}),l(e,m),k()}var ne=`<script lang="ts">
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
`,re=e({docs:()=>$}),$={intro:"A navigation bar switches between an app's top destinations, three to five of them, each with an icon and a short label. It's Material 3's navigation bar along the bottom of small screens, and its navigation rail down the side of larger ones: set `orientation` to `\"vertical\"` for a rail. The current destination's icon sits in a filled indicator. For more destinations, or ones in groups, use a [Drawer](/drawer) with [Nav Items](/nav-item).",examples:[{title:`Responsive`,description:"Switch between a bar and a rail with the screen's width, here with Svelte's `MediaQuery`. The bar goes below the content and the rail beside it. A rail can hold an action above its destinations, like a compose button. Make this window narrower to see the bar.",source:ne,component:te}],accessibility:['NavBar renders a `<nav>`, a navigation landmark. Name it with `aria-label`, like "Main".','Each `NavBarItem` is a link. The current one gets `aria-current="page"`, which screen readers announce, as well as the filled indicator.',`The label names the link and the icon is decorative, so keep labels short rather than hiding them.`,`A badge's text is part of the link's name, read before the label. For a count, add visually hidden words with a snippet, like \`3<span class="sr-only"> unread</span>\`.`,`The bar along the bottom pads itself above the home indicator on phones that have one.`],api:[{name:`NavBar`,rows:[{name:`children`,type:`Snippet`,description:"The bar's `NavBarItem`s. A rail can hold other content above them, like a button."},{name:`orientation`,type:`"horizontal" | "vertical"`,default:`"horizontal"`,description:`A bar whose destinations share its width, or a rail that stacks them.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<nav>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<nav>`. Your classes override the bar's."}],note:"Every other attribute, event handler and attachment passes through to the `<nav>`."},{name:`NavBarItem`,rows:[{name:`href`,type:`string`,description:`Where the item links.`},{name:`icon`,type:`LucideIcon`,description:`The destination's icon, above its label.`},{name:`children`,type:`Snippet`,description:`The label, a word or two.`},{name:`current`,type:`boolean`,default:`false`,description:`Whether the item is the current page. In SvelteKit, compare href with page.url.pathname.`},{name:`badge`,type:`string | Snippet`,description:`A [Badge](/badge) on the icon, like a count.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<a>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<a>`. Your classes override the item's."}],note:"Every other attribute, event handler and attachment passes through to the `<a>`."}]};export{W as a,q as i,re as n,V as o,X as r,R as s,$ as t};