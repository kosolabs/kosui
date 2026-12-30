import{n as e}from"./BLXQ4ufn.js";import{$ as x,Dt as _,Et as y,G as i,H as a,L,P,Q as c,R,V as u,_t as d,bt as m,et as p,f,j,mt as g,n,pt as v,r,rt as b,t,tt as S,ut as E,xt as w,z as T}from"./BfAz6tnD.js";import{C,l,n as O,s}from"./gkDgEVcP.js";import{t as A}from"./CgTDKVlW.js";import{t as h}from"./DFw_utBG.js";import{t as M}from"./DKybwwe1.js";var N=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`open`,`side`,`shape`,`class`,`children`]);function k(e,_){w(_,!0);let y=t(_,`el`,15),i=t(_,`open`,15),a=t(_,`side`,3,`start`),P=t(_,`shape`,3,`lg`),c=n(_,N);{let u=d(()=>C(`my-0 h-full max-h-none w-80 max-w-[calc(100%-3.5rem)] overflow-y-auto bg-m3-surface-container-low p-3 shadow-elevation-1`,a()===`start`?`ms-0 me-auto rounded-s-none`:`ms-auto me-0 rounded-e-none`,_.class));A(e,r({get shape(){return P()},transition:function(e){let x=getComputedStyle(e).direction===`rtl`,_=a()===`start`!==x;return s(e,{x:_?`-100%`:`100%`,opacity:1,duration:l.current?0:200})},get class(){return b(u)}},()=>c,{get el(){return y()},set el(e){y(e)},get open(){return i()},set open(e){i(e)},children:(e,y)=>{var i=R(),a=x(i);j(a,()=>_.children),L(e,i)},$$slots:{default:!0}}))}m()}var F=T(`<form class="flex h-full flex-col gap-4"><h2 class="text-xl">Filters</h2> <label class="flex items-center justify-between gap-3 text-sm">Unread only <!></label> <label class="flex items-center justify-between gap-3 text-sm">Has attachments <!></label> <div class="mt-auto flex justify-end gap-2"><!> <!></div></form>`),I=T(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1),o=e({docs:()=>D}),D={intro:`Drawers slide in from the edge of the screen, above the page, to hold navigation or a panel like filters. On wide screens, show the same navigation in a sidebar instead, as this site does.`,examples:[{title:`A panel of filters`,description:'Use `side="end"` for panels that act on the page, like filters or details, and name the drawer with `aria-labelledby` pointing at its heading. Set `open` to false to close it after an action.',source:`<script lang="ts">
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
`,component:function(e,R){let d=u();w(R,!0);let j=g(!1),n=g(!1),r=g(!0),t=g(``);function T(e){e.preventDefault(),v(t,[b(n)&&`unread`,b(r)&&`with attachments`].filter(Boolean).join(`, `),!0),v(j,!1)}var C=I(),l=x(C),s=c(l);O(s,{get icon(){return M},"aria-haspopup":`dialog`,get"aria-expanded"(){return b(j)},onclick:()=>v(j,!0),children:(e,x)=>{y();var _=a(`Filters`);L(e,_)},$$slots:{default:!0}});var A=S(s,2),N=p(A,!0);_(l),k(S(l,2),{side:`end`,get"aria-labelledby"(){return`${d}-title`},class:`p-6`,get open(){return b(j)},set open(e){v(j,e,!0)},children:(e,x)=>{var P=F(),R=c(P),u=S(R,2),m=S(c(u));h(m,{get checked(){return b(n)},set checked(e){v(n,e,!0)}}),_(u);var p=S(u,2),g=S(c(p));h(g,{get checked(){return b(r)},set checked(e){v(r,e,!0)}}),_(p);var t=S(p,2),w=c(t);O(w,{variant:`plain`,onclick:()=>v(j,!1),children:(e,x)=>{y();var _=a(`Cancel`);L(e,_)},$$slots:{default:!0}});var C=S(w,2);O(C,{variant:`filled`,type:`submit`,children:(e,x)=>{y();var _=a(`Apply`);L(e,_)},$$slots:{default:!0}}),_(t),_(P),E(()=>f(R,`id`,`${d}-title`)),i(`submit`,P,T),L(e,P)},$$slots:{default:!0}}),E(()=>P(N,b(t)?`Showing ${b(t)}`:`Showing everything`)),L(e,C),m()}}],accessibility:["Drawer is a [Modal](/modal): a native `<dialog>` that makes the rest of the page inert and keeps focus inside. Name it with `aria-label` or `aria-labelledby`.",'Escape, a click on the backdrop and Android\'s back gesture close it, and focus returns to the button that opened it. Give that button `aria-haspopup="dialog"` and `aria-expanded`.',"`start` is the left edge in left-to-right languages and the right edge in right-to-left ones.",`Drawers don't slide when reduced motion is requested.`],api:[{rows:[{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the drawer is showing. Escape and backdrop clicks set it to false.`},{name:`side`,type:`"start" | "end"`,default:`"start"`,description:`The edge the drawer slides in from.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"lg"`,description:`The radius of the corners on the open edge.`},{name:`onCancel`,type:`() => void`,description:`Called when someone dismisses the drawer with Escape, the backdrop or the back gesture.`},{name:`el`,type:`HTMLDialogElement`,description:"Bindable. The `<dialog>`."},{name:`class`,type:`ClassValue`,description:`Classes for the drawer, such as its width or padding. It's 20rem wide by default and leaves a strip of the page showing on phones.`},{name:`children`,type:`Snippet`,description:`The drawer's content.`}],note:"Every other attribute, event handler and attachment passes through to the `<dialog>`."}]};export{o as n,k as r,D as t};