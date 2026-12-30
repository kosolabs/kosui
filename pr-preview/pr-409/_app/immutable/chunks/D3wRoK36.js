import{n as e}from"./BLXQ4ufn.js";import{$ as S,B as y,Ct as x,H as i,K as a,Ot as o,P,R,St as D,U as u,dt as d,et as p,f,ht as m,it as h,j,kt as _,mt as v,n,nt as b,r,t,tt as E,vt as w,z as T}from"./DJf6i8BK.js";import{C,l,n as O,s}from"./_iRIJbyT.js";import{t as A}from"./BRZZBM6E.js";import{t as g}from"./C5nnCrxM.js";import{t as M}from"./BGLOmaWi.js";var N=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`open`,`side`,`shape`,`class`,`children`]);function k(e,S){x(S,!0);let y=t(S,`el`,15),i=t(S,`open`,15),a=t(S,`side`,3,`start`),o=t(S,`shape`,3,`lg`),P=n(S,N);{let x=w(()=>C(`my-0 h-full max-h-none w-80 max-w-[calc(100%-3.5rem)] overflow-y-auto bg-m3-surface-container-low p-3 shadow-elevation-1`,a()===`start`?`ms-0 me-auto rounded-s-none`:`ms-auto me-0 rounded-e-none`,S.class));A(e,r({get shape(){return o()},transition:function(e){let S=getComputedStyle(e).direction===`rtl`,y=a()===`start`!==S;return s(e,{x:y?`-100%`:`100%`,opacity:1,duration:l.current?0:200})},get class(){return h(x)}},()=>P,{get el(){return y()},set el(e){y(e)},get open(){return i()},set open(e){i(e)},children:(e,y)=>{var x=T(),i=p(x);j(i,()=>S.children),R(e,x)},$$slots:{default:!0}}))}D()}var F=y(`<form class="flex h-full flex-col gap-4"><h2 class="text-xl">Filters</h2> <label class="flex items-center justify-between gap-3 text-sm">Unread only <!></label> <label class="flex items-center justify-between gap-3 text-sm">Has attachments <!></label> <div class="mt-auto flex justify-end gap-2"><!> <!></div></form>`),I=y(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1),L=e({docs:()=>c}),c={intro:`Drawers slide in from the edge of the screen, above the page, to hold navigation or a panel like filters. On wide screens, show the same navigation in a sidebar instead, as this site does.`,examples:[{title:`A panel of filters`,description:'Use `side="end"` for panels that act on the page, like filters or details, and name the drawer with `aria-labelledby` pointing at its heading. Set `open` to false to close it after an action.',source:`<script lang="ts">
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
`,component:function(e,y){let j=i();x(y,!0);let n=m(!1),r=m(!1),t=m(!0),w=m(``);function T(e){e.preventDefault(),v(w,[h(r)&&`unread`,h(t)&&`with attachments`].filter(Boolean).join(`, `),!0),v(n,!1)}var C=I(),l=p(C),s=S(l);O(s,{get icon(){return M},"aria-haspopup":`dialog`,get"aria-expanded"(){return h(n)},onclick:()=>v(n,!0),children:(e,S)=>{o();var y=u(`Filters`);R(e,y)},$$slots:{default:!0}});var A=b(s,2),N=E(A,!0);_(l),k(b(l,2),{side:`end`,get"aria-labelledby"(){return`${j}-title`},class:`p-6`,get open(){return h(n)},set open(e){v(n,e,!0)},children:(e,y)=>{var x=F(),i=S(x),P=b(i,2),D=b(S(P));g(D,{get checked(){return h(r)},set checked(e){v(r,e,!0)}}),_(P);var p=b(P,2),m=b(S(p));g(m,{get checked(){return h(t)},set checked(e){v(t,e,!0)}}),_(p);var E=b(p,2),w=S(E);O(w,{variant:`plain`,onclick:()=>v(n,!1),children:(e,S)=>{o();var y=u(`Cancel`);R(e,y)},$$slots:{default:!0}});var C=b(w,2);O(C,{variant:`filled`,type:`submit`,children:(e,S)=>{o();var y=u(`Apply`);R(e,y)},$$slots:{default:!0}}),_(E),_(x),d(()=>f(i,`id`,`${j}-title`)),a(`submit`,x,T),R(e,x)},$$slots:{default:!0}}),d(()=>P(N,h(w)?`Showing ${h(w)}`:`Showing everything`)),R(e,C),D()}}],accessibility:["Drawer is a [Modal](/modal): a native `<dialog>` that makes the rest of the page inert and keeps focus inside. Name it with `aria-label` or `aria-labelledby`.",'Escape, a click on the backdrop and Android\'s back gesture close it, and focus returns to the button that opened it. Give that button `aria-haspopup="dialog"` and `aria-expanded`.',"`start` is the left edge in left-to-right languages and the right edge in right-to-left ones.",`Drawers don't slide when reduced motion is requested.`],api:[{rows:[{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the drawer is showing. Escape and backdrop clicks set it to false.`},{name:`side`,type:`"start" | "end"`,default:`"start"`,description:`The edge the drawer slides in from.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"lg"`,description:`The radius of the corners on the open edge.`},{name:`onCancel`,type:`() => void`,description:`Called when someone dismisses the drawer with Escape, the backdrop or the back gesture.`},{name:`el`,type:`HTMLDialogElement`,description:"Bindable. The `<dialog>`."},{name:`class`,type:`ClassValue`,description:`Classes for the drawer, such as its width or padding. It's 20rem wide by default and leaves a strip of the page showing on phones.`},{name:`children`,type:`Snippet`,description:`The drawer's content.`}],note:"Every other attribute, event handler and attachment passes through to the `<dialog>`."}]};export{L as n,k as r,c as t};