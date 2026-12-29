import{n as e}from"./BLXQ4ufn.js";import{$ as t,Et as n,G as r,H as i,L as a,P as o,Q as s,R as c,Tt as l,V as u,bt as d,et as f,f as p,gt as m,j as h,mt as g,n as _,pt as v,r as y,rt as b,t as x,tt as S,ut as C,yt as w,z as T}from"./ItJrAwJh.js";import{C as E,l as D,n as O,s as k}from"./axD4XGDC.js";import{t as A}from"./CxUJep9q.js";import{t as j}from"./0gn3n4yh.js";import{t as M}from"./BbHrTvVJ.js";var N=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`open`,`side`,`shape`,`class`,`children`]);function P(e,n){d(n,!0);let r=x(n,`el`,15),i=x(n,`open`,15),o=x(n,`side`,3,`start`),s=x(n,`shape`,3,`lg`),l=_(n,N);{let u=m(()=>E(`my-0 h-full max-h-none w-80 max-w-[calc(100%-3.5rem)] overflow-y-auto bg-m3-surface-container-low p-3 shadow-elevation-1`,o()===`start`?`ms-0 me-auto rounded-s-none`:`ms-auto me-0 rounded-e-none`,n.class));A(e,y({get shape(){return s()},transition:function(e){let t=getComputedStyle(e).direction===`rtl`,n=o()===`start`!==t;return k(e,{x:n?`-100%`:`100%`,opacity:1,duration:D.current?0:200})},get class(){return b(u)}},()=>l,{get el(){return r()},set el(e){r(e)},get open(){return i()},set open(e){i(e)},children:(e,r)=>{var i=c(),o=t(i);h(o,()=>n.children),a(e,i)},$$slots:{default:!0}}))}w()}var F=T(`<form class="flex h-full flex-col gap-4"><h2 class="text-xl">Filters</h2> <label class="flex items-center justify-between gap-3 text-sm">Unread only <!></label> <label class="flex items-center justify-between gap-3 text-sm">Has attachments <!></label> <div class="mt-auto flex justify-end gap-2"><!> <!></div></form>`),I=T(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1),L=e({docs:()=>R}),R={intro:`Drawers slide in from the edge of the screen, above the page, to hold navigation or a panel like filters. On wide screens, show the same navigation in a sidebar instead, as this site does.`,examples:[{title:`A panel of filters`,description:'Use `side="end"` for panels that act on the page, like filters or details, and name the drawer with `aria-labelledby` pointing at its heading. Set `open` to false to close it after an action.',source:`<script lang="ts">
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
`,component:function(e,c){let m=u();d(c,!0);let h=g(!1),_=g(!1),y=g(!0),x=g(``);function T(e){e.preventDefault(),v(x,[b(_)&&`unread`,b(y)&&`with attachments`].filter(Boolean).join(`, `),!0),v(h,!1)}var E=I(),D=t(E),k=s(D);O(k,{get icon(){return M},"aria-haspopup":`dialog`,get"aria-expanded"(){return b(h)},onclick:()=>v(h,!0),children:(e,t)=>{l();var n=i(`Filters`);a(e,n)},$$slots:{default:!0}});var A=S(k,2),N=f(A,!0);n(D),P(S(D,2),{side:`end`,get"aria-labelledby"(){return`${m}-title`},class:`p-6`,get open(){return b(h)},set open(e){v(h,e,!0)},children:(e,t)=>{var o=F(),c=s(o),u=S(c,2),d=S(s(u));j(d,{get checked(){return b(_)},set checked(e){v(_,e,!0)}}),n(u);var f=S(u,2),g=S(s(f));j(g,{get checked(){return b(y)},set checked(e){v(y,e,!0)}}),n(f);var x=S(f,2),w=s(x);O(w,{variant:`plain`,onclick:()=>v(h,!1),children:(e,t)=>{l();var n=i(`Cancel`);a(e,n)},$$slots:{default:!0}});var E=S(w,2);O(E,{variant:`filled`,type:`submit`,children:(e,t)=>{l();var n=i(`Apply`);a(e,n)},$$slots:{default:!0}}),n(x),n(o),C(()=>p(c,`id`,`${m}-title`)),r(`submit`,o,T),a(e,o)},$$slots:{default:!0}}),C(()=>o(N,b(x)?`Showing ${b(x)}`:`Showing everything`)),a(e,E),w()}}],accessibility:["Drawer is a [Modal](/modal): a native `<dialog>` that makes the rest of the page inert and keeps focus inside. Name it with `aria-label` or `aria-labelledby`.",'Escape, a click on the backdrop and Android\'s back gesture close it, and focus returns to the button that opened it. Give that button `aria-haspopup="dialog"` and `aria-expanded`.',"`start` is the left edge in left-to-right languages and the right edge in right-to-left ones.",`Drawers don't slide when reduced motion is requested.`],api:[{rows:[{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the drawer is showing. Escape and backdrop clicks set it to false.`},{name:`side`,type:`"start" | "end"`,default:`"start"`,description:`The edge the drawer slides in from.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"lg"`,description:`The radius of the corners on the open edge.`},{name:`onCancel`,type:`() => void`,description:`Called when someone dismisses the drawer with Escape, the backdrop or the back gesture.`},{name:`el`,type:`HTMLDialogElement`,description:"Bindable. The `<dialog>`."},{name:`class`,type:`ClassValue`,description:`Classes for the drawer, such as its width or padding. It's 20rem wide by default and leaves a strip of the page showing on phones.`},{name:`children`,type:`Snippet`,description:`The drawer's content.`}],note:"Every other attribute, event handler and attachment passes through to the `<dialog>`."}]};export{L as n,P as r,R as t};