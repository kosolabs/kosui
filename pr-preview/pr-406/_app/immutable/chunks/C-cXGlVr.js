import{n as e}from"./BLXQ4ufn.js";import{$ as f,B as n,C as r,Ct as i,D,Et as o,Ot as s,P,R,St as T,U,a,dt as p,et as m,ht as h,it as g,j,kt as v,mt as y,n as b,nt as x,r as S,t,tt as E,u,w}from"./DJf6i8BK.js";import{C,n as O}from"./_iRIJbyT.js";import{n as k,r as A,t as _}from"./Brc_-alC.js";import{t as M}from"./DZcdsECa.js";import{t as N}from"./CVKOik5l.js";var c={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`}],[`path`,{d:`M19 12H5`}]]};c.node;var F=new Set([`$$slots`,`$$events`,`$$legacy`]);function I(e,f){let n=b(f,F);M(e,S(()=>n,{get icon(){return c}}))}var L={name:`square-pen`,size:24,node:[[`path`,{d:`M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7`}],[`path`,{d:`M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z`}]],aliases:[`pen-box`,`edit`,`pen-square`]};L.node;var l=new Set([`$$slots`,`$$events`,`$$legacy`]);function z(e,f){let n=b(f,l);M(e,S(()=>n,{get icon(){return L}}))}var B=new Set([`$$slots`,`$$events`,`$$legacy`,`leading`,`trailing`,`el`,`class`,`children`]),V=n(`<div class="flex shrink-0 items-center"><!></div>`),H=n(`<div class="flex shrink-0 items-center gap-1"><!></div>`),d=n(`<header><!> <div class="min-w-0 grow truncate p-2 text-[1.375rem] leading-7"><!></div> <!></header>`);function W(e,n){i(n,!0);let r=t(n,`el`,15),o=b(n,B);var s=d();u(s,e=>({class:e,...o}),[()=>C(`sticky top-0 z-10 box-content flex h-16 shrink-0 items-center gap-1 bg-m3-surface px-2 pt-[env(safe-area-inset-top)] pr-[calc(0.5rem+env(safe-area-inset-right))] pl-[calc(0.5rem+env(safe-area-inset-left))] text-m3-on-surface`,`[animation-duration:auto] [animation-fill-mode:both] [animation-range:0_1rem] [animation-timeline:scroll()] [animation-timing-function:linear] supports-[animation-timeline:scroll()]:[animation-name:m3-scrolled-under]`,n.class)]);var P=f(s),U=e=>{var r=V(),i=f(r);j(i,()=>n.leading),v(r),R(e,r)};D(P,e=>{n.leading&&e(U)});var p=x(P,2),m=f(p);j(m,()=>n.children),v(p);var h=x(p,2),g=e=>{var r=H(),i=f(r);j(i,()=>n.trailing),v(r),R(e,r)};D(h,e=>{n.trailing&&e(g)}),v(s),a(s,e=>r(e),()=>r()),R(e,s),T()}var G=n(`<!> <!>`,1),K=n(`<h1 class="truncate">Variations on a Theme by Paganini</h1>`),q=n(`<div class="flex w-full max-w-sm flex-col items-center gap-3"><div class="w-full rounded-md border"><!> <p class="p-4 text-sm">Sergei Rachmaninoff wrote 24 variations on the last of Niccolò Paganini's
      24 Caprices for solo violin. The eighteenth turns the theme upside down
      and slows it into a melody that has outlived the rest of the piece.</p></div> <p class="text-sm" aria-live="polite"> </p></div>`),J=n(`<li class="rounded-md bg-m3-surface-container-high p-3"></li>`),Y=n(`<div class="flex h-64 w-full max-w-sm flex-col overflow-hidden rounded-md border [timeline-scope:--content]"><!> <div class="overflow-y-auto [scroll-timeline:--content]"><ul class="flex flex-col gap-3 p-4 text-sm"></ul></div></div>`),X=e({docs:()=>Z}),Z={intro:"A top app bar heads a screen with its title, a navigation button before it, like back or a menu, and actions after it. It's Material 3's small top app bar: it sits on the page's surface and rises to a container color as content scrolls under it, so people can tell where the page starts. It sticks to the top of the element that scrolls, and needs no JavaScript to notice the scroll. When a page sets `viewport-fit=cover`, the bar reaches under the status bar and keeps its content below it.",examples:[{title:`Actions in a menu`,description:"Keep two or three actions in the bar and put the rest in a [Menu](/menus). A long title truncates with `truncate` on the heading, so the actions stay put.",source:`<script lang="ts">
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
`,component:function(e){let n=h(`No action yet`);var r=q(),i=f(r);W(f(i),{leading:e=>{O(e,{href:`#top-app-bar`,variant:`plain`,get icon(){return I},"aria-label":`All pieces`})},trailing:e=>{var f=G(),r=m(f);O(r,{variant:`plain`,get icon(){return z},"aria-label":`Edit`,onclick:()=>y(n,`Editing`)});var i=x(r,2);_(i,{placement:`bottom-end`,trigger:(e,f=o)=>{O(e,S(f,{variant:`plain`,get icon(){return A},"aria-label":`More actions`}))},children:(e,f)=>{var r=G(),i=m(r);k(i,{onSelect:()=>y(n,`Shared`),children:(e,f)=>{s();var n=U(`Share`);R(e,n)},$$slots:{default:!0}});var D=x(i,2);k(D,{onSelect:()=>y(n,`Printed`),children:(e,f)=>{s();var n=U(`Print`);R(e,n)},$$slots:{default:!0}}),R(e,r)},$$slots:{trigger:!0,default:!0}}),R(e,f)},children:(e,f)=>{var n=K();R(e,n)},$$slots:{leading:!0,trailing:!0,default:!0}}),s(2),v(i);var D=x(i,2),T=E(D,!0);v(r),p(()=>P(T,g(n))),R(e,r)}},{title:`Beside the scroller`,description:"The bar watches the nearest element that scrolls around it. When the bar sits beside the scroller instead, like above an app's scrolling `<main>`, name the scroller's timeline with `scroll-timeline`, share the name from a common ancestor with `timeline-scope`, and point the bar at it with `animation-timeline`.",source:`<script lang="ts">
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
`,component:function(e){var n=Y(),i=f(n);W(i,{class:`[animation-timeline:--content]`,leading:e=>{O(e,{variant:`plain`,get icon(){return N},"aria-label":`Navigation`})},children:(e,f)=>{s();var n=U(`Projects`);R(e,n)},$$slots:{leading:!0,default:!0}});var D=x(i,2),o=f(D);r(o,20,()=>({length:10}),w,(e,f,n)=>{var r=J();r.textContent=`Project ${n+1}`,R(e,r)}),v(o),v(D),v(n),R(e,n)}}],accessibility:["TopAppBar renders a `<header>`. Directly in `<body>`, it's the page's `banner` landmark.","Put the title in a heading, usually the page's `<h1>`, so screen readers can find it.","Icon buttons in the bar need names, with `aria-label` or `tooltip`.",`The color change follows the scroll position, not time, so it doesn't animate on its own.`],api:[{rows:[{name:`children`,type:`Snippet`,description:`The title, usually a heading.`},{name:`leading`,type:`Snippet`,description:`Content before the title, usually a back or navigation button.`},{name:`trailing`,type:`Snippet`,description:`Content after the title, like action buttons.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<header>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<header>`. Your classes override the bar's, like `[animation-timeline:--content]` to follow a named scroller."}],note:"Every other attribute, event handler and attachment passes through to the `<header>`."}]};export{I as i,X as n,W as r,Z as t};