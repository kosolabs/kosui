import{n as e}from"./XKyaHtl9.js";import{F as t,G as n,K as r,Q as i,St as a,Tt as o,U as s,V as c,Y as l,bt as u,ct as d,dt as f,ft as p,lt as m,ot as h,p as g,rt as _,st as v,xt as y,yt as b}from"./DE1w6tlj.js";import{n as x}from"./CRQpPrUW.js";import{n as S}from"./CM3aiLQi.js";import{t as C}from"./DSuN7wv7.js";import{t as w}from"./BVOrL4LZ.js";import{t as T}from"./DZZexI44.js";var E=s(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`);function D(e,n){u(n,!0);let o=S(),s=p(void 0);async function l(){f(s,await o.show({title:`Choose shipping`,message:`Standard arrives in 5–7 days. Express arrives tomorrow.`,actions:[{text:`Standard`,value:`standard`,variant:`plain`},{text:`Express`,value:`express`,variant:`filled`,default:!0}]}),!0)}var g=E(),v=h(g);x(v,{variant:`tonal`,onclick:l,children:(e,t)=>{y();var n=r(`Ship order`);c(e,n)},$$slots:{default:!0}});var C=m(v,2),w=d(C);a(g),_(()=>t(w,`Shipping: ${i(s)??`not chosen`??``}`)),c(e,g),b()}var O=s(`<div class="flex flex-col items-center gap-3"><div class="flex flex-wrap justify-center gap-2"><!> <!> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`);function k(e,n){u(n,!0);let o=S(),s=p(`Quarterly plan`),l=p(``);async function g(){let e=await o.confirm({icon:C,title:`Delete project?`,message:`${i(s)} and its tasks will be deleted for everyone.`,acceptText:`Delete`});f(l,e?`Deleted ${i(s)}`:`Kept`,!0)}async function v(){let e=await o.prompt({title:`Rename project`,message:`Name`,input:{value:i(s),required:!0},acceptText:`Rename`});e&&f(s,e,!0)}async function w(){await o.alert({title:`Link copied`,message:`Anyone with the link can view this project.`}),f(l,`Shared`)}var T=O(),E=h(T),D=h(E);x(D,{variant:`tonal`,onclick:v,children:(e,t)=>{y();var n=r(`Rename`);c(e,n)},$$slots:{default:!0}});var k=m(D,2);x(k,{variant:`tonal`,onclick:w,children:(e,t)=>{y();var n=r(`Share`);c(e,n)},$$slots:{default:!0}});var A=m(k,2);x(A,{variant:`tonal`,color:`error`,onclick:g,children:(e,t)=>{y();var n=r(`Delete`);c(e,n)},$$slots:{default:!0}}),a(E);var j=m(E,2),M=d(j);a(T),_(()=>t(M,`Project: ${i(s)??``}${(i(l)&&` · ${i(l)}`)??``}`)),c(e,T),b()}var A=s(`<!> <!>`,1),j=s(`<form><label class="flex flex-col gap-1">Name <!></label></form>`),M=s(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!> <!>`,1);function N(e){let s=n(),u=p(!1),b=p(!1),S=p(`Ada Lovelace`),C=p(``);var E=M(),D=v(E),O=h(D);x(O,{variant:`tonal`,onclick:()=>{f(C,i(S),!0),f(u,!0)},children:(e,t)=>{y();var n=r(`Edit profile`);c(e,n)},$$slots:{default:!0}});var k=m(O,2),N=d(k);a(D);var P=m(D,2);w(P,{title:`Edit profile`,get open(){return i(u)},set open(e){f(u,e,!0)},actions:e=>{var t=A(),n=v(t);x(n,{variant:`plain`,onclick:()=>{i(C)===i(S)?f(u,!1):f(b,!0)},children:(e,t)=>{y();var n=r(`Cancel`);c(e,n)},$$slots:{default:!0}});var a=m(n,2);x(a,{type:`submit`,get form(){return`${s}-form`},variant:`filled`,children:(e,t)=>{y();var n=r(`Save`);c(e,n)},$$slots:{default:!0}}),c(e,t)},children:(e,t)=>{var n=j(),r=h(n),o=m(h(r));T(o,{required:!0,get value(){return i(C)},set value(e){f(C,e,!0)}}),a(r),a(n),_(()=>g(n,`id`,`${s}-form`)),l(`submit`,n,e=>{e.preventDefault(),f(S,i(C),!0),f(u,!1)}),c(e,n)},$$slots:{actions:!0,default:!0}});var F=m(P,2);w(F,{title:`Discard changes?`,onSelect:e=>{e&&f(u,!1)},get open(){return i(b)},set open(e){f(b,e,!0)},actions:(e,t=o)=>{var n=A(),i=v(n);x(i,{variant:`plain`,onclick:()=>t()(!1),children:(e,t)=>{y();var n=r(`Keep editing`);c(e,n)},$$slots:{default:!0}});var a=m(i,2);x(a,{variant:`filled`,onclick:()=>t()(!0),children:(e,t)=>{y();var n=r(`Discard`);c(e,n)},$$slots:{default:!0}}),c(e,n)},children:(e,t)=>{y();var n=r(`Your edits to the profile will be lost.`);c(e,n)},$$slots:{actions:!0,default:!0}}),_(()=>t(N,`Name: ${i(S)??``}`)),c(e,E)}var P=`<script lang="ts">
  import { Button, getDialogs } from "#lib/index.js";

  type Speed = "standard" | "express";

  const dialogs = getDialogs();
  let speed: Speed | undefined = $state();

  async function choose() {
    speed = await dialogs.show<Speed>({
      title: "Choose shipping",
      message: "Standard arrives in 5–7 days. Express arrives tomorrow.",
      actions: [
        { text: "Standard", value: "standard", variant: "plain" },
        { text: "Express", value: "express", variant: "filled", default: true },
      ],
    });
  }
<\/script>

<div class="flex flex-col items-center gap-3">
  <Button variant="tonal" onclick={choose}>Ship order</Button>
  <p class="text-sm" aria-live="polite">Shipping: {speed ?? "not chosen"}</p>
</div>
`,F=`<script lang="ts">
  import { Button, getDialogs } from "#lib/index.js";
  import { Trash2 } from "@lucide/svelte";

  const dialogs = getDialogs();
  let project = $state("Quarterly plan");
  let status = $state("");

  async function remove() {
    const confirmed = await dialogs.confirm({
      icon: Trash2,
      title: "Delete project?",
      message: \`\${project} and its tasks will be deleted for everyone.\`,
      acceptText: "Delete",
    });
    status = confirmed ? \`Deleted \${project}\` : "Kept";
  }

  async function rename() {
    const name = await dialogs.prompt({
      title: "Rename project",
      message: "Name",
      input: { value: project, required: true },
      acceptText: "Rename",
    });
    if (name) project = name;
  }

  async function share() {
    await dialogs.alert({
      title: "Link copied",
      message: "Anyone with the link can view this project.",
    });
    status = "Shared";
  }
<\/script>

<div class="flex flex-col items-center gap-3">
  <div class="flex flex-wrap justify-center gap-2">
    <Button variant="tonal" onclick={rename}>Rename</Button>
    <Button variant="tonal" onclick={share}>Share</Button>
    <Button variant="tonal" color="error" onclick={remove}>Delete</Button>
  </div>
  <p class="text-sm" aria-live="polite">
    Project: {project}{status && \` · \${status}\`}
  </p>
</div>
`,I=`<script lang="ts">
  import { Button, Dialog, Input } from "#lib/index.js";

  const id = $props.id();
  let open = $state(false);
  let confirming = $state(false);
  let name = $state("Ada Lovelace");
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
    Edit profile
  </Button>
  <p class="text-sm" aria-live="polite">Name: {name}</p>
</div>

<Dialog bind:open title="Edit profile">
  <form
    id="{id}-form"
    onsubmit={(event) => {
      event.preventDefault();
      name = draft;
      open = false;
    }}
  >
    <label class="flex flex-col gap-1">
      Name
      <Input bind:value={draft} required />
    </label>
  </form>
  {#snippet actions()}
    <Button
      variant="plain"
      onclick={() => {
        if (draft === name) open = false;
        else confirming = true;
      }}
    >
      Cancel
    </Button>
    <Button type="submit" form="{id}-form" variant="filled">Save</Button>
  {/snippet}
</Dialog>

<Dialog
  bind:open={confirming}
  title="Discard changes?"
  onSelect={(discard) => {
    if (discard) open = false;
  }}
>
  Your edits to the profile will be lost.
  {#snippet actions(select)}
    <Button variant="plain" onclick={() => select(false)}>Keep editing</Button>
    <Button variant="filled" onclick={() => select(true)}>Discard</Button>
  {/snippet}
</Dialog>
`,L=e({docs:()=>R}),R={intro:"Dialogs ask a question or confirm an action before the page continues. Each has a title, a message and a row of actions. Call `getDialogs()` for an alert, a confirmation or a prompt, or render a `Dialog` for anything else.",examples:[{title:`Alert, confirm and prompt`,description:"Put `<DialogProvider>` around your app once, in the root `+layout.svelte`. Then `getDialogs()` returns `alert`, `confirm` and `prompt`, which work like the browser's own and return a promise with the answer.",source:F,component:k},{title:`Choose between options`,description:"`show` takes any list of actions and resolves with the value of the one chosen, or `undefined` if the dialog is dismissed.",source:P,component:D},{title:`Dialog with a form`,description:"A `Dialog` can hold a form, with its submit button among the actions. Here, cancelling with unsaved changes asks for confirmation in a second dialog on top of the first.",source:I,component:N}],accessibility:["The `title` renders as a heading and names the dialog. Give a dialog without a title an `aria-label`. Alerts, confirmations and prompts also use their message as the description.",`Focus moves to the action marked as the default, or the first field or action, and returns to the button that opened the dialog when it closes, even when dialogs close together.`,"Escape, a click on the backdrop, and Android's back gesture dismiss a dialog: `onSelect` gets `undefined`, `confirm` resolves `false`, and `prompt` resolves `undefined`.","A prompt's field is a form: Enter submits it, and its validation, like `required`, applies.",`Dialog is built on Modal, so the page behind it is inert and nothing animates when reduced motion is requested.`],api:[{name:`Dialog`,rows:[{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the dialog is showing.`},{name:`title`,type:`string`,description:`The heading, which also names the dialog.`},{name:`icon`,type:`LucideIcon`,description:`An icon above the title, which centers the title.`},{name:`actions`,type:`Snippet<[select: (value: T | undefined) => void]>`,description:`The buttons along the bottom. Call select to close the dialog with a value.`},{name:`onSelect`,type:`(value: T | undefined) => void`,description:`Called when the dialog closes through select, or with undefined when it's dismissed.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xl"`,description:`The corner radius.`},{name:`el`,type:`HTMLDialogElement`,description:"Bindable. The `<dialog>`."},{name:`children`,type:`Snippet`,description:`The message or other content.`}],note:"Every other Modal prop, attribute and event handler passes through to the `<dialog>`."},{name:`getDialogs()`,description:"Each method takes an `icon`, a `title` and a `message` (a string or snippet), plus the options below. A request made while a dialog is showing waits for it to close.",rows:[{name:`alert`,type:`({ acceptText? }) => Promise<void>`,description:`Shows a message with an OK button.`},{name:`confirm`,type:`({ cancelText?, acceptText? }) => Promise<boolean>`,description:`Asks to go ahead. Resolves true for OK, false for Cancel or dismissal.`},{name:`prompt`,type:`({ input?, cancelText?, acceptText? }) => Promise<string | undefined>`,description:`Asks for a value. input takes Input props, like value, type and required. Resolves undefined when cancelled.`},{name:`show`,type:`<T>({ actions: DialogAction<T>[] }) => Promise<T | undefined>`,description:`Offers any actions, each { text, value, default?, variant?, color?, shape? }. default gives it focus.`}]}]};export{L as n,R as t};