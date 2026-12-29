import{n as e}from"./BLXQ4ufn.js";import{$ as t,C as n,Et as r,H as i,L as a,O as o,P as s,Q as c,R as l,T as u,Tt as d,a as f,bt as p,et as m,g as h,gt as g,j as _,mt as v,n as y,pt as b,r as x,rt as S,t as C,tt as w,u as T,ut as E,x as D,yt as O,z as k}from"./ItJrAwJh.js";import{C as A,a as j,n as M,u as N}from"./axD4XGDC.js";import{t as P}from"./r2QD1KzZ.js";import{t as F}from"./DUQCn3Id.js";import{n as I,t as L}from"./CjXIABcE.js";var R={name:`calendar`,size:24,node:[[`path`,{d:`M8 2v3`}],[`path`,{d:`M16 2v3`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`}],[`path`,{d:`M3 9h18`}]]};R.node;var z=new Set([`$$slots`,`$$events`,`$$legacy`]);function B(e,t){let n=y(t,z);P(e,x(()=>n,{get icon(){return R}}))}var V={name:`house`,size:24,node:[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`}]],aliases:[`home`]};V.node;var H=new Set([`$$slots`,`$$events`,`$$legacy`]);function U(e,t){let n=y(t,H);P(e,x(()=>n,{get icon(){return V}}))}var W=new Set([`$$slots`,`$$events`,`$$legacy`,`orientation`,`el`,`class`,`children`]),G=k(`<nav><!></nav>`);function K(e,t){p(t,!0);let n=C(t,`orientation`,3,`horizontal`),i=C(t,`el`,15),o=y(t,W);var s=G();T(s,e=>({class:e,...o}),[()=>A(`flex text-m3-on-surface-variant`,n()===`horizontal`&&`min-h-16 items-stretch justify-around bg-m3-surface-container pb-[env(safe-area-inset-bottom)] [&>a]:flex-1`,n()===`vertical`&&`w-20 shrink-0 flex-col items-center gap-3 overflow-y-auto bg-m3-surface py-4`,t.class)]);var l=c(s);_(l,()=>t.children),r(s),f(s,e=>i(e),()=>i()),a(e,s),O()}var q=new Set([`$$slots`,`$$events`,`$$legacy`,`href`,`icon`,`current`,`badge`,`el`,`class`,`children`]),J=k(`<a><span class="relative isolate flex h-8 w-14 items-center justify-center rounded-full group-focus-visible:outline-3 group-focus-visible:outline-offset-2 group-focus-visible:outline-m3-secondary group-aria-[current=page]:text-m3-on-secondary-container before:absolute before:inset-0 before:-z-10 before:scale-x-50 before:rounded-full before:bg-m3-secondary-container before:opacity-0 group-aria-[current=page]:before:scale-x-100 group-aria-[current=page]:before:opacity-100 after:absolute after:inset-0 after:rounded-full group-hover:after:bg-m3-on-surface/8 motion-safe:before:transition-[opacity,scale] motion-safe:before:duration-200 motion-safe:before:ease-out"><!></span> <span class="max-w-full truncate"><!></span></a>`);function Y(e,n){p(n,!0);let i=C(n,`current`,3,!1),s=C(n,`el`,15),u=y(n,q);var d=J();T(d,e=>({href:n.href,"aria-current":i()?`page`:void 0,class:e,...u}),[()=>A(`group flex min-w-0 flex-col items-center justify-center gap-1 py-1 text-xs font-medium outline-none aria-[current=page]:text-m3-on-surface`,n.class)]);var m=c(d),h=c(m),g=e=>{j(e,{get content(){return n.badge},children:(e,r)=>{var i=l(),o=t(i);D(o,()=>n.icon,(e,t)=>{t(e,{class:`size-6`})}),a(e,i)},$$slots:{default:!0}})},v=e=>{var r=l(),i=t(r);D(i,()=>n.icon,(e,t)=>{t(e,{class:`size-6`})}),a(e,r)};o(h,e=>{n.badge?e(g):e(v,-1)}),r(m);var b=w(m,2),x=c(b);_(x,()=>n.children),r(b),r(d),f(d,e=>s(e),()=>s()),a(e,d),O()}var X=k(`<!> <!>`,1),Z=k(`<div><!> <p class="flex grow items-center justify-center p-4 text-sm" aria-live="polite"> </p></div>`),Q=e({docs:()=>$}),$={intro:"A navigation bar switches between an app's top destinations, three to five of them, each with an icon and a short label. It's Material 3's navigation bar along the bottom of small screens, and its navigation rail down the side of larger ones: set `orientation` to `\"vertical\"` for a rail. The current destination's icon sits in a filled indicator. For more destinations, or ones in groups, use a [Drawer](/drawer) with [Nav Items](/nav-item).",examples:[{title:`Responsive`,description:"Switch between a bar and a rail with the screen's width, here with Svelte's `MediaQuery`. The bar goes below the content and the rail beside it. A rail can hold an action above its destinations, like a compose button. Make this window narrower to see the bar.",source:`<script lang="ts">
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
`,component:function(e,l){p(l,!0);let f=[{name:`Home`,icon:U},{name:`Inbox`,icon:F},{name:`Calendar`,icon:B},{name:`Settings`,icon:L}],_=new N(`(min-width: 48rem)`),y=v(`Inbox`);var x=Z(),C=c(x);{let e=g(()=>_.current?`vertical`:`horizontal`);K(C,{get orientation(){return S(e)},"aria-label":`Mail`,children:(e,r)=>{var c=X(),l=t(c),u=e=>{M(e,{variant:`tonal`,size:`lg`,shape:`lg`,get icon(){return I},"aria-label":`Compose`,class:`mb-4`})};o(l,e=>{_.current&&e(u)});var p=w(l,2);n(p,17,()=>f,e=>e.name,(e,t)=>{{let n=g(()=>S(t).name.toLowerCase()),r=g(()=>S(y)===S(t).name);Y(e,{get href(){return`#${S(n)??``}`},get icon(){return S(t).icon},get current(){return S(r)},onclick:e=>{e.preventDefault(),b(y,S(t).name,!0)},children:(e,n)=>{d();var r=i();E(()=>s(r,S(t).name)),a(e,r)},$$slots:{default:!0}})}}),a(e,c)},$$slots:{default:!0}})}var T=w(C,2),D=m(T,!0);r(x),E(()=>{h(x,1,u([`flex h-104 w-full max-w-xl overflow-hidden rounded-md border`,_.current?`flex-row`:`flex-col-reverse`])),s(D,S(y))}),a(e,x),O()}}],accessibility:['NavBar renders a `<nav>`, a navigation landmark. Name it with `aria-label`, like "Main".','Each `NavBarItem` is a link. The current one gets `aria-current="page"`, which screen readers announce, as well as the filled indicator.',`The label names the link and the icon is decorative, so keep labels short rather than hiding them.`,`A badge's text is part of the link's name, read before the label. For a count, add visually hidden words with a snippet, like \`3<span class="sr-only"> unread</span>\`.`,`The bar along the bottom pads itself above the home indicator on phones that have one.`],api:[{name:`NavBar`,rows:[{name:`children`,type:`Snippet`,description:"The bar's `NavBarItem`s. A rail can hold other content above them, like a button."},{name:`orientation`,type:`"horizontal" | "vertical"`,default:`"horizontal"`,description:`A bar whose destinations share its width, or a rail that stacks them.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<nav>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<nav>`. Your classes override the bar's."}],note:"Every other attribute, event handler and attachment passes through to the `<nav>`."},{name:`NavBarItem`,rows:[{name:`href`,type:`string`,description:`Where the item links.`},{name:`icon`,type:`LucideIcon`,description:`The destination's icon, above its label.`},{name:`children`,type:`Snippet`,description:`The label, a word or two.`},{name:`current`,type:`boolean`,default:`false`,description:`Whether the item is the current page. In SvelteKit, compare href with page.url.pathname.`},{name:`badge`,type:`string | Snippet`,description:`A [Badge](/badge) on the icon, like a count.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<a>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<a>`. Your classes override the item's."}],note:"Every other attribute, event handler and attachment passes through to the `<a>`."}]};export{U as a,K as i,Q as n,B as o,Y as r,$ as t};