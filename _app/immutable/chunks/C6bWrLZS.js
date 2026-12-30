import{n as e}from"./BLXQ4ufn.js";import{$ as v,D,Dt as g,Et as i,H as a,L as o,Q as s,R as c,_t as l,bt as u,f,j,mt as p,n,pt as h,r,rt as _,t,tt as y,ut as b,xt as x,z as S}from"./BfAz6tnD.js";import{t as w}from"./aWSM2esu.js";import{C,n as T}from"./gkDgEVcP.js";import{t as E}from"./k0lS7IvE.js";var m=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`class`,`variant`,`shape`]),O=S(`<div class="invisible"><!></div>`);function k(e,i){x(i,!0);let a=t(i,`shape`,3,`xs`),f=n(i,m);{let u=l(()=>C(`min-h-lh motion-safe:animate-pulse`,!i.variant&&`bg-m3-surface-container`,i.class));E(e,r({get class(){return _(u)},get variant(){return i.variant},get shape(){return a()}},()=>f,{children:(e,a)=>{var l=c(),u=v(l),f=e=>{var v=O(),D=s(v);j(D,()=>i.children),g(v),o(e,v)};D(u,e=>{i.children&&e(f)}),o(e,l)},$$slots:{default:!0}}))}u()}var A=S(`<!> <div class="flex flex-1 flex-col gap-1 text-sm"><!> <!></div>`,1),d=S(`<!> <div class="flex flex-col gap-1 text-sm"><span class="font-medium">Ada Lovelace</span> <span class="text-m3-on-surface-variant">ada@example.com</span></div>`,1),M=S(`<div class="flex flex-col items-center gap-4"><div aria-label="Profile" role="region" class="flex w-72 items-center gap-3"><!></div> <!></div>`),N=S(`<div class="flex items-center gap-2"><!> <!></div>`),P=e({docs:()=>F}),F={intro:`Skeletons stand in for content while it loads, in roughly its shape, so the page doesn't jump when the content arrives.`,examples:[{title:`Loading a profile`,description:"Mark the loading region with `aria-busy`, and swap the skeletons for the content when it arrives.",source:`<script lang="ts">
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
`,component:function(e){let c=p(!0);function l(){h(c,!0),setTimeout(()=>h(c,!1),2e3)}l();var u=M(),j=s(u),n=s(j),r=e=>{var D=A(),i=v(D);k(i,{shape:`full`,class:`size-10 shrink-0`});var a=y(i,2),c=s(a);k(c,{class:`w-2/3`}),k(y(c,2),{class:`w-full`}),g(a),o(e,D)},t=e=>{var D=d(),g=v(D);w(g,{class:`shrink-0`,children:(e,v)=>{i();var D=a(`AL`);o(e,D)},$$slots:{default:!0}}),i(2),o(e,D)};D(n,e=>{_(c)?e(r):e(t,-1)}),g(j);var x=y(j,2);T(x,{variant:`text`,onclick:l,get disabled(){return _(c)},children:(e,v)=>{i();var D=a(`Reload`);o(e,D)},$$slots:{default:!0}}),g(u),b(()=>f(j,`aria-busy`,_(c))),o(e,u)}},{title:`Sized by content`,description:`Children set a skeleton's size without being shown or read, so a skeleton can match a button or a heading exactly.`,source:`<script lang="ts">
  import { Button, Skeleton } from "#lib/index.js";
<\/script>

<div class="flex items-center gap-2">
  <Skeleton class="w-fit">
    <Button>Save changes</Button>
  </Skeleton>
  <Skeleton class="w-fit text-2xl">Ada Lovelace</Skeleton>
</div>
`,component:function(e){var v=N(),D=s(v);k(D,{class:`w-fit`,children:(e,v)=>{T(e,{children:(e,v)=>{i();var D=a(`Save changes`);o(e,D)},$$slots:{default:!0}})},$$slots:{default:!0}}),k(y(D,2),{class:`w-fit text-2xl`,children:(e,v)=>{i();var D=a(`Ada Lovelace`);o(e,D)},$$slots:{default:!0}}),g(v),o(e,v)}}],accessibility:[`Skeletons are hidden from screen readers. Children only set the size; they're invisible and aren't read.`,'Set `aria-busy="true"` on the region that\'s loading, and `false` once the content is in, so screen readers wait for the real content.',`The pulse stops for people who ask for reduced motion in their system settings.`],api:[{rows:[{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,description:`A container style in place of the default surface background.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:`The theme color a variant uses.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The skeleton's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the skeleton, like its width and height. Without a height, it's one line of text tall.`},{name:`children`,type:`Snippet`,description:`Content that sets the skeleton's size. It's invisible and isn't read.`}],note:"Every other attribute, event handler and attachment passes through to the skeleton's `<div>`."}]};export{P as n,k as r,F as t};