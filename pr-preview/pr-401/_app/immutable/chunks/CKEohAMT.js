import{n as e}from"./BLXQ4ufn.js";import{$ as w,A,B as E,Et as i,I,L,N,Q as c,R,Tt as u,V as d,W as g,Z as p,bt as m,et as h,f,ft as _,gt as v,lt as y,n,nt as x,pt as S,r,t,yt as T}from"./5qOUCoW0.js";import{C,l,n as O,s}from"./CDzUtwvK.js";import{t as b}from"./D0c4Xe6-.js";import{t as j}from"./BPYvTnca.js";import{t as M}from"./BjzDV330.js";var k=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`open`,`side`,`shape`,`class`,`children`]);function P(e,w){m(w,!0);let E=t(w,`el`,15),i=t(w,`open`,15),N=t(w,`side`,3,`start`),R=t(w,`shape`,3,`lg`),u=n(w,k);{let d=v(()=>C(`my-0 h-full max-h-none w-80 max-w-[calc(100%-3.5rem)] overflow-y-auto bg-m3-surface-container-low p-3 shadow-elevation-1`,N()===`start`?`ms-0 me-auto rounded-s-none`:`ms-auto me-0 rounded-e-none`,w.class));b(e,r({get shape(){return R()},transition:function(e){let w=getComputedStyle(e).direction===`rtl`,A=N()===`start`!==w;return s(e,{x:A?`-100%`:`100%`,opacity:1,duration:l.current?0:200})},get class(){return x(d)}},()=>u,{get el(){return E()},set el(e){E(e)},get open(){return i()},set open(e){i(e)},children:(e,E)=>{var i=L(),N=c(i);A(N,()=>w.children),I(e,i)},$$slots:{default:!0}}))}T()}var F=R(`<form class="flex h-full flex-col gap-4"><h2 class="text-xl">Filters</h2> <label class="flex items-center justify-between gap-3 text-sm">Unread only <!></label> <label class="flex items-center justify-between gap-3 text-sm">Has attachments <!></label> <div class="mt-auto flex justify-end gap-2"><!> <!></div></form>`),a=R(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1),o=e({docs:()=>D}),D={intro:`Drawers slide in from the edge of the screen, above the page, to hold navigation or a panel like filters. On wide screens, show the same navigation in a sidebar instead, as this site does.`,examples:[{title:`A panel of filters`,description:'Use `side="end"` for panels that act on the page, like filters or details, and name the drawer with `aria-labelledby` pointing at its heading. Set `open` to false to close it after an action.',source:`<script lang="ts">
  import { Button, Drawer, Switch } from "#lib/index.js";
  import { SlidersHorizontal } from "@lucide/svelte";

  const id = $props.id();
  let open = $state(false);
  let unread = $state(false);
  let attachments = $state(true);
  let applied = $state("");

  function apply(event: SubmitEvent) {
    event.preventDefault();
    applied = [unread && "unread", attachments && "with attachments"]
      .filter(Boolean)
      .join(", ");
    open = false;
  }
<\/script>

<div class="flex flex-col items-center gap-3">
  <Button
    icon={SlidersHorizontal}
    aria-haspopup="dialog"
    aria-expanded={open}
    onclick={() => (open = true)}
  >
    Filters
  </Button>
  <p class="text-sm" aria-live="polite">
    {applied ? \`Showing \${applied}\` : "Showing everything"}
  </p>
</div>

<Drawer bind:open side="end" aria-labelledby="{id}-title" class="p-6">
  <form class="flex h-full flex-col gap-4" onsubmit={apply}>
    <h2 id="{id}-title" class="text-xl">Filters</h2>
    <label class="flex items-center justify-between gap-3 text-sm">
      Unread only
      <Switch bind:checked={unread} />
    </label>
    <label class="flex items-center justify-between gap-3 text-sm">
      Has attachments
      <Switch bind:checked={attachments} />
    </label>
    <div class="mt-auto flex justify-end gap-2">
      <Button variant="plain" onclick={() => (open = false)}>Cancel</Button>
      <Button variant="filled" type="submit">Apply</Button>
    </div>
  </form>
</Drawer>
`,component:function(e,A){let L=E();m(A,!0);let R=S(!1),v=S(!1),n=S(!0),r=S(``);function t(e){e.preventDefault(),_(r,[x(v)&&`unread`,x(n)&&`with attachments`].filter(Boolean).join(`, `),!0),_(R,!1)}var C=a(),l=c(C),s=p(l);O(s,{get icon(){return M},"aria-haspopup":`dialog`,get"aria-expanded"(){return x(R)},onclick:()=>_(R,!0),children:(e,w)=>{u();var A=d(`Filters`);I(e,A)},$$slots:{default:!0}});var b=h(s,2),k=w(b,!0);i(l),P(h(l,2),{side:`end`,get"aria-labelledby"(){return`${L}-title`},class:`p-6`,get open(){return x(R)},set open(e){_(R,e,!0)},children:(e,w)=>{var A=F(),E=p(A),N=h(E,2),c=h(p(N));j(c,{get checked(){return x(v)},set checked(e){_(v,e,!0)}}),i(N);var m=h(N,2),S=h(p(m));j(S,{get checked(){return x(n)},set checked(e){_(n,e,!0)}}),i(m);var r=h(m,2),T=p(r);O(T,{variant:`plain`,onclick:()=>_(R,!1),children:(e,w)=>{u();var A=d(`Cancel`);I(e,A)},$$slots:{default:!0}});var C=h(T,2);O(C,{variant:`filled`,type:`submit`,children:(e,w)=>{u();var A=d(`Apply`);I(e,A)},$$slots:{default:!0}}),i(r),i(A),y(()=>f(E,`id`,`${L}-title`)),g(`submit`,A,t),I(e,A)},$$slots:{default:!0}}),y(()=>N(k,x(r)?`Showing ${x(r)}`:`Showing everything`)),I(e,C),T()}}],accessibility:["Drawer is a [Modal](/modal): a native `<dialog>` that makes the rest of the page inert and keeps focus inside. Name it with `aria-label` or `aria-labelledby`.",'Escape, a click on the backdrop and Android\'s back gesture close it, and focus returns to the button that opened it. Give that button `aria-haspopup="dialog"` and `aria-expanded`.',"`start` is the left edge in left-to-right languages and the right edge in right-to-left ones.",`Drawers don't slide when reduced motion is requested.`],api:[{rows:[{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the drawer is showing. Escape and backdrop clicks set it to false.`},{name:`side`,type:`"start" | "end"`,default:`"start"`,description:`The edge the drawer slides in from.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"lg"`,description:`The radius of the corners on the open edge.`},{name:`onCancel`,type:`() => void`,description:`Called when someone dismisses the drawer with Escape, the backdrop or the back gesture.`},{name:`el`,type:`HTMLDialogElement`,description:"Bindable. The `<dialog>`."},{name:`class`,type:`ClassValue`,description:`Classes for the drawer, such as its width or padding. It's 20rem wide by default and leaves a strip of the page showing on phones.`},{name:`children`,type:`Snippet`,description:`The drawer's content.`}],note:"Every other attribute, event handler and attachment passes through to the `<dialog>`."}]};export{o as n,P as r,D as t};