import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,E as i,Et as a,F as o,M as s,R as c,S as l,U as u,_ as d,_t as f,a as p,bt as m,d as h,dt as g,et as _,ht as v,it as y,k as b,mt as x,n as S,nt as C,r as w,t as T,tt as E,w as D,xt as O,z as k}from"./DaaopOMg.js";import{S as A,i as j,l as M,n as N}from"./Dtu5FW1l.js";import{t as P}from"./BQzMcDga.js";import{t as F}from"./BmeD-7t6.js";import{n as I,t as L}from"./Dl_IVTtf.js";var R={name:`calendar`,size:24,node:[[`path`,{d:`M8 2v3`}],[`path`,{d:`M16 2v3`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`}],[`path`,{d:`M3 9h18`}]]};R.node;var z=new Set([`$$slots`,`$$events`,`$$legacy`]);function B(e,t){let n=S(t,z);P(e,w(()=>n,{get icon(){return R}}))}var V={name:`house`,size:24,node:[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`}]],aliases:[`home`]};V.node;var H=new Set([`$$slots`,`$$events`,`$$legacy`]);function U(e,t){let n=S(t,H);P(e,w(()=>n,{get icon(){return V}}))}var W=new Set([`$$slots`,`$$events`,`$$legacy`,`orientation`,`el`,`class`,`children`]),G=n(`<nav><!></nav>`);function K(e,n){O(n,!0);let i=T(n,`orientation`,3,`horizontal`),a=T(n,`el`,15),o=S(n,W);var l=G();h(l,e=>({class:e,...o}),[()=>A(`flex text-m3-on-surface-variant`,i()===`horizontal`&&`min-h-16 items-stretch justify-around bg-m3-surface-container pb-[env(safe-area-inset-bottom)] [&>a]:flex-1`,i()===`vertical`&&`w-20 shrink-0 flex-col items-center gap-3 overflow-y-auto bg-m3-surface py-4`,n.class)]);var u=t(l);s(u,()=>n.children),r(l),p(l,e=>a(e),()=>a()),c(e,l),m()}var q=new Set([`$$slots`,`$$events`,`$$legacy`,`href`,`icon`,`current`,`badge`,`el`,`class`,`children`]),J=n(`<a><span class="relative isolate flex h-8 w-14 items-center justify-center rounded-full group-focus-visible:outline-3 group-focus-visible:outline-offset-2 group-focus-visible:outline-m3-secondary group-aria-[current=page]:text-m3-on-secondary-container before:absolute before:inset-0 before:-z-10 before:scale-x-50 before:rounded-full before:bg-m3-secondary-container before:opacity-0 group-aria-[current=page]:before:scale-x-100 group-aria-[current=page]:before:opacity-100 after:absolute after:inset-0 after:rounded-full group-hover:after:bg-m3-on-surface/8 motion-safe:before:transition-[opacity,scale] motion-safe:before:duration-200 motion-safe:before:ease-out"><!></span> <span class="max-w-full truncate"><!></span></a>`);function Y(e,n){O(n,!0);let i=T(n,`current`,3,!1),a=T(n,`el`,15),o=S(n,q);var u=J();h(u,e=>({href:n.href,"aria-current":i()?`page`:void 0,class:e,...o}),[()=>A(`group flex min-w-0 flex-col items-center justify-center gap-1 py-1 text-xs font-medium outline-none aria-[current=page]:text-m3-on-surface`,n.class)]);var d=t(u),f=t(d),g=e=>{j(e,{get content(){return n.badge},children:(e,t)=>{var r=k(),i=_(r);l(i,()=>n.icon,(e,t)=>{t(e,{class:`size-6`})}),c(e,r)},$$slots:{default:!0}})},v=e=>{var t=k(),r=_(t);l(r,()=>n.icon,(e,t)=>{t(e,{class:`size-6`})}),c(e,t)};b(f,e=>{n.badge?e(g):e(v,-1)}),r(d);var y=C(d,2),x=t(y);s(x,()=>n.children),r(y),r(u),p(u,e=>a(e),()=>a()),c(e,u),m()}var X=n(`<!> <!>`,1),Z=n(`<div><!> <p class="flex grow items-center justify-center p-4 text-sm" aria-live="polite"> </p></div>`);function Q(e,n){O(n,!0);let s=[{name:`Home`,icon:U},{name:`Inbox`,icon:F},{name:`Calendar`,icon:B},{name:`Settings`,icon:L}],l=new M(`(min-width: 48rem)`),p=v(`Inbox`);var h=Z(),S=t(h);{let e=f(()=>l.current?`vertical`:`horizontal`);K(S,{get orientation(){return y(e)},"aria-label":`Mail`,children:(e,t)=>{var n=X(),r=_(n),i=e=>{N(e,{variant:`tonal`,size:`lg`,shape:`lg`,get icon(){return I},"aria-label":`Compose`,class:`mb-4`})};b(r,e=>{l.current&&e(i)});var d=C(r,2);D(d,17,()=>s,e=>e.name,(e,t)=>{{let n=f(()=>y(t).name.toLowerCase()),r=f(()=>y(p)===y(t).name);Y(e,{get href(){return`#${y(n)??``}`},get icon(){return y(t).icon},get current(){return y(r)},onclick:e=>{e.preventDefault(),x(p,y(t).name,!0)},children:(e,n)=>{a();var r=u();g(()=>o(r,y(t).name)),c(e,r)},$$slots:{default:!0}})}}),c(e,n)},$$slots:{default:!0}})}var w=C(S,2),T=E(w,!0);r(h),g(()=>{d(h,1,i([`flex h-104 w-full max-w-xl overflow-hidden rounded-md border`,l.current?`flex-row`:`flex-col-reverse`])),o(T,y(p))}),c(e,h),m()}var ee=`<script lang="ts">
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