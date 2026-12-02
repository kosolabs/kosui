import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,O as i,St as a,V as o,Z as s,bt as c,dt as l,ft as u,j as d,lt as f,mt as p,n as m,nt as h,ot as g,p as _,r as v,st as y,t as b,xt as x,yt as S}from"./D64341MQ.js";import{t as C}from"./DgyjAHY2.js";import{n as w,v as T}from"./Cu2MsOBp.js";import{t as E}from"./DJJFCHjk.js";var D=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`class`,`variant`,`shape`]),O=r(`<div class="invisible"><!></div>`);function k(e,n){c(n,!0);let r=b(n,`shape`,3,`xs`),l=m(n,D);{let c=p(()=>T(`min-h-lh motion-safe:animate-pulse`,!n.variant&&`bg-m3-surface-container`,n.class));E(e,v({get class(){return s(c)},get variant(){return n.variant},get shape(){return r()}},()=>l,{children:(e,r)=>{var s=o(),c=y(s),l=e=>{var r=O(),i=g(r);d(i,()=>n.children),a(r),t(e,r)};i(c,e=>{n.children&&e(l)}),t(e,s)},$$slots:{default:!0}}))}S()}var A=r(`<!> <div class="flex flex-1 flex-col gap-1 text-sm"><!> <!></div>`,1),j=r(`<!> <div class="flex flex-col gap-1 text-sm"><span class="font-medium">Ada Lovelace</span> <span class="text-m3-on-surface-variant">ada@example.com</span></div>`,1),M=r(`<div class="flex flex-col items-center gap-4"><div aria-label="Profile" role="region" class="flex w-72 items-center gap-3"><!></div> <!></div>`);function N(e){let r=u(!0);function o(){l(r,!0),setTimeout(()=>l(r,!1),2e3)}o();var c=M(),d=g(c),p=g(d),m=e=>{var n=A(),r=y(n);k(r,{shape:`full`,class:`size-9 shrink-0`});var i=f(r,2),o=g(i);k(o,{class:`w-2/3`}),k(f(o,2),{class:`w-full`}),a(i),t(e,n)},v=e=>{var r=j(),i=y(r);C(i,{class:`shrink-0`,children:(e,r)=>{x();var i=n(`AL`);t(e,i)},$$slots:{default:!0}}),x(2),t(e,r)};i(p,e=>{s(r)?e(m):e(v,-1)}),a(d);var b=f(d,2);w(b,{variant:`text`,onclick:o,get disabled(){return s(r)},children:(e,r)=>{x();var i=n(`Reload`);t(e,i)},$$slots:{default:!0}}),a(c),h(()=>_(d,`aria-busy`,s(r))),t(e,c)}var P=r(`<div class="flex items-center gap-2"><!> <!></div>`);function F(e){var r=P(),i=g(r);k(i,{class:`w-fit`,children:(e,r)=>{w(e,{children:(e,r)=>{x();var i=n(`Save changes`);t(e,i)},$$slots:{default:!0}})},$$slots:{default:!0}}),k(f(i,2),{class:`w-fit text-2xl`,children:(e,r)=>{x();var i=n(`Ada Lovelace`);t(e,i)},$$slots:{default:!0}}),a(r),t(e,r)}var I=`<script lang="ts">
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