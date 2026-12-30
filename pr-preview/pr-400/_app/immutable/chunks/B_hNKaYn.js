import{n as e}from"./BLXQ4ufn.js";import{A,D,Et as b,I as i,L as a,Q as o,R as s,Tt as c,V as l,Z as u,bt as d,et as p,f,ft as m,gt as h,lt as g,n,nt as v,pt as y,r,t,yt as S}from"./5qOUCoW0.js";import{t as w}from"./B0BNdDJY.js";import{C,n as T}from"./CDzUtwvK.js";import{t as E}from"./C1jl0dw7.js";var _=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`class`,`variant`,`shape`]),O=s(`<div class="invisible"><!></div>`);function k(e,s){d(s,!0);let c=t(s,`shape`,3,`xs`),l=n(s,_);{let d=h(()=>C(`min-h-lh motion-safe:animate-pulse`,!s.variant&&`bg-m3-surface-container`,s.class));E(e,r({get class(){return v(d)},get variant(){return s.variant},get shape(){return c()}},()=>l,{children:(e,c)=>{var l=a(),d=o(l),p=e=>{var D=O(),a=u(D);A(a,()=>s.children),b(D),i(e,D)};D(d,e=>{s.children&&e(p)}),i(e,l)},$$slots:{default:!0}}))}S()}var x=s(`<!> <div class="flex flex-1 flex-col gap-1 text-sm"><!> <!></div>`,1),j=s(`<!> <div class="flex flex-col gap-1 text-sm"><span class="font-medium">Ada Lovelace</span> <span class="text-m3-on-surface-variant">ada@example.com</span></div>`,1),M=s(`<div class="flex flex-col items-center gap-4"><div aria-label="Profile" role="region" class="flex w-72 items-center gap-3"><!></div> <!></div>`),N=s(`<div class="flex items-center gap-2"><!> <!></div>`),P=e({docs:()=>F}),F={intro:`Skeletons stand in for content while it loads, in roughly its shape, so the page doesn't jump when the content arrives.`,examples:[{title:`Loading a profile`,description:"Mark the loading region with `aria-busy`, and swap the skeletons for the content when it arrives.",source:`<script lang="ts">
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
`,component:function(e){let A=y(!0);function a(){m(A,!0),setTimeout(()=>m(A,!1),2e3)}a();var s=M(),d=u(s),h=u(d),n=e=>{var A=x(),D=o(A);k(D,{shape:`full`,class:`size-10 shrink-0`});var a=p(D,2),s=u(a);k(s,{class:`w-2/3`}),k(p(s,2),{class:`w-full`}),b(a),i(e,A)},r=e=>{var A=j(),D=o(A);w(D,{class:`shrink-0`,children:(e,A)=>{c();var D=l(`AL`);i(e,D)},$$slots:{default:!0}}),c(2),i(e,A)};D(h,e=>{v(A)?e(n):e(r,-1)}),b(d);var t=p(d,2);T(t,{variant:`text`,onclick:a,get disabled(){return v(A)},children:(e,A)=>{c();var D=l(`Reload`);i(e,D)},$$slots:{default:!0}}),b(s),g(()=>f(d,`aria-busy`,v(A))),i(e,s)}},{title:`Sized by content`,description:`Children set a skeleton's size without being shown or read, so a skeleton can match a button or a heading exactly.`,source:`<script lang="ts">
  import { Button, Skeleton } from "#lib/index.js";
<\/script>

<div class="flex items-center gap-2">
  <Skeleton class="w-fit">
    <Button>Save changes</Button>
  </Skeleton>
  <Skeleton class="w-fit text-2xl">Ada Lovelace</Skeleton>
</div>
`,component:function(e){var A=N(),D=u(A);k(D,{class:`w-fit`,children:(e,A)=>{T(e,{children:(e,A)=>{c();var D=l(`Save changes`);i(e,D)},$$slots:{default:!0}})},$$slots:{default:!0}}),k(p(D,2),{class:`w-fit text-2xl`,children:(e,A)=>{c();var D=l(`Ada Lovelace`);i(e,D)},$$slots:{default:!0}}),b(A),i(e,A)}}],accessibility:[`Skeletons are hidden from screen readers. Children only set the size; they're invisible and aren't read.`,'Set `aria-busy="true"` on the region that\'s loading, and `false` once the content is in, so screen readers wait for the real content.',`The pulse stops for people who ask for reduced motion in their system settings.`],api:[{rows:[{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,description:`A container style in place of the default surface background.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:`The theme color a variant uses.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The skeleton's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the skeleton, like its width and height. Without a height, it's one line of text tall.`},{name:`children`,type:`Snippet`,description:`Content that sets the skeleton's size. It's invisible and isn't read.`}],note:"Every other attribute, event handler and attachment passes through to the skeleton's `<div>`."}]};export{P as n,k as r,F as t};