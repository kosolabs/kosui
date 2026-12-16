import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,E as r,Et as i,F as a,M as o,R as s,S as c,Tt as l,U as u,_ as d,a as f,bt as p,d as m,dt as h,et as g,gt as _,it as v,k as y,mt as b,n as x,nt as S,pt as C,r as w,t as T,tt as E,w as D,yt as O,z as k}from"./nvnO7XxV.js";import{S as A,i as j,l as M,n as N}from"./B482wBSj.js";import{t as P}from"./3D_zod2d.js";import{t as F}from"./CYu02zKX.js";import{n as I,t as L}from"./Bh76j5Xg.js";var R={name:`calendar`,size:24,node:[[`path`,{d:`M8 2v3`}],[`path`,{d:`M16 2v3`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`}],[`path`,{d:`M3 9h18`}]]};R.node;var z=new Set([`$$slots`,`$$events`,`$$legacy`]);function B(e,t){let n=x(t,z);P(e,w(()=>n,{get icon(){return R}}))}var V={name:`house`,size:24,node:[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`}]],aliases:[`home`]};V.node;var H=new Set([`$$slots`,`$$events`,`$$legacy`]);function U(e,t){let n=x(t,H);P(e,w(()=>n,{get icon(){return V}}))}var W=new Set([`$$slots`,`$$events`,`$$legacy`,`orientation`,`el`,`class`,`children`]),G=n(`<nav><!></nav>`);function K(e,n){p(n,!0);let r=T(n,`orientation`,3,`horizontal`),a=T(n,`el`,15),c=x(n,W);var l=G();m(l,e=>({class:e,...c}),[()=>A(`flex text-m3-on-surface-variant`,r()===`horizontal`&&`min-h-16 items-stretch justify-around bg-m3-surface-container pb-[env(safe-area-inset-bottom)] [&>a]:flex-1`,r()===`vertical`&&`w-20 shrink-0 flex-col items-center gap-3 overflow-y-auto bg-m3-surface py-4`,n.class)]);var u=t(l);o(u,()=>n.children),i(l),f(l,e=>a(e),()=>a()),s(e,l),O()}var q=new Set([`$$slots`,`$$events`,`$$legacy`,`href`,`icon`,`current`,`badge`,`el`,`class`,`children`]),J=n(`<a><span class="relative isolate flex h-8 w-14 items-center justify-center rounded-full group-focus-visible:outline-3 group-focus-visible:outline-offset-2 group-focus-visible:outline-m3-secondary group-aria-[current=page]:text-m3-on-secondary-container before:absolute before:inset-0 before:-z-10 before:scale-x-50 before:rounded-full before:bg-m3-secondary-container before:opacity-0 group-aria-[current=page]:before:scale-x-100 group-aria-[current=page]:before:opacity-100 after:absolute after:inset-0 after:rounded-full group-hover:after:bg-m3-on-surface/8 motion-safe:before:transition-[opacity,scale] motion-safe:before:duration-200 motion-safe:before:ease-out"><!></span> <span class="max-w-full truncate"><!></span></a>`);function Y(e,n){p(n,!0);let r=T(n,`current`,3,!1),a=T(n,`el`,15),l=x(n,q);var u=J();m(u,e=>({href:n.href,"aria-current":r()?`page`:void 0,class:e,...l}),[()=>A(`group flex min-w-0 flex-col items-center justify-center gap-1 py-1 text-xs font-medium outline-none aria-[current=page]:text-m3-on-surface`,n.class)]);var d=t(u),h=t(d),_=e=>{j(e,{get content(){return n.badge},children:(e,t)=>{var r=k(),i=g(r);c(i,()=>n.icon,(e,t)=>{t(e,{class:`size-6`})}),s(e,r)},$$slots:{default:!0}})},v=e=>{var t=k(),r=g(t);c(r,()=>n.icon,(e,t)=>{t(e,{class:`size-6`})}),s(e,t)};y(h,e=>{n.badge?e(_):e(v,-1)}),i(d);var b=S(d,2),C=t(b);o(C,()=>n.children),i(b),i(u),f(u,e=>a(e),()=>a()),s(e,u),O()}var X=n(`<!> <!>`,1),Z=n(`<div><!> <p class="flex grow items-center justify-center p-4 text-sm" aria-live="polite"> </p></div>`);function Q(e,n){p(n,!0);let o=[{name:`Home`,icon:U},{name:`Inbox`,icon:F},{name:`Calendar`,icon:B},{name:`Settings`,icon:L}],c=new M(`(min-width: 48rem)`),f=b(`Inbox`);var m=Z(),x=t(m);{let e=_(()=>c.current?`vertical`:`horizontal`);K(x,{get orientation(){return v(e)},"aria-label":`Mail`,children:(e,t)=>{var n=X(),r=g(n),i=e=>{N(e,{variant:`tonal`,size:`lg`,shape:`lg`,get icon(){return I},"aria-label":`Compose`,class:`mb-4`})};y(r,e=>{c.current&&e(i)});var d=S(r,2);D(d,17,()=>o,e=>e.name,(e,t)=>{{let n=_(()=>v(t).name.toLowerCase()),r=_(()=>v(f)===v(t).name);Y(e,{get href(){return`#${v(n)??``}`},get icon(){return v(t).icon},get current(){return v(r)},onclick:e=>{e.preventDefault(),C(f,v(t).name,!0)},children:(e,n)=>{l();var r=u();h(()=>a(r,v(t).name)),s(e,r)},$$slots:{default:!0}})}}),s(e,n)},$$slots:{default:!0}})}var w=S(x,2),T=E(w,!0);i(m),h(()=>{d(m,1,r([`flex h-104 w-full max-w-xl overflow-hidden rounded-md border`,c.current?`flex-row`:`flex-col-reverse`])),a(T,v(f))}),s(e,m),O()}var ee=`<script lang="ts">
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
`,te=e({docs:()=>$}),$={intro:"A navigation bar switches between an app's top destinations, three to five of them, each with an icon and a short label. It's Material 3's navigation bar along the bottom of small screens, and its navigation rail down the side of larger ones: set `orientation` to `\"vertical\"` for a rail. The current destination's icon sits in a filled indicator. For more destinations, or ones in groups, use a [Drawer](/drawer) with [Nav Items](/nav-item).",examples:[{title:`Responsive`,description:"Switch between a bar and a rail with the screen's width, here with Svelte's `MediaQuery`. The bar goes below the content and the rail beside it. A rail can hold an action above its destinations, like a compose button. Make this window narrower to see the bar.",source:ee,component:Q}],accessibility:['NavBar renders a `<nav>`, a navigation landmark. Name it with `aria-label`, like "Main".','Each `NavBarItem` is a link. The current one gets `aria-current="page"`, which screen readers announce, as well as the filled indicator.',`The label names the link and the icon is decorative, so keep labels short rather than hiding them.`,`A badge's text is part of the link's name, read before the label. For a count, add visually hidden words with a snippet, like \`3<span class="sr-only"> unread</span>\`.`,`The bar along the bottom pads itself above the home indicator on phones that have one.`],api:[{name:`NavBar`,rows:[{name:`children`,type:`Snippet`,description:"The bar's `NavBarItem`s. A rail can hold other content above them, like a button."},{name:`orientation`,type:`"horizontal" | "vertical"`,default:`"horizontal"`,description:`A bar whose destinations share its width, or a rail that stacks them.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<nav>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<nav>`. Your classes override the bar's."}],note:"Every other attribute, event handler and attachment passes through to the `<nav>`."},{name:`NavBarItem`,rows:[{name:`href`,type:`string`,description:`Where the item links.`},{name:`icon`,type:`LucideIcon`,description:`The destination's icon, above its label.`},{name:`children`,type:`Snippet`,description:`The label, a word or two.`},{name:`current`,type:`boolean`,default:`false`,description:`Whether the item is the current page. In SvelteKit, compare href with page.url.pathname.`},{name:`badge`,type:`string | Snippet`,description:`A [Badge](/badge) on the icon, like a count.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<a>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<a>`. Your classes override the item's."}],note:"Every other attribute, event handler and attachment passes through to the `<a>`."}]};export{U as a,K as i,te as n,B as o,Y as r,$ as t};