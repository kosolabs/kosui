import{n as e}from"./BLXQ4ufn.js";import{$ as t,Dt as n,Et as v,H,L,O,P,Q as c,T,a,bt as f,d,et as p,j,mt as h,n as g,pt as _,r,rt as y,t as b,tt as x,ut as S,w,wt as D,xt as l,z}from"./Cbzvd-rd.js";import{C,n as o}from"./BggvQJ47.js";import{n as k,r as A,t as m}from"./BoBGhUum.js";import{t as M}from"./sp4MCs4t.js";import{t as N}from"./Cpnthz_k.js";var s={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`}],[`path`,{d:`M19 12H5`}]]};s.node;var F=new Set([`$$slots`,`$$events`,`$$legacy`]);function I(e,t){let n=g(t,F);M(e,r(()=>n,{get icon(){return s}}))}var u={name:`square-pen`,size:24,node:[[`path`,{d:`M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7`}],[`path`,{d:`M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z`}]],aliases:[`pen-box`,`edit`,`pen-square`]};u.node;var R=new Set([`$$slots`,`$$events`,`$$legacy`]);function E(e,t){let n=g(t,R);M(e,r(()=>n,{get icon(){return u}}))}var B=new Set([`$$slots`,`$$events`,`$$legacy`,`leading`,`trailing`,`el`,`class`,`children`]),V=z(`<div class="flex shrink-0 items-center"><!></div>`),i=z(`<div class="flex shrink-0 items-center gap-1"><!></div>`),U=z(`<header><!> <div class="min-w-0 grow truncate p-2 text-[1.375rem] leading-7"><!></div> <!></header>`);function W(e,t){l(t,!0);let v=b(t,`el`,15),H=g(t,B);var P=U();d(P,e=>({class:e,...H}),[()=>C(`sticky top-0 z-10 box-content flex h-16 shrink-0 items-center gap-1 bg-m3-surface px-2 pt-[env(safe-area-inset-top)] pr-[calc(0.5rem+env(safe-area-inset-right))] pl-[calc(0.5rem+env(safe-area-inset-left))] text-m3-on-surface`,`[animation-duration:auto] [animation-fill-mode:both] [animation-range:0_1rem] [animation-timeline:scroll()] [animation-timing-function:linear] supports-[animation-timeline:scroll()]:[animation-name:m3-scrolled-under]`,t.class)]);var T=c(P),p=e=>{var v=V(),H=c(v);j(H,()=>t.leading),n(v),L(e,v)};O(T,e=>{t.leading&&e(p)});var h=x(T,2),_=c(h);j(_,()=>t.children),n(h);var r=x(h,2),y=e=>{var v=i(),H=c(v);j(H,()=>t.trailing),n(v),L(e,v)};O(r,e=>{t.trailing&&e(y)}),n(P),a(P,e=>v(e),()=>v()),L(e,P),f()}var G=z(`<!> <!>`,1),K=z(`<h1 class="truncate">Variations on a Theme by Paganini</h1>`),q=z(`<div class="flex w-full max-w-sm flex-col items-center gap-3"><div class="w-full rounded-md border"><!> <p class="p-4 text-sm">Sergei Rachmaninoff wrote 24 variations on the last of Niccolò Paganini's
      24 Caprices for solo violin. The eighteenth turns the theme upside down
      and slows it into a melody that has outlived the rest of the piece.</p></div> <p class="text-sm" aria-live="polite"> </p></div>`),J=z(`<li class="rounded-md bg-m3-surface-container-high p-3"></li>`),Y=z(`<div class="flex h-64 w-full max-w-sm flex-col overflow-hidden rounded-md border [timeline-scope:--content]"><!> <div class="overflow-y-auto [scroll-timeline:--content]"><ul class="flex flex-col gap-3 p-4 text-sm"></ul></div></div>`),X=e({docs:()=>Z}),Z={intro:"A top app bar heads a screen with its title, a navigation button before it, like back or a menu, and actions after it. It's Material 3's small top app bar: it sits on the page's surface and rises to a container color as content scrolls under it, so people can tell where the page starts. It sticks to the top of the element that scrolls, and needs no JavaScript to notice the scroll. When a page sets `viewport-fit=cover`, the bar reaches under the status bar and keeps its content below it.",examples:[{title:`Actions in a menu`,description:"Keep two or three actions in the bar and put the rest in a [Menu](/menus). A long title truncates with `truncate` on the heading, so the actions stay put.",source:`<script lang="ts">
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
`,component:function(e){let O=h(`No action yet`);var T=q(),a=c(T);W(c(a),{leading:e=>{o(e,{href:`#top-app-bar`,variant:`plain`,get icon(){return I},"aria-label":`All pieces`})},trailing:e=>{var n=G(),P=t(n);o(P,{variant:`plain`,get icon(){return E},"aria-label":`Edit`,onclick:()=>_(O,`Editing`)});var c=x(P,2);m(c,{placement:`bottom-end`,trigger:(e,t=D)=>{o(e,r(t,{variant:`plain`,get icon(){return A},"aria-label":`More actions`}))},children:(e,n)=>{var P=G(),c=t(P);k(c,{onSelect:()=>_(O,`Shared`),children:(e,t)=>{v();var n=H(`Share`);L(e,n)},$$slots:{default:!0}});var T=x(c,2);k(T,{onSelect:()=>_(O,`Printed`),children:(e,t)=>{v();var n=H(`Print`);L(e,n)},$$slots:{default:!0}}),L(e,P)},$$slots:{trigger:!0,default:!0}}),L(e,n)},children:(e,t)=>{var n=K();L(e,n)},$$slots:{leading:!0,trailing:!0,default:!0}}),v(2),n(a);var f=x(a,2),d=p(f,!0);n(T),S(()=>P(d,y(O))),L(e,T)}},{title:`Beside the scroller`,description:"The bar watches the nearest element that scrolls around it. When the bar sits beside the scroller instead, like above an app's scrolling `<main>`, name the scroller's timeline with `scroll-timeline`, share the name from a common ancestor with `timeline-scope`, and point the bar at it with `animation-timeline`.",source:`<script lang="ts">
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
`,component:function(e){var t=Y(),O=c(t);W(O,{class:`[animation-timeline:--content]`,leading:e=>{o(e,{variant:`plain`,get icon(){return N},"aria-label":`Navigation`})},children:(e,t)=>{v();var n=H(`Projects`);L(e,n)},$$slots:{leading:!0,default:!0}});var P=x(O,2),a=c(P);w(a,20,()=>({length:10}),T,(e,t,n)=>{var v=J();v.textContent=`Project ${n+1}`,L(e,v)}),n(a),n(P),n(t),L(e,t)}}],accessibility:["TopAppBar renders a `<header>`. Directly in `<body>`, it's the page's `banner` landmark.","Put the title in a heading, usually the page's `<h1>`, so screen readers can find it.","Icon buttons in the bar need names, with `aria-label` or `tooltip`.",`The color change follows the scroll position, not time, so it doesn't animate on its own.`],api:[{rows:[{name:`children`,type:`Snippet`,description:`The title, usually a heading.`},{name:`leading`,type:`Snippet`,description:`Content before the title, usually a back or navigation button.`},{name:`trailing`,type:`Snippet`,description:`Content after the title, like action buttons.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<header>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<header>`. Your classes override the bar's, like `[animation-timeline:--content]` to follow a named scroller."}],note:"Every other attribute, event handler and attachment passes through to the `<header>`."}]};export{I as i,X as n,W as r,Z as t};