import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,J as i,P as a,St as o,V as s,W as c,Z as l,bt as u,ct as d,dt as f,ft as p,j as m,lt as h,mt as g,n as _,nt as v,ot as y,p as b,r as x,st as S,t as C,xt as w,yt as T}from"./D64341MQ.js";import{a as E,n as D,s as O,v as k}from"./Cu2MsOBp.js";import{t as A}from"./B9BOShdC.js";import{t as j}from"./7XdL249Z.js";import{t as M}from"./D1btgDca.js";var N=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`open`,`side`,`shape`,`class`,`children`]);function P(e,n){u(n,!0);let r=C(n,`el`,15),i=C(n,`open`,15),a=C(n,`side`,3,`start`),o=C(n,`shape`,3,`lg`),c=_(n,N);function d(e){let t=getComputedStyle(e).direction===`rtl`,n=a()===`start`!==t;return E(e,{x:n?`-100%`:`100%`,opacity:1,duration:O.current?0:200})}{let u=g(()=>k(`my-0 h-full max-h-none w-80 max-w-[calc(100%-3.5rem)] overflow-y-auto bg-m3-surface-container-low p-3`,a()===`start`?`ms-0 me-auto rounded-s-none`:`ms-auto me-0 rounded-e-none`,n.class));A(e,x({get shape(){return o()},transition:d,get class(){return l(u)}},()=>c,{get el(){return r()},set el(e){r(e)},get open(){return i()},set open(e){i(e)},children:(e,r)=>{var i=s(),a=S(i);m(a,()=>n.children),t(e,i)},$$slots:{default:!0}}))}T()}var F=r(`<form class="flex h-full flex-col gap-4"><h2 class="text-xl">Filters</h2> <label class="flex items-center justify-between gap-3 text-sm">Unread only <!></label> <label class="flex items-center justify-between gap-3 text-sm">Has attachments <!></label> <div class="mt-auto flex justify-end gap-2"><!> <!></div></form>`),I=r(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1);function L(e,r){let s=c();u(r,!0);let m=p(!1),g=p(!1),_=p(!0),x=p(``);function C(e){e.preventDefault(),f(x,[l(g)&&`unread`,l(_)&&`with attachments`].filter(Boolean).join(`, `),!0),f(m,!1)}var E=I(),O=S(E),k=y(O);D(k,{get icon(){return M},"aria-haspopup":`dialog`,get"aria-expanded"(){return l(m)},onclick:()=>f(m,!0),children:(e,r)=>{w();var i=n(`Filters`);t(e,i)},$$slots:{default:!0}});var A=h(k,2),N=d(A,!0);o(O),P(h(O,2),{side:`end`,get"aria-labelledby"(){return`${s}-title`},class:`p-6`,get open(){return l(m)},set open(e){f(m,e,!0)},children:(e,r)=>{var a=F(),c=y(a),u=h(c,2),d=h(y(u));j(d,{get checked(){return l(g)},set checked(e){f(g,e,!0)}}),o(u);var p=h(u,2),x=h(y(p));j(x,{get checked(){return l(_)},set checked(e){f(_,e,!0)}}),o(p);var S=h(p,2),T=y(S);D(T,{variant:`plain`,onclick:()=>f(m,!1),children:(e,r)=>{w();var i=n(`Cancel`);t(e,i)},$$slots:{default:!0}});var E=h(T,2);D(E,{variant:`filled`,type:`submit`,children:(e,r)=>{w();var i=n(`Apply`);t(e,i)},$$slots:{default:!0}}),o(S),o(a),v(()=>b(c,`id`,`${s}-title`)),i(`submit`,a,C),t(e,a)},$$slots:{default:!0}}),v(()=>a(N,l(x)?`Showing ${l(x)}`:`Showing everything`)),t(e,E),T()}var R=`<script lang="ts">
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