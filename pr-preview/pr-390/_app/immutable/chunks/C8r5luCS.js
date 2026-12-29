import{n as e}from"./BLXQ4ufn.js";import{$ as v,Dt as m,Et as g,H as i,L as a,O,Q as s,R as c,_t as l,bt as u,j,mt as f,n,p,pt as h,r,rt as _,t,tt as y,ut as b,xt as x,z as S}from"./Cbzvd-rd.js";import{t as w}from"./DeeQip5b.js";import{C,n as T}from"./BggvQJ47.js";import{t as E}from"./C1Q8P-Pm.js";var D=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`class`,`variant`,`shape`]),o=S(`<div class="invisible"><!></div>`);function k(e,g){x(g,!0);let i=t(g,`shape`,3,`xs`),f=n(g,D);{let u=l(()=>C(`min-h-lh motion-safe:animate-pulse`,!g.variant&&`bg-m3-surface-container`,g.class));E(e,r({get class(){return _(u)},get variant(){return g.variant},get shape(){return i()}},()=>f,{children:(e,i)=>{var l=c(),u=v(l),f=e=>{var v=o(),i=s(v);j(i,()=>g.children),m(v),a(e,v)};O(u,e=>{g.children&&e(f)}),a(e,l)},$$slots:{default:!0}}))}u()}var A=S(`<!> <div class="flex flex-1 flex-col gap-1 text-sm"><!> <!></div>`,1),d=S(`<!> <div class="flex flex-col gap-1 text-sm"><span class="font-medium">Ada Lovelace</span> <span class="text-m3-on-surface-variant">ada@example.com</span></div>`,1),M=S(`<div class="flex flex-col items-center gap-4"><div aria-label="Profile" role="region" class="flex w-72 items-center gap-3"><!></div> <!></div>`),N=S(`<div class="flex items-center gap-2"><!> <!></div>`),P=e({docs:()=>F}),F={intro:`Skeletons stand in for content while it loads, in roughly its shape, so the page doesn't jump when the content arrives.`,examples:[{title:`Loading a profile`,description:"Mark the loading region with `aria-busy`, and swap the skeletons for the content when it arrives.",source:`<script lang="ts">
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
`,component:function(e){let c=f(!0);function l(){h(c,!0),setTimeout(()=>h(c,!1),2e3)}l();var u=M(),j=s(u),n=s(j),r=e=>{var g=A(),i=v(g);k(i,{shape:`full`,class:`size-10 shrink-0`});var O=y(i,2),c=s(O);k(c,{class:`w-2/3`}),k(y(c,2),{class:`w-full`}),m(O),a(e,g)},t=e=>{var m=d(),O=v(m);w(O,{class:`shrink-0`,children:(e,v)=>{g();var m=i(`AL`);a(e,m)},$$slots:{default:!0}}),g(2),a(e,m)};O(n,e=>{_(c)?e(r):e(t,-1)}),m(j);var x=y(j,2);T(x,{variant:`text`,onclick:l,get disabled(){return _(c)},children:(e,v)=>{g();var m=i(`Reload`);a(e,m)},$$slots:{default:!0}}),m(u),b(()=>p(j,`aria-busy`,_(c))),a(e,u)}},{title:`Sized by content`,description:`Children set a skeleton's size without being shown or read, so a skeleton can match a button or a heading exactly.`,source:`<script lang="ts">
  import { Button, Skeleton } from "#lib/index.js";
<\/script>

<div class="flex items-center gap-2">
  <Skeleton class="w-fit">
    <Button>Save changes</Button>
  </Skeleton>
  <Skeleton class="w-fit text-2xl">Ada Lovelace</Skeleton>
</div>
`,component:function(e){var v=N(),O=s(v);k(O,{class:`w-fit`,children:(e,v)=>{T(e,{children:(e,v)=>{g();var m=i(`Save changes`);a(e,m)},$$slots:{default:!0}})},$$slots:{default:!0}}),k(y(O,2),{class:`w-fit text-2xl`,children:(e,v)=>{g();var m=i(`Ada Lovelace`);a(e,m)},$$slots:{default:!0}}),m(v),a(e,v)}}],accessibility:[`Skeletons are hidden from screen readers. Children only set the size; they're invisible and aren't read.`,'Set `aria-busy="true"` on the region that\'s loading, and `false` once the content is in, so screen readers wait for the real content.',`The pulse stops for people who ask for reduced motion in their system settings.`],api:[{rows:[{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,description:`A container style in place of the default surface background.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:`The theme color a variant uses.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The skeleton's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the skeleton, like its width and height. Without a height, it's one line of text tall.`},{name:`children`,type:`Snippet`,description:`Content that sets the skeleton's size. It's invisible and isn't read.`}],note:"Every other attribute, event handler and attachment passes through to the skeleton's `<div>`."}]};export{P as n,k as r,F as t};