import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,Et as i,M as a,R as o,U as s,_t as c,bt as l,dt as u,et as d,ht as f,it as p,k as m,mt as h,n as g,nt as _,p as v,r as y,t as b,xt as x,z as S}from"./DaaopOMg.js";import{t as C}from"./HpoJTAPd.js";import{S as w,n as T}from"./Dtu5FW1l.js";import{t as E}from"./DjGR6M1p.js";var D=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`class`,`variant`,`shape`]),O=n(`<div class="invisible"><!></div>`);function k(e,n){x(n,!0);let i=b(n,`shape`,3,`xs`),s=g(n,D);{let l=c(()=>w(`min-h-lh motion-safe:animate-pulse`,!n.variant&&`bg-m3-surface-container`,n.class));E(e,y({get class(){return p(l)},get variant(){return n.variant},get shape(){return i()}},()=>s,{children:(e,i)=>{var s=S(),c=d(s),l=e=>{var i=O(),s=t(i);a(s,()=>n.children),r(i),o(e,i)};m(c,e=>{n.children&&e(l)}),o(e,s)},$$slots:{default:!0}}))}l()}var A=n(`<!> <div class="flex flex-1 flex-col gap-1 text-sm"><!> <!></div>`,1),j=n(`<!> <div class="flex flex-col gap-1 text-sm"><span class="font-medium">Ada Lovelace</span> <span class="text-m3-on-surface-variant">ada@example.com</span></div>`,1),M=n(`<div class="flex flex-col items-center gap-4"><div aria-label="Profile" role="region" class="flex w-72 items-center gap-3"><!></div> <!></div>`);function N(e){let n=f(!0);function a(){h(n,!0),setTimeout(()=>h(n,!1),2e3)}a();var c=M(),l=t(c),g=t(l),y=e=>{var n=A(),i=d(n);k(i,{shape:`full`,class:`size-10 shrink-0`});var a=_(i,2),s=t(a);k(s,{class:`w-2/3`}),k(_(s,2),{class:`w-full`}),r(a),o(e,n)},b=e=>{var t=j(),n=d(t);C(n,{class:`shrink-0`,children:(e,t)=>{i();var n=s(`AL`);o(e,n)},$$slots:{default:!0}}),i(2),o(e,t)};m(g,e=>{p(n)?e(y):e(b,-1)}),r(l);var x=_(l,2);T(x,{variant:`text`,onclick:a,get disabled(){return p(n)},children:(e,t)=>{i();var n=s(`Reload`);o(e,n)},$$slots:{default:!0}}),r(c),u(()=>v(l,`aria-busy`,p(n))),o(e,c)}var P=n(`<div class="flex items-center gap-2"><!> <!></div>`);function F(e){var n=P(),a=t(n);k(a,{class:`w-fit`,children:(e,t)=>{T(e,{children:(e,t)=>{i();var n=s(`Save changes`);o(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}}),k(_(a,2),{class:`w-fit text-2xl`,children:(e,t)=>{i();var n=s(`Ada Lovelace`);o(e,n)},$$slots:{default:!0}}),r(n),o(e,n)}var I=`<script lang="ts">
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