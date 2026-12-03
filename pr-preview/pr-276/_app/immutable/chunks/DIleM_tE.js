import{n as e}from"./XKyaHtl9.js";import{H as t,K as n,M as r,Q as i,St as a,U as o,V as s,bt as c,dt as l,ft as u,k as d,lt as f,mt as p,n as m,ot as h,p as g,r as _,rt as v,st as y,t as b,xt as x,yt as S}from"./DE1w6tlj.js";import{t as C}from"./Bnl2huKZ.js";import{n as w,y as T}from"./k9SR-AZJ.js";import{t as E}from"./kDt_B3wr.js";var D=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`class`,`variant`,`shape`]),O=o(`<div class="invisible"><!></div>`);function k(e,n){c(n,!0);let o=b(n,`shape`,3,`xs`),l=m(n,D);{let c=p(()=>T(`min-h-lh motion-safe:animate-pulse`,!n.variant&&`bg-m3-surface-container`,n.class));E(e,_({get class(){return i(c)},get variant(){return n.variant},get shape(){return o()}},()=>l,{children:(e,i)=>{var o=t(),c=y(o),l=e=>{var t=O(),i=h(t);r(i,()=>n.children),a(t),s(e,t)};d(c,e=>{n.children&&e(l)}),s(e,o)},$$slots:{default:!0}}))}S()}var A=o(`<!> <div class="flex flex-1 flex-col gap-1 text-sm"><!> <!></div>`,1),j=o(`<!> <div class="flex flex-col gap-1 text-sm"><span class="font-medium">Ada Lovelace</span> <span class="text-m3-on-surface-variant">ada@example.com</span></div>`,1),M=o(`<div class="flex flex-col items-center gap-4"><div aria-label="Profile" role="region" class="flex w-72 items-center gap-3"><!></div> <!></div>`);function N(e){let t=u(!0);function r(){l(t,!0),setTimeout(()=>l(t,!1),2e3)}r();var o=M(),c=h(o),p=h(c),m=e=>{var t=A(),n=y(t);k(n,{shape:`full`,class:`size-9 shrink-0`});var r=f(n,2),i=h(r);k(i,{class:`w-2/3`}),k(f(i,2),{class:`w-full`}),a(r),s(e,t)},_=e=>{var t=j(),r=y(t);C(r,{class:`shrink-0`,children:(e,t)=>{x();var r=n(`AL`);s(e,r)},$$slots:{default:!0}}),x(2),s(e,t)};d(p,e=>{i(t)?e(m):e(_,-1)}),a(c);var b=f(c,2);w(b,{variant:`text`,onclick:r,get disabled(){return i(t)},children:(e,t)=>{x();var r=n(`Reload`);s(e,r)},$$slots:{default:!0}}),a(o),v(()=>g(c,`aria-busy`,i(t))),s(e,o)}var P=o(`<div class="flex items-center gap-2"><!> <!></div>`);function F(e){var t=P(),r=h(t);k(r,{class:`w-fit`,children:(e,t)=>{w(e,{children:(e,t)=>{x();var r=n(`Save changes`);s(e,r)},$$slots:{default:!0}})},$$slots:{default:!0}}),k(f(r,2),{class:`w-fit text-2xl`,children:(e,t)=>{x();var r=n(`Ada Lovelace`);s(e,r)},$$slots:{default:!0}}),a(t),s(e,t)}var I=`<script lang="ts">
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
      <Skeleton shape="full" class="size-9 shrink-0" />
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