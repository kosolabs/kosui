import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as r,F as i,H as a,K as o,M as s,R as c,Tt as l,U as u,bt as d,dt as f,et as p,gt as m,it as h,mt as g,n as _,nt as v,p as y,pt as b,r as x,t as S,tt as C,yt as w,z as T}from"./nvnO7XxV.js";import{S as E,c as D,n as O,o as k}from"./a1xfvnRv.js";import{t as A}from"./CTrcUcKM.js";import{t as j}from"./QF_dREk9.js";import{t as M}from"./CentL1Mc.js";var N=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`open`,`side`,`shape`,`class`,`children`]);function P(e,t){d(t,!0);let n=S(t,`el`,15),r=S(t,`open`,15),i=S(t,`side`,3,`start`),a=S(t,`shape`,3,`lg`),o=_(t,N);function l(e){let t=getComputedStyle(e).direction===`rtl`,n=i()===`start`!==t;return k(e,{x:n?`-100%`:`100%`,opacity:1,duration:D.current?0:200})}{let u=m(()=>E(`my-0 h-full max-h-none w-80 max-w-[calc(100%-3.5rem)] overflow-y-auto bg-m3-surface-container-low p-3 shadow-elevation-1`,i()===`start`?`ms-0 me-auto rounded-s-none`:`ms-auto me-0 rounded-e-none`,t.class));A(e,x({get shape(){return a()},transition:l,get class(){return h(u)}},()=>o,{get el(){return n()},set el(e){n(e)},get open(){return r()},set open(e){r(e)},children:(e,n)=>{var r=T(),i=p(r);s(i,()=>t.children),c(e,r)},$$slots:{default:!0}}))}w()}var F=n(`<form class="flex h-full flex-col gap-4"><h2 class="text-xl">Filters</h2> <label class="flex items-center justify-between gap-3 text-sm">Unread only <!></label> <label class="flex items-center justify-between gap-3 text-sm">Has attachments <!></label> <div class="mt-auto flex justify-end gap-2"><!> <!></div></form>`),I=n(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1);function L(e,n){let s=a();d(n,!0);let m=g(!1),_=g(!1),x=g(!0),S=g(``);function T(e){e.preventDefault(),b(S,[h(_)&&`unread`,h(x)&&`with attachments`].filter(Boolean).join(`, `),!0),b(m,!1)}var E=I(),D=p(E),k=t(D);O(k,{get icon(){return M},"aria-haspopup":`dialog`,get"aria-expanded"(){return h(m)},onclick:()=>b(m,!0),children:(e,t)=>{l();var n=u(`Filters`);c(e,n)},$$slots:{default:!0}});var A=v(k,2),N=C(A,!0);r(D),P(v(D,2),{side:`end`,get"aria-labelledby"(){return`${s}-title`},class:`p-6`,get open(){return h(m)},set open(e){b(m,e,!0)},children:(e,n)=>{var i=F(),a=t(i),d=v(a,2),p=v(t(d));j(p,{get checked(){return h(_)},set checked(e){b(_,e,!0)}}),r(d);var g=v(d,2),S=v(t(g));j(S,{get checked(){return h(x)},set checked(e){b(x,e,!0)}}),r(g);var C=v(g,2),w=t(C);O(w,{variant:`plain`,onclick:()=>b(m,!1),children:(e,t)=>{l();var n=u(`Cancel`);c(e,n)},$$slots:{default:!0}});var E=v(w,2);O(E,{variant:`filled`,type:`submit`,children:(e,t)=>{l();var n=u(`Apply`);c(e,n)},$$slots:{default:!0}}),r(C),r(i),f(()=>y(a,`id`,`${s}-title`)),o(`submit`,i,T),c(e,i)},$$slots:{default:!0}}),f(()=>i(N,h(S)?`Showing ${h(S)}`:`Showing everything`)),c(e,E),w()}var R=`<script lang="ts">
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