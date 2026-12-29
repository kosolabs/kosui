import{n}from"./BLXQ4ufn.js";import{$ as y,B as e,Et as r,I as i,N as a,Q as o,R as s,Tt as c,V as l,W as u,Z as d,et as p,f,ft as m,lt as h,nt as g,pt as _}from"./5qOUCoW0.js";import{n as v}from"./CDzUtwvK.js";import{t}from"./CAZSoQnN.js";import{t as b}from"./D0c4Xe6-.js";var x=s(`<form class="flex flex-col gap-4"><h2 class="text-xl">Rename project</h2> <label class="flex flex-col gap-1 text-sm">Name <!></label> <div class="flex justify-end gap-2"><!> <!></div></form>`),S=s(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1),C=n({docs:()=>w}),w={intro:`Modals hold a task in front of the page and block the rest of it until the task is done or dismissed. Dialog builds on Modal for common prompts like confirmations.`,examples:[{title:`Form in a modal`,description:"Name the modal with `aria-labelledby` pointing at its heading. Focus moves into the modal when it opens, starting at an element with `autofocus`, and returns to the button that opened it when it closes.",source:`<script lang="ts">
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
`,component:function(n){let s=e(),C=_(!1),w=_(`Quarterly plan`),T=_(``);var E=S(),D=o(E),O=d(D);v(O,{variant:`tonal`,onclick:()=>{m(T,g(w),!0),m(C,!0)},children:(n,y)=>{c();var e=l(`Rename`);i(n,e)},$$slots:{default:!0}});var k=p(O,2),A=y(k);r(D);var j=p(D,2);b(j,{get"aria-labelledby"(){return`${s}-title`},class:`w-[min(calc(100%-1em),24em)]`,get open(){return g(C)},set open(n){m(C,n,!0)},children:(n,y)=>{var e=x(),a=d(e),o=p(a,2),_=p(d(o));t(_,{autofocus:!0,required:!0,get value(){return g(T)},set value(n){m(T,n,!0)}}),r(o);var b=p(o,2),S=d(b);v(S,{variant:`text`,onclick:()=>m(C,!1),children:(n,y)=>{c();var e=l(`Cancel`);i(n,e)},$$slots:{default:!0}});var E=p(S,2);v(E,{type:`submit`,variant:`filled`,children:(n,y)=>{c();var e=l(`Save`);i(n,e)},$$slots:{default:!0}}),r(b),r(e),h(()=>f(a,`id`,`${s}-title`)),u(`submit`,e,n=>{n.preventDefault(),m(w,g(T).trim()||g(w),!0),m(C,!1)}),i(n,e)},$$slots:{default:!0}}),h(()=>a(A,`Project: ${g(w)??``}`)),i(n,E)}}],accessibility:["Modal renders a native `<dialog>` opened with `showModal()`, so the rest of the page is inert and focus stays inside it.",'Name it with `aria-labelledby` or `aria-label`, or screen readers announce just "dialog".',`Escape, a click on the backdrop, and Android's back gesture close it, and focus returns to the element that had it before the modal opened.`,`While a modal is open, keyboard shortcuts registered on the page don't fire, so they can't act on the page behind it.`,`Modals don't animate when reduced motion is requested.`],api:[{rows:[{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the modal is showing. Escape and backdrop clicks set it to false.`},{name:`onCancel`,type:`() => void`,description:`Called when someone dismisses the modal with Escape, the backdrop or the back gesture.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xl"`,description:`The corner radius.`},{name:`transition`,type:`(node: Element) => TransitionConfig`,default:`a quick zoom`,description:`The Svelte transition for opening and closing. Drawer uses it to slide in.`},{name:`el`,type:`HTMLDialogElement`,description:"Bindable. The `<dialog>`."},{name:`class`,type:`ClassValue`,description:`Classes for the dialog box, such as its width. It has Material 3's dialog surface by default.`},{name:`children`,type:`Snippet`,description:`The modal's content.`}],note:"Every other attribute, event handler and attachment passes through to the `<dialog>`."}]};export{C as n,w as t};