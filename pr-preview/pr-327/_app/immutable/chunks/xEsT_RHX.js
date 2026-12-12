import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as r,M as i,R as a,Tt as o,U as s,bt as c,dt as l,et as u,gt as d,it as f,k as p,mt as m,n as h,nt as g,p as _,pt as v,r as y,t as b,yt as x,z as S}from"./CC0BzYSy.js";import{t as C}from"./C1f2uyb4.js";import{n as w,x as T}from"./G-hWaA5E.js";import{t as E}from"./vHOjTDmI.js";var D=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`class`,`variant`,`shape`]),O=n(`<div class="invisible"><!></div>`);function k(e,n){c(n,!0);let o=b(n,`shape`,3,`xs`),s=h(n,D);{let c=d(()=>T(`min-h-lh motion-safe:animate-pulse`,!n.variant&&`bg-m3-surface-container`,n.class));E(e,y({get class(){return f(c)},get variant(){return n.variant},get shape(){return o()}},()=>s,{children:(e,o)=>{var s=S(),c=u(s),l=e=>{var o=O(),s=t(o);i(s,()=>n.children),r(o),a(e,o)};p(c,e=>{n.children&&e(l)}),a(e,s)},$$slots:{default:!0}}))}x()}var A=n(`<!> <div class="flex flex-1 flex-col gap-1 text-sm"><!> <!></div>`,1),j=n(`<!> <div class="flex flex-col gap-1 text-sm"><span class="font-medium">Ada Lovelace</span> <span class="text-m3-on-surface-variant">ada@example.com</span></div>`,1),M=n(`<div class="flex flex-col items-center gap-4"><div aria-label="Profile" role="region" class="flex w-72 items-center gap-3"><!></div> <!></div>`);function N(e){let n=m(!0);function i(){v(n,!0),setTimeout(()=>v(n,!1),2e3)}i();var c=M(),d=t(c),h=t(d),y=e=>{var n=A(),i=u(n);k(i,{shape:`full`,class:`size-10 shrink-0`});var o=g(i,2),s=t(o);k(s,{class:`w-2/3`}),k(g(s,2),{class:`w-full`}),r(o),a(e,n)},b=e=>{var t=j(),n=u(t);C(n,{class:`shrink-0`,children:(e,t)=>{o();var n=s(`AL`);a(e,n)},$$slots:{default:!0}}),o(2),a(e,t)};p(h,e=>{f(n)?e(y):e(b,-1)}),r(d);var x=g(d,2);w(x,{variant:`text`,onclick:i,get disabled(){return f(n)},children:(e,t)=>{o();var n=s(`Reload`);a(e,n)},$$slots:{default:!0}}),r(c),l(()=>_(d,`aria-busy`,f(n))),a(e,c)}var P=n(`<div class="flex items-center gap-2"><!> <!></div>`);function F(e){var n=P(),i=t(n);k(i,{class:`w-fit`,children:(e,t)=>{w(e,{children:(e,t)=>{o();var n=s(`Save changes`);a(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}}),k(g(i,2),{class:`w-fit text-2xl`,children:(e,t)=>{o();var n=s(`Ada Lovelace`);a(e,n)},$$slots:{default:!0}}),r(n),a(e,n)}var I=`<script lang="ts">
  import { Avatar, Button, Skeleton } from "#lib/index.js";

  let loading = $state(true);

  function reload() {
    loading = true;
    setTimeout(() => (loading = false), 2000);
  }

  reload();
<\/script>

<div class="flex flex-col items-center gap-4">
  <div
    aria-busy={loading}
    aria-label="Profile"
    role="region"
    class="flex w-72 items-center gap-3"
  >
    {#if loading}
      <Skeleton shape="full" class="size-10 shrink-0" />
      <div class="flex flex-1 flex-col gap-1 text-sm">
        <Skeleton class="w-2/3" />
        <Skeleton class="w-full" />
      </div>
    {:else}
      <Avatar class="shrink-0">AL</Avatar>
      <div class="flex flex-col gap-1 text-sm">
        <span class="font-medium">Ada Lovelace</span>
        <span class="text-m3-on-surface-variant">ada@example.com</span>
      </div>
    {/if}
  </div>
  <Button variant="text" onclick={reload} disabled={loading}>Reload</Button>
</div>
`,L=`<script lang="ts">
  import { Button, Skeleton } from "#lib/index.js";
<\/script>

<div class="flex items-center gap-2">
  <Skeleton class="w-fit">
    <Button>Save changes</Button>
  </Skeleton>
  <Skeleton class="w-fit text-2xl">Ada Lovelace</Skeleton>
</div>
`,R=e({docs:()=>z}),z={intro:`Skeletons stand in for content while it loads, in roughly its shape, so the page doesn't jump when the content arrives.`,examples:[{title:`Loading a profile`,description:"Mark the loading region with `aria-busy`, and swap the skeletons for the content when it arrives.",source:I,component:N},{title:`Sized by content`,description:`Children set a skeleton's size without being shown or read, so a skeleton can match a button or a heading exactly.`,source:L,component:F}],accessibility:[`Skeletons are hidden from screen readers. Children only set the size; they're invisible and aren't read.`,'Set `aria-busy="true"` on the region that\'s loading, and `false` once the content is in, so screen readers wait for the real content.',`The pulse stops for people who ask for reduced motion in their system settings.`],api:[{rows:[{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,description:`A container style in place of the default surface background.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:`The theme color a variant uses.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The skeleton's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the skeleton, like its width and height. Without a height, it's one line of text tall.`},{name:`children`,type:`Snippet`,description:`Content that sets the skeleton's size. It's invisible and isn't read.`}],note:"Every other attribute, event handler and attachment passes through to the skeleton's `<div>`."}]};export{R as n,k as r,z as t};