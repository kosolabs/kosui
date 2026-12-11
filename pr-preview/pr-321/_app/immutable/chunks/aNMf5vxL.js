import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as r,F as i,H as a,K as o,R as s,Tt as c,U as l,dt as u,et as d,it as f,mt as p,nt as m,p as h,pt as g,tt as _}from"./CC0BzYSy.js";import{n as v}from"./Ds1yStJ7.js";import{t as y}from"./3ZEVdJmc.js";import{t as b}from"./DI0CPcJs.js";var x=n(`<form class="flex flex-col gap-4"><h2 class="text-xl">Rename project</h2> <label class="flex flex-col gap-1 text-sm">Name <!></label> <div class="flex justify-end gap-2"><!> <!></div></form>`),S=n(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1);function C(e){let n=a(),C=p(!1),w=p(`Quarterly plan`),T=p(``);var E=S(),D=d(E),O=t(D);v(O,{variant:`tonal`,onclick:()=>{g(T,f(w),!0),g(C,!0)},children:(e,t)=>{c();var n=l(`Rename`);s(e,n)},$$slots:{default:!0}});var k=m(O,2),A=_(k);r(D);var j=m(D,2);b(j,{get"aria-labelledby"(){return`${n}-title`},class:`w-[min(calc(100%-1em),24em)]`,get open(){return f(C)},set open(e){g(C,e,!0)},children:(e,i)=>{var a=x(),d=t(a),p=m(d,2),_=m(t(p));y(_,{autofocus:!0,required:!0,get value(){return f(T)},set value(e){g(T,e,!0)}}),r(p);var b=m(p,2),S=t(b);v(S,{variant:`text`,onclick:()=>g(C,!1),children:(e,t)=>{c();var n=l(`Cancel`);s(e,n)},$$slots:{default:!0}});var E=m(S,2);v(E,{type:`submit`,variant:`filled`,children:(e,t)=>{c();var n=l(`Save`);s(e,n)},$$slots:{default:!0}}),r(b),r(a),u(()=>h(d,`id`,`${n}-title`)),o(`submit`,a,e=>{e.preventDefault(),g(w,f(T).trim()||f(w),!0),g(C,!1)}),s(e,a)},$$slots:{default:!0}}),u(()=>i(A,`Project: ${f(w)??``}`)),s(e,E)}var w=`<script lang="ts">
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
`,T=e({docs:()=>E}),E={intro:`Modals hold a task in front of the page and block the rest of it until the task is done or dismissed. Dialog builds on Modal for common prompts like confirmations.`,examples:[{title:`Form in a modal`,description:"Name the modal with `aria-labelledby` pointing at its heading. Focus moves into the modal when it opens, starting at an element with `autofocus`, and returns to the button that opened it when it closes.",source:w,component:C}],accessibility:["Modal renders a native `<dialog>` opened with `showModal()`, so the rest of the page is inert and focus stays inside it.",'Name it with `aria-labelledby` or `aria-label`, or screen readers announce just "dialog".',`Escape, a click on the backdrop, and Android's back gesture close it, and focus returns to the element that had it before the modal opened.`,`While a modal is open, keyboard shortcuts registered on the page don't fire, so they can't act on the page behind it.`,`Modals don't animate when reduced motion is requested.`],api:[{rows:[{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the modal is showing. Escape and backdrop clicks set it to false.`},{name:`onCancel`,type:`() => void`,description:`Called when someone dismisses the modal with Escape, the backdrop or the back gesture.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xl"`,description:`The corner radius.`},{name:`transition`,type:`(node: Element) => TransitionConfig`,default:`a quick zoom`,description:`The Svelte transition for opening and closing. Drawer uses it to slide in.`},{name:`el`,type:`HTMLDialogElement`,description:"Bindable. The `<dialog>`."},{name:`class`,type:`ClassValue`,description:`Classes for the dialog box, such as its width. It has Material 3's dialog surface by default.`},{name:`children`,type:`Snippet`,description:`The modal's content.`}],note:"Every other attribute, event handler and attachment passes through to the `<dialog>`."}]};export{T as n,E as t};