import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,J as i,P as a,St as o,W as s,Z as c,ct as l,dt as u,ft as d,lt as f,nt as p,ot as m,p as h,st as g,xt as _}from"./D64341MQ.js";import{n as v}from"./Cu2MsOBp.js";import{t as y}from"./D0qEWCgY.js";import{t as b}from"./B9BOShdC.js";var x=r(`<form class="flex flex-col gap-4"><h2 class="text-xl">Rename project</h2> <label class="flex flex-col gap-1 text-sm">Name <!></label> <div class="flex justify-end gap-2"><!> <!></div></form>`),S=r(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1);function C(e){let r=s(),C=d(!1),w=d(`Quarterly plan`),T=d(``);var E=S(),D=g(E),O=m(D);v(O,{variant:`tonal`,onclick:()=>{u(T,c(w),!0),u(C,!0)},children:(e,r)=>{_();var i=n(`Rename`);t(e,i)},$$slots:{default:!0}});var k=f(O,2),A=l(k);o(D);var j=f(D,2);b(j,{get"aria-labelledby"(){return`${r}-title`},class:`w-[min(calc(100%-1em),24em)]`,get open(){return c(C)},set open(e){u(C,e,!0)},children:(e,a)=>{var s=x(),l=m(s),d=f(l,2),g=f(m(d));y(g,{autofocus:!0,required:!0,get value(){return c(T)},set value(e){u(T,e,!0)}}),o(d);var b=f(d,2),S=m(b);v(S,{variant:`text`,onclick:()=>u(C,!1),children:(e,r)=>{_();var i=n(`Cancel`);t(e,i)},$$slots:{default:!0}});var E=f(S,2);v(E,{type:`submit`,variant:`filled`,children:(e,r)=>{_();var i=n(`Save`);t(e,i)},$$slots:{default:!0}}),o(b),o(s),p(()=>h(l,`id`,`${r}-title`)),i(`submit`,s,e=>{e.preventDefault(),u(w,c(T).trim()||c(w),!0),u(C,!1)}),t(e,s)},$$slots:{default:!0}}),p(()=>a(A,`Project: ${c(w)??``}`)),t(e,E)}var w=`<script lang="ts">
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