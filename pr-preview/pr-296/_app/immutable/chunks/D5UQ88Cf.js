import{n as e}from"./XKyaHtl9.js";import{F as t,G as n,H as r,K as i,M as a,Q as o,St as s,U as c,V as l,Y as u,bt as d,ct as f,dt as p,ft as m,lt as h,mt as g,n as _,ot as v,p as y,r as b,rt as x,st as S,t as C,xt as w,yt as T}from"./DE1w6tlj.js";import{a as E,b as D,n as O,s as k}from"./CRQpPrUW.js";import{t as A}from"./BLHtT7ff.js";import{t as j}from"./yW3KgXBI.js";import{t as M}from"./t6xejeOp.js";var N=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`open`,`side`,`shape`,`class`,`children`]);function P(e,t){d(t,!0);let n=C(t,`el`,15),i=C(t,`open`,15),s=C(t,`side`,3,`start`),c=C(t,`shape`,3,`lg`),u=_(t,N);function f(e){let t=getComputedStyle(e).direction===`rtl`,n=s()===`start`!==t;return E(e,{x:n?`-100%`:`100%`,opacity:1,duration:k.current?0:200})}{let d=g(()=>D(`my-0 h-full max-h-none w-80 max-w-[calc(100%-3.5rem)] overflow-y-auto bg-m3-surface-container-low p-3`,s()===`start`?`ms-0 me-auto rounded-s-none`:`ms-auto me-0 rounded-e-none`,t.class));A(e,b({get shape(){return c()},transition:f,get class(){return o(d)}},()=>u,{get el(){return n()},set el(e){n(e)},get open(){return i()},set open(e){i(e)},children:(e,n)=>{var i=r(),o=S(i);a(o,()=>t.children),l(e,i)},$$slots:{default:!0}}))}T()}var F=c(`<form class="flex h-full flex-col gap-4"><h2 class="text-xl">Filters</h2> <label class="flex items-center justify-between gap-3 text-sm">Unread only <!></label> <label class="flex items-center justify-between gap-3 text-sm">Has attachments <!></label> <div class="mt-auto flex justify-end gap-2"><!> <!></div></form>`),I=c(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1);function L(e,r){let a=n();d(r,!0);let c=m(!1),g=m(!1),_=m(!0),b=m(``);function C(e){e.preventDefault(),p(b,[o(g)&&`unread`,o(_)&&`with attachments`].filter(Boolean).join(`, `),!0),p(c,!1)}var E=I(),D=S(E),k=v(D);O(k,{get icon(){return M},"aria-haspopup":`dialog`,get"aria-expanded"(){return o(c)},onclick:()=>p(c,!0),children:(e,t)=>{w();var n=i(`Filters`);l(e,n)},$$slots:{default:!0}});var A=h(k,2),N=f(A,!0);s(D),P(h(D,2),{side:`end`,get"aria-labelledby"(){return`${a}-title`},class:`p-6`,get open(){return o(c)},set open(e){p(c,e,!0)},children:(e,t)=>{var n=F(),r=v(n),d=h(r,2),f=h(v(d));j(f,{get checked(){return o(g)},set checked(e){p(g,e,!0)}}),s(d);var m=h(d,2),b=h(v(m));j(b,{get checked(){return o(_)},set checked(e){p(_,e,!0)}}),s(m);var S=h(m,2),T=v(S);O(T,{variant:`plain`,onclick:()=>p(c,!1),children:(e,t)=>{w();var n=i(`Cancel`);l(e,n)},$$slots:{default:!0}});var E=h(T,2);O(E,{variant:`filled`,type:`submit`,children:(e,t)=>{w();var n=i(`Apply`);l(e,n)},$$slots:{default:!0}}),s(S),s(n),x(()=>y(r,`id`,`${a}-title`)),u(`submit`,n,C),l(e,n)},$$slots:{default:!0}}),x(()=>t(N,o(b)?`Showing ${o(b)}`:`Showing everything`)),l(e,E),T()}var R=`<script lang="ts">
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