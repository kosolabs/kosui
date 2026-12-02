import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,J as i,P as a,W as o,Z as s,at as c,bt as l,ct as u,dt as d,nt as f,ot as p,p as m,st as h,ut as g,vt as _,wt as v,xt as y,yt as b}from"./CLlS_O9K.js";import{n as x}from"./C5FeLgoE.js";import{i as S,n as C}from"./B4Ey6GfU.js";import{t as w}from"./B39CEgJG.js";import{t as T}from"./DwtTJXhA.js";var E=r(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`);function D(e,r){b(r,!0);let i=C(),o=d(void 0);async function p(){g(o,await i.show({title:`Choose shipping`,message:`Standard arrives in 5–7 days. Express arrives tomorrow.`,actions:[{text:`Standard`,value:`standard`,variant:`plain`},{text:`Express`,value:`express`,variant:`filled`,default:!0}]}),!0)}var m=E(),v=c(m);x(v,{variant:`tonal`,onclick:p,children:(e,r)=>{l();var i=n(`Ship order`);t(e,i)},$$slots:{default:!0}});var S=u(v,2),w=h(S);y(m),f(()=>a(w,`Shipping: ${s(o)??`not chosen`??``}`)),t(e,m),_()}var O=r(`<div class="flex flex-col items-center gap-3"><div class="flex flex-wrap justify-center gap-2"><!> <!> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`);function k(e,r){b(r,!0);let i=C(),o=d(`Quarterly plan`),p=d(``);async function m(){let e=await i.confirm({icon:w,title:`Delete project?`,message:`${s(o)} and its tasks will be deleted for everyone.`,acceptText:`Delete`});g(p,e?`Deleted ${s(o)}`:`Kept`,!0)}async function v(){let e=await i.prompt({title:`Rename project`,message:`Name`,input:{value:s(o),required:!0},acceptText:`Rename`});e&&g(o,e,!0)}async function S(){await i.alert({title:`Link copied`,message:`Anyone with the link can view this project.`}),g(p,`Shared`)}var T=O(),E=c(T),D=c(E);x(D,{variant:`tonal`,onclick:v,children:(e,r)=>{l();var i=n(`Rename`);t(e,i)},$$slots:{default:!0}});var k=u(D,2);x(k,{variant:`tonal`,onclick:S,children:(e,r)=>{l();var i=n(`Share`);t(e,i)},$$slots:{default:!0}});var A=u(k,2);x(A,{variant:`tonal`,color:`error`,onclick:m,children:(e,r)=>{l();var i=n(`Delete`);t(e,i)},$$slots:{default:!0}}),y(E);var j=u(E,2),M=h(j);y(T),f(()=>a(M,`Project: ${s(o)??``}${(s(p)&&` · ${s(p)}`)??``}`)),t(e,T),_()}var A=r(`<!> <!>`,1),j=r(`<form><label class="flex flex-col gap-1">Name <!></label></form>`),M=r(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!> <!>`,1);function N(e){let r=o(),_=d(!1),b=d(!1),C=d(`Ada Lovelace`),w=d(``);var E=M(),D=p(E),O=c(D);x(O,{variant:`tonal`,onclick:()=>{g(w,s(C),!0),g(_,!0)},children:(e,r)=>{l();var i=n(`Edit profile`);t(e,i)},$$slots:{default:!0}});var k=u(O,2),N=h(k);y(D);var P=u(D,2);S(P,{title:`Edit profile`,get open(){return s(_)},set open(e){g(_,e,!0)},actions:e=>{var i=A(),a=p(i);x(a,{variant:`plain`,onclick:()=>{s(w)===s(C)?g(_,!1):g(b,!0)},children:(e,r)=>{l();var i=n(`Cancel`);t(e,i)},$$slots:{default:!0}});var o=u(a,2);x(o,{type:`submit`,get form(){return`${r}-form`},variant:`filled`,children:(e,r)=>{l();var i=n(`Save`);t(e,i)},$$slots:{default:!0}}),t(e,i)},children:(e,n)=>{var a=j(),o=c(a),l=u(c(o));T(l,{required:!0,get value(){return s(w)},set value(e){g(w,e,!0)}}),y(o),y(a),f(()=>m(a,`id`,`${r}-form`)),i(`submit`,a,e=>{e.preventDefault(),g(C,s(w),!0),g(_,!1)}),t(e,a)},$$slots:{actions:!0,default:!0}});var F=u(P,2);S(F,{title:`Discard changes?`,onSelect:e=>{e&&g(_,!1)},get open(){return s(b)},set open(e){g(b,e,!0)},actions:(e,r=v)=>{var i=A(),a=p(i);x(a,{variant:`plain`,onclick:()=>r()(!1),children:(e,r)=>{l();var i=n(`Keep editing`);t(e,i)},$$slots:{default:!0}});var o=u(a,2);x(o,{variant:`filled`,onclick:()=>r()(!0),children:(e,r)=>{l();var i=n(`Discard`);t(e,i)},$$slots:{default:!0}}),t(e,i)},children:(e,r)=>{l();var i=n(`Your edits to the profile will be lost.`);t(e,i)},$$slots:{actions:!0,default:!0}}),f(()=>a(N,`Name: ${s(C)??``}`)),t(e,E)}var P=`<script lang="ts">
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