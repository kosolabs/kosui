import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,J as i,P as a,V as o,W as s,Z as c,at as l,bt as u,ct as d,dt as f,j as p,n as m,nt as h,ot as g,p as _,pt as v,r as y,st as b,t as x,ut as S,vt as C,xt as w,yt as T}from"./CLlS_O9K.js";import{a as E,n as D,s as O,y as k}from"./C5FeLgoE.js";import{t as A}from"./VfJPWCOt.js";import{t as j}from"./Cehsd-hX.js";import{t as M}from"./DuUKn2U7.js";var N=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`open`,`side`,`shape`,`class`,`children`]);function P(e,n){T(n,!0);let r=x(n,`el`,15),i=x(n,`open`,15),a=x(n,`side`,3,`start`),s=x(n,`shape`,3,`lg`),l=m(n,N);function u(e){let t=getComputedStyle(e).direction===`rtl`,n=a()===`start`!==t;return E(e,{x:n?`-100%`:`100%`,opacity:1,duration:O.current?0:200})}{let d=v(()=>k(`my-0 h-full max-h-none w-80 max-w-[calc(100%-3.5rem)] overflow-y-auto bg-m3-surface-container-low p-3`,a()===`start`?`ms-0 me-auto rounded-s-none`:`ms-auto me-0 rounded-e-none`,n.class));A(e,y({get shape(){return s()},transition:u,get class(){return c(d)}},()=>l,{get el(){return r()},set el(e){r(e)},get open(){return i()},set open(e){i(e)},children:(e,r)=>{var i=o(),a=g(i);p(a,()=>n.children),t(e,i)},$$slots:{default:!0}}))}C()}var F=r(`<form class="flex h-full flex-col gap-4"><h2 class="text-xl">Filters</h2> <label class="flex items-center justify-between gap-3 text-sm">Unread only <!></label> <label class="flex items-center justify-between gap-3 text-sm">Has attachments <!></label> <div class="mt-auto flex justify-end gap-2"><!> <!></div></form>`),I=r(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1);function L(e,r){let o=s();T(r,!0);let p=f(!1),m=f(!1),v=f(!0),y=f(``);function x(e){e.preventDefault(),S(y,[c(m)&&`unread`,c(v)&&`with attachments`].filter(Boolean).join(`, `),!0),S(p,!1)}var E=I(),O=g(E),k=l(O);D(k,{get icon(){return M},"aria-haspopup":`dialog`,get"aria-expanded"(){return c(p)},onclick:()=>S(p,!0),children:(e,r)=>{u();var i=n(`Filters`);t(e,i)},$$slots:{default:!0}});var A=d(k,2),N=b(A,!0);w(O),P(d(O,2),{side:`end`,get"aria-labelledby"(){return`${o}-title`},class:`p-6`,get open(){return c(p)},set open(e){S(p,e,!0)},children:(e,r)=>{var a=F(),s=l(a),f=d(s,2),g=d(l(f));j(g,{get checked(){return c(m)},set checked(e){S(m,e,!0)}}),w(f);var y=d(f,2),b=d(l(y));j(b,{get checked(){return c(v)},set checked(e){S(v,e,!0)}}),w(y);var C=d(y,2),T=l(C);D(T,{variant:`plain`,onclick:()=>S(p,!1),children:(e,r)=>{u();var i=n(`Cancel`);t(e,i)},$$slots:{default:!0}});var E=d(T,2);D(E,{variant:`filled`,type:`submit`,children:(e,r)=>{u();var i=n(`Apply`);t(e,i)},$$slots:{default:!0}}),w(C),w(a),h(()=>_(s,`id`,`${o}-title`)),i(`submit`,a,x),t(e,a)},$$slots:{default:!0}}),h(()=>a(N,c(y)?`Showing ${c(y)}`:`Showing everything`)),t(e,E),C()}var R=`<script lang="ts">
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
`,z=e({docs:()=>B}),B={intro:`Drawers slide in from the edge of the screen, above the page, to hold navigation or a panel like filters. On wide screens, show the same navigation in a sidebar instead, as this site does.`,examples:[{title:`A panel of filters`,description:'Use `side="end"` for panels that act on the page, like filters or details, and name the drawer with `aria-labelledby` pointing at its heading. Set `open` to false to close it after an action.',source:R,component:L}],accessibility:["Drawer is a [Modal](/modal): a native `<dialog>` that makes the rest of the page inert and keeps focus inside. Name it with `aria-label` or `aria-labelledby`.",'Escape, a click on the backdrop and Android\'s back gesture close it, and focus returns to the button that opened it. Give that button `aria-haspopup="dialog"` and `aria-expanded`.',"`start` is the left edge in left-to-right languages and the right edge in right-to-left ones.",`Drawers don't slide when reduced motion is requested.`],api:[{rows:[{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the drawer is showing. Escape and backdrop clicks set it to false.`},{name:`side`,type:`"start" | "end"`,default:`"start"`,description:`The edge the drawer slides in from.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"lg"`,description:`The radius of the corners on the open edge.`},{name:`onCancel`,type:`() => void`,description:`Called when someone dismisses the drawer with Escape, the backdrop or the back gesture.`},{name:`el`,type:`HTMLDialogElement`,description:"Bindable. The `<dialog>`."},{name:`class`,type:`ClassValue`,description:`Classes for the drawer, such as its width or padding. It's 20rem wide by default and leaves a strip of the page showing on phones.`},{name:`children`,type:`Snippet`,description:`The drawer's content.`}],note:"Every other attribute, event handler and attachment passes through to the `<dialog>`."}]};export{z as n,P as r,B as t};