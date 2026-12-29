import{n as e}from"./BLXQ4ufn.js";import{$ as t,Et as n,H as r,L as i,O as a,Q as o,R as s,Tt as c,bt as l,f as u,gt as d,j as f,mt as p,n as m,pt as h,r as g,rt as _,t as v,tt as y,ut as b,yt as x,z as S}from"./ItJrAwJh.js";import{t as C}from"./V05zcF5f.js";import{C as w,n as T}from"./axD4XGDC.js";import{t as E}from"./qMaP7gN1.js";var D=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`class`,`variant`,`shape`]),O=S(`<div class="invisible"><!></div>`);function k(e,r){l(r,!0);let c=v(r,`shape`,3,`xs`),u=m(r,D);{let l=d(()=>w(`min-h-lh motion-safe:animate-pulse`,!r.variant&&`bg-m3-surface-container`,r.class));E(e,g({get class(){return _(l)},get variant(){return r.variant},get shape(){return c()}},()=>u,{children:(e,c)=>{var l=s(),u=t(l),d=e=>{var t=O(),a=o(t);f(a,()=>r.children),n(t),i(e,t)};a(u,e=>{r.children&&e(d)}),i(e,l)},$$slots:{default:!0}}))}x()}var A=S(`<!> <div class="flex flex-1 flex-col gap-1 text-sm"><!> <!></div>`,1),j=S(`<!> <div class="flex flex-col gap-1 text-sm"><span class="font-medium">Ada Lovelace</span> <span class="text-m3-on-surface-variant">ada@example.com</span></div>`,1),M=S(`<div class="flex flex-col items-center gap-4"><div aria-label="Profile" role="region" class="flex w-72 items-center gap-3"><!></div> <!></div>`),N=S(`<div class="flex items-center gap-2"><!> <!></div>`),P=e({docs:()=>F}),F={intro:`Skeletons stand in for content while it loads, in roughly its shape, so the page doesn't jump when the content arrives.`,examples:[{title:`Loading a profile`,description:"Mark the loading region with `aria-busy`, and swap the skeletons for the content when it arrives.",source:`<script lang="ts">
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
`,component:function(e){let s=p(!0);function l(){h(s,!0),setTimeout(()=>h(s,!1),2e3)}l();var d=M(),f=o(d),m=o(f),g=e=>{var r=A(),a=t(r);k(a,{shape:`full`,class:`size-10 shrink-0`});var s=y(a,2),c=o(s);k(c,{class:`w-2/3`}),k(y(c,2),{class:`w-full`}),n(s),i(e,r)},v=e=>{var n=j(),a=t(n);C(a,{class:`shrink-0`,children:(e,t)=>{c();var n=r(`AL`);i(e,n)},$$slots:{default:!0}}),c(2),i(e,n)};a(m,e=>{_(s)?e(g):e(v,-1)}),n(f);var x=y(f,2);T(x,{variant:`text`,onclick:l,get disabled(){return _(s)},children:(e,t)=>{c();var n=r(`Reload`);i(e,n)},$$slots:{default:!0}}),n(d),b(()=>u(f,`aria-busy`,_(s))),i(e,d)}},{title:`Sized by content`,description:`Children set a skeleton's size without being shown or read, so a skeleton can match a button or a heading exactly.`,source:`<script lang="ts">
  import { Button, Skeleton } from "#lib/index.js";
<\/script>

<div class="flex items-center gap-2">
  <Skeleton class="w-fit">
    <Button>Save changes</Button>
  </Skeleton>
  <Skeleton class="w-fit text-2xl">Ada Lovelace</Skeleton>
</div>
`,component:function(e){var t=N(),a=o(t);k(a,{class:`w-fit`,children:(e,t)=>{T(e,{children:(e,t)=>{c();var n=r(`Save changes`);i(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}}),k(y(a,2),{class:`w-fit text-2xl`,children:(e,t)=>{c();var n=r(`Ada Lovelace`);i(e,n)},$$slots:{default:!0}}),n(t),i(e,t)}}],accessibility:[`Skeletons are hidden from screen readers. Children only set the size; they're invisible and aren't read.`,'Set `aria-busy="true"` on the region that\'s loading, and `false` once the content is in, so screen readers wait for the real content.',`The pulse stops for people who ask for reduced motion in their system settings.`],api:[{rows:[{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,description:`A container style in place of the default surface background.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:`The theme color a variant uses.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The skeleton's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the skeleton, like its width and height. Without a height, it's one line of text tall.`},{name:`children`,type:`Snippet`,description:`Content that sets the skeleton's size. It's invisible and isn't read.`}],note:"Every other attribute, event handler and attachment passes through to the skeleton's `<div>`."}]};export{P as n,k as r,F as t};