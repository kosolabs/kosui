import{n as e}from"./XKyaHtl9.js";import{D as t,E as n,F as r,K as i,M as a,Q as o,St as s,Tt as c,U as l,V as u,a as d,bt as f,ct as p,d as m,dt as h,ft as g,k as _,lt as v,n as y,ot as b,r as x,rt as ee,st as S,t as C,xt as w,yt as T}from"./DE1w6tlj.js";import{b as E,n as D}from"./CRQpPrUW.js";import{n as O,r as k,t as A}from"./D29-8RgM.js";import{n as j}from"./CPVBTvBZ.js";import{t as M}from"./DrSAwzRK.js";var N={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`}],[`path`,{d:`M19 12H5`}]]};N.node;var P=new Set([`$$slots`,`$$events`,`$$legacy`]);function F(e,t){let n=y(t,P);j(e,x(()=>n,{get icon(){return N}}))}var I={name:`square-pen`,size:24,node:[[`path`,{d:`M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7`}],[`path`,{d:`M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z`}]],aliases:[`pen-box`,`edit`,`pen-square`]};I.node;var L=new Set([`$$slots`,`$$events`,`$$legacy`]);function R(e,t){let n=y(t,L);j(e,x(()=>n,{get icon(){return I}}))}var z=new Set([`$$slots`,`$$events`,`$$legacy`,`leading`,`trailing`,`el`,`class`,`children`]),B=l(`<div class="flex shrink-0 items-center"><!></div>`),V=l(`<div class="flex shrink-0 items-center gap-1"><!></div>`),H=l(`<header><!> <div class="min-w-0 grow truncate px-2 text-[1.375rem] leading-7"><!></div> <!></header>`);function U(e,t){f(t,!0);let n=C(t,`el`,15),r=y(t,z);var i=H();m(i,e=>({class:e,...r}),[()=>E(`sticky top-0 z-10 flex h-16 shrink-0 items-center gap-1 bg-m3-surface px-2 text-m3-on-surface`,`[animation-duration:auto] [animation-fill-mode:both] [animation-name:m3-scrolled-under] [animation-range:0_1rem] [animation-timeline:scroll()] [animation-timing-function:linear]`,t.class)]);var o=b(i),c=e=>{var n=B(),r=b(n);a(r,()=>t.leading),s(n),u(e,n)};_(o,e=>{t.leading&&e(c)});var l=v(o,2),p=b(l);a(p,()=>t.children),s(l);var h=v(l,2),g=e=>{var n=V(),r=b(n);a(r,()=>t.trailing),s(n),u(e,n)};_(h,e=>{t.trailing&&e(g)}),s(i),d(i,e=>n(e),()=>n()),u(e,i),T()}var W=l(`<!> <!>`,1),G=l(`<h1 class="truncate">Variations on a Theme by Paganini</h1>`),K=l(`<div class="flex w-full max-w-sm flex-col items-center gap-3"><div class="w-full rounded-md border"><!> <p class="p-4 text-sm">Sergei Rachmaninoff wrote 24 variations on the last of Niccolò Paganini's
      24 Caprices for solo violin. The eighteenth turns the theme upside down
      and slows it into a melody that has outlived the rest of the piece.</p></div> <p class="text-sm" aria-live="polite"> </p></div>`);function q(e){let t=g(`No action yet`);var n=K(),a=b(n);U(b(a),{leading:e=>{D(e,{href:`#top-app-bar`,variant:`plain`,get icon(){return F},"aria-label":`All pieces`})},trailing:e=>{var n=W(),r=S(n);D(r,{variant:`plain`,get icon(){return R},"aria-label":`Edit`,onclick:()=>h(t,`Editing`)});var a=v(r,2);A(a,{placement:`bottom-end`,trigger:(e,t=c)=>{D(e,x(t,{variant:`plain`,get icon(){return k},"aria-label":`More actions`}))},children:(e,n)=>{var r=W(),a=S(r);O(a,{onSelect:()=>h(t,`Shared`),children:(e,t)=>{w();var n=i(`Share`);u(e,n)},$$slots:{default:!0}});var o=v(a,2);O(o,{onSelect:()=>h(t,`Printed`),children:(e,t)=>{w();var n=i(`Print`);u(e,n)},$$slots:{default:!0}}),u(e,r)},$$slots:{trigger:!0,default:!0}}),u(e,n)},children:(e,t)=>{var n=G();u(e,n)},$$slots:{leading:!0,trailing:!0,default:!0}}),w(2),s(a);var l=v(a,2),d=p(l,!0);s(n),ee(()=>r(d,o(t))),u(e,n)}var J=l(`<li class="rounded-md bg-m3-surface-container-high p-3"></li>`),Y=l(`<div class="flex h-64 w-full max-w-sm flex-col overflow-hidden rounded-md border [timeline-scope:--content]"><!> <div class="overflow-y-auto [scroll-timeline:--content]"><ul class="flex flex-col gap-3 p-4 text-sm"></ul></div></div>`);function X(e){var r=Y(),a=b(r);U(a,{class:`[animation-timeline:--content]`,leading:e=>{D(e,{variant:`plain`,get icon(){return M},"aria-label":`Navigation`})},children:(e,t)=>{w();var n=i(`Projects`);u(e,n)},$$slots:{leading:!0,default:!0}});var o=v(a,2),c=b(o);n(c,20,()=>({length:10}),t,(e,t,n)=>{var r=J();r.textContent=`Project ${n+1}`,u(e,r)}),s(c),s(o),s(r),u(e,r)}var Z=`<script lang="ts">
  import { Button, Menu, MenuItem, TopAppBar } from "#lib/index.js";
  import { ArrowLeft, EllipsisVertical, SquarePen } from "@lucide/svelte";

  let last = $state("No action yet");
<\/script>

<div class="flex w-full max-w-sm flex-col items-center gap-3">
  <div class="w-full rounded-md border">
    <TopAppBar>
      {#snippet leading()}
        <Button
          href="#top-app-bar"
          variant="plain"
          icon={ArrowLeft}
          aria-label="All pieces"
        />
      {/snippet}
      <h1 class="truncate">Variations on a Theme by Paganini</h1>
      {#snippet trailing()}
        <Button
          variant="plain"
          icon={SquarePen}
          aria-label="Edit"
          onclick={() => (last = "Editing")}
        />
        <Menu placement="bottom-end">
          {#snippet trigger(props)}
            <Button
              {...props}
              variant="plain"
              icon={EllipsisVertical}
              aria-label="More actions"
            />
          {/snippet}
          <MenuItem onSelect={() => (last = "Shared")}>Share</MenuItem>
          <MenuItem onSelect={() => (last = "Printed")}>Print</MenuItem>
        </Menu>
      {/snippet}
    </TopAppBar>
    <p class="p-4 text-sm">
      Sergei Rachmaninoff wrote 24 variations on the last of Niccolò Paganini's
      24 Caprices for solo violin. The eighteenth turns the theme upside down
      and slows it into a melody that has outlived the rest of the piece.
    </p>
  </div>
  <p class="text-sm" aria-live="polite">{last}</p>
</div>
`,Q=`<script lang="ts">
  import { Button, TopAppBar } from "#lib/index.js";
  import { Menu } from "@lucide/svelte";
<\/script>

<div
  class="flex h-64 w-full max-w-sm flex-col overflow-hidden rounded-md border [timeline-scope:--content]"
>
  <TopAppBar class="[animation-timeline:--content]">
    {#snippet leading()}
      <Button variant="plain" icon={Menu} aria-label="Navigation" />
    {/snippet}
    Projects
  </TopAppBar>
  <div class="overflow-y-auto [scroll-timeline:--content]">
    <ul class="flex flex-col gap-3 p-4 text-sm">
      {#each { length: 10 }, index (index)}
        <li class="rounded-md bg-m3-surface-container-high p-3">
          Project {index + 1}
        </li>
      {/each}
    </ul>
  </div>
</div>
`,te=e({docs:()=>$}),$={intro:`A top app bar heads a screen with its title, a navigation button before it, like back or a menu, and actions after it. It's Material 3's small top app bar: it sits on the page's surface and rises to a container color as content scrolls under it, so people can tell where the page starts. It sticks to the top of the element that scrolls, and needs no JavaScript to notice the scroll.`,examples:[{title:`Actions in a menu`,description:"Keep two or three actions in the bar and put the rest in a [Menu](/menus). A long title truncates with `truncate` on the heading, so the actions stay put.",source:Z,component:q},{title:`Beside the scroller`,description:"The bar watches the nearest element that scrolls around it. When the bar sits beside the scroller instead, like above an app's scrolling `<main>`, name the scroller's timeline with `scroll-timeline`, share the name from a common ancestor with `timeline-scope`, and point the bar at it with `animation-timeline`.",source:Q,component:X}],accessibility:["TopAppBar renders a `<header>`. Directly in `<body>`, it's the page's `banner` landmark.","Put the title in a heading, usually the page's `<h1>`, so screen readers can find it.","Icon buttons in the bar need names, with `aria-label` or `tooltip`.",`The color change follows the scroll position, not time, so it doesn't animate on its own.`],api:[{rows:[{name:`children`,type:`Snippet`,description:`The title, usually a heading.`},{name:`leading`,type:`Snippet`,description:`Content before the title, usually a back or navigation button.`},{name:`trailing`,type:`Snippet`,description:`Content after the title, like action buttons.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<header>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<header>`. Your classes override the bar's, like `[animation-timeline:--content]` to follow a named scroller."}],note:"Every other attribute, event handler and attachment passes through to the `<header>`."}]};export{F as i,te as n,U as r,$ as t};