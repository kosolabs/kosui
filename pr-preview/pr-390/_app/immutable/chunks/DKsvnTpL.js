import{n}from"./BLXQ4ufn.js";import{$ as y,Dt as e,Et as r,G as i,H as a,L as o,P as s,Q as c,V as l,et as u,mt as d,p,pt as f,rt as m,tt as h,ut as g,z as _}from"./Cbzvd-rd.js";import{n as v}from"./BggvQJ47.js";import{t}from"./mus9VTd0.js";import{t as b}from"./C0BMSoHX.js";var x=_(`<form class="flex flex-col gap-4"><h2 class="text-xl">Rename project</h2> <label class="flex flex-col gap-1 text-sm">Name <!></label> <div class="flex justify-end gap-2"><!> <!></div></form>`),S=_(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1),C=n({docs:()=>w}),w={intro:`Modals hold a task in front of the page and block the rest of it until the task is done or dismissed. Dialog builds on Modal for common prompts like confirmations.`,examples:[{title:`Form in a modal`,description:"Name the modal with `aria-labelledby` pointing at its heading. Focus moves into the modal when it opens, starting at an element with `autofocus`, and returns to the button that opened it when it closes.",source:`<script lang="ts">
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
`,component:function(n){let _=l(),C=d(!1),w=d(`Quarterly plan`),T=d(``);var E=S(),D=y(E),O=c(D);v(O,{variant:`tonal`,onclick:()=>{f(T,m(w),!0),f(C,!0)},children:(n,y)=>{r();var e=a(`Rename`);o(n,e)},$$slots:{default:!0}});var k=h(O,2),A=u(k);e(D);var j=h(D,2);b(j,{get"aria-labelledby"(){return`${_}-title`},class:`w-[min(calc(100%-1em),24em)]`,get open(){return m(C)},set open(n){f(C,n,!0)},children:(n,y)=>{var s=x(),l=c(s),u=h(l,2),d=h(c(u));t(d,{autofocus:!0,required:!0,get value(){return m(T)},set value(n){f(T,n,!0)}}),e(u);var b=h(u,2),S=c(b);v(S,{variant:`text`,onclick:()=>f(C,!1),children:(n,y)=>{r();var e=a(`Cancel`);o(n,e)},$$slots:{default:!0}});var E=h(S,2);v(E,{type:`submit`,variant:`filled`,children:(n,y)=>{r();var e=a(`Save`);o(n,e)},$$slots:{default:!0}}),e(b),e(s),g(()=>p(l,`id`,`${_}-title`)),i(`submit`,s,n=>{n.preventDefault(),f(w,m(T).trim()||m(w),!0),f(C,!1)}),o(n,s)},$$slots:{default:!0}}),g(()=>s(A,`Project: ${m(w)??``}`)),o(n,E)}}],accessibility:["Modal renders a native `<dialog>` opened with `showModal()`, so the rest of the page is inert and focus stays inside it.",'Name it with `aria-labelledby` or `aria-label`, or screen readers announce just "dialog".',`Escape, a click on the backdrop, and Android's back gesture close it, and focus returns to the element that had it before the modal opened.`,`While a modal is open, keyboard shortcuts registered on the page don't fire, so they can't act on the page behind it.`,`Modals don't animate when reduced motion is requested.`],api:[{rows:[{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the modal is showing. Escape and backdrop clicks set it to false.`},{name:`onCancel`,type:`() => void`,description:`Called when someone dismisses the modal with Escape, the backdrop or the back gesture.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xl"`,description:`The corner radius.`},{name:`transition`,type:`(node: Element) => TransitionConfig`,default:`a quick zoom`,description:`The Svelte transition for opening and closing. Drawer uses it to slide in.`},{name:`el`,type:`HTMLDialogElement`,description:"Bindable. The `<dialog>`."},{name:`class`,type:`ClassValue`,description:`Classes for the dialog box, such as its width. It has Material 3's dialog surface by default.`},{name:`children`,type:`Snippet`,description:`The modal's content.`}],note:"Every other attribute, event handler and attachment passes through to the `<dialog>`."}]};export{C as n,w as t};