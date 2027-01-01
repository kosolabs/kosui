import{n}from"./BLXQ4ufn.js";import{$ as y,B as e,H as r,K as i,Ot as a,P as o,R as s,U as c,dt as l,et as u,f,ht as d,it as p,kt as m,mt as h,nt as g,tt as _}from"./DJf6i8BK.js";import{n as v}from"./_iRIJbyT.js";import{t}from"./DZ_LKcNo.js";import{t as b}from"./BRZZBM6E.js";var x=e(`<form class="flex flex-col gap-4"><h2 class="text-xl">Rename project</h2> <label class="flex flex-col gap-1 text-sm">Name <!></label> <div class="flex justify-end gap-2"><!> <!></div></form>`),S=e(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1),C=n({docs:()=>w}),w={intro:`Modals hold a task in front of the page and block the rest of it until the task is done or dismissed. Dialog builds on Modal for common prompts like confirmations.`,examples:[{title:`Form in a modal`,description:"Name the modal with `aria-labelledby` pointing at its heading. Focus moves into the modal when it opens, starting at an element with `autofocus`, and returns to the button that opened it when it closes.",source:`<script lang="ts">
  import { Button, Input, Modal } from "#lib/index.js";

  const id = $props.id();
  let open = $state(false);
  let name = $state("Quarterly plan");
  let draft = $state("");
<\/script>

<div class="flex flex-col items-center gap-3">
  <Button
    variant="tonal"
    onclick={() => {
      draft = name;
      open = true;
    }}
  >
    Rename
  </Button>
  <p class="text-sm" aria-live="polite">Project: {name}</p>
</div>

<Modal
  bind:open
  aria-labelledby="{id}-title"
  class="w-[min(calc(100%-1em),24em)]"
>
  <form
    class="flex flex-col gap-4"
    onsubmit={(event) => {
      event.preventDefault();
      name = draft.trim() || name;
      open = false;
    }}
  >
    <h2 id="{id}-title" class="text-xl">Rename project</h2>
    <label class="flex flex-col gap-1 text-sm">
      Name
      <Input bind:value={draft} autofocus required />
    </label>
    <div class="flex justify-end gap-2">
      <Button variant="text" onclick={() => (open = false)}>Cancel</Button>
      <Button type="submit" variant="filled">Save</Button>
    </div>
  </form>
</Modal>
`,component:function(n){let e=r(),C=d(!1),w=d(`Quarterly plan`),T=d(``);var E=S(),D=u(E),O=y(D);v(O,{variant:`tonal`,onclick:()=>{h(T,p(w),!0),h(C,!0)},children:(n,y)=>{a();var e=c(`Rename`);s(n,e)},$$slots:{default:!0}});var k=g(O,2),A=_(k);m(D);var j=g(D,2);b(j,{get"aria-labelledby"(){return`${e}-title`},class:`w-[min(calc(100%-1em),24em)]`,get open(){return p(C)},set open(n){h(C,n,!0)},children:(n,r)=>{var o=x(),u=y(o),d=g(u,2),_=g(y(d));t(_,{autofocus:!0,required:!0,get value(){return p(T)},set value(n){h(T,n,!0)}}),m(d);var b=g(d,2),S=y(b);v(S,{variant:`text`,onclick:()=>h(C,!1),children:(n,y)=>{a();var e=c(`Cancel`);s(n,e)},$$slots:{default:!0}});var E=g(S,2);v(E,{type:`submit`,variant:`filled`,children:(n,y)=>{a();var e=c(`Save`);s(n,e)},$$slots:{default:!0}}),m(b),m(o),l(()=>f(u,`id`,`${e}-title`)),i(`submit`,o,n=>{n.preventDefault(),h(w,p(T).trim()||p(w),!0),h(C,!1)}),s(n,o)},$$slots:{default:!0}}),l(()=>o(A,`Project: ${p(w)??``}`)),s(n,E)}}],accessibility:["Modal renders a native `<dialog>` opened with `showModal()`, so the rest of the page is inert and focus stays inside it.",'Name it with `aria-labelledby` or `aria-label`, or screen readers announce just "dialog".',`Escape, a click on the backdrop, and Android's back gesture close it, and focus returns to the element that had it before the modal opened.`,`While a modal is open, keyboard shortcuts registered on the page don't fire, so they can't act on the page behind it.`,`Modals don't animate when reduced motion is requested.`],api:[{rows:[{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the modal is showing. Escape and backdrop clicks set it to false.`},{name:`onCancel`,type:`() => void`,description:`Called when someone dismisses the modal with Escape, the backdrop or the back gesture.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xl"`,description:`The corner radius.`},{name:`transition`,type:`(node: Element) => TransitionConfig`,default:`a quick zoom`,description:`The Svelte transition for opening and closing. Drawer uses it to slide in.`},{name:`el`,type:`HTMLDialogElement`,description:"Bindable. The `<dialog>`."},{name:`class`,type:`ClassValue`,description:`Classes for the dialog box, such as its width. It has Material 3's dialog surface by default.`},{name:`children`,type:`Snippet`,description:`The modal's content.`}],note:"Every other attribute, event handler and attachment passes through to the `<dialog>`."}]};export{C as n,w as t};