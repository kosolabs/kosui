import{n as e}from"./BLXQ4ufn.js";import{$ as C,Dt as n,Et as r,G as i,H as a,L as o,P,Q as c,V as l,bt as u,et as d,mt as f,p,pt as m,rt as h,tt as g,ut as _,wt as v,xt as y,z as b}from"./Cbzvd-rd.js";import{n as x}from"./BggvQJ47.js";import{n as S}from"./B8xaiF-X.js";import{t}from"./DTh-F5n5.js";import{t as w}from"./jCZEr_dv.js";import{t as T}from"./mus9VTd0.js";var E=b(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),D=b(`<div class="flex flex-col items-center gap-3"><div class="flex flex-wrap justify-center gap-2"><!> <!> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`),O=b(`<!> <!>`,1),k=b(`<form><label class="flex flex-col gap-1">Name <!></label></form>`),A=b(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!> <!>`,1),j=e({docs:()=>M}),M={intro:"Dialogs ask a question or confirm an action before the page continues. Each has a title, a message and a row of actions. Call `getDialogs()` for an alert, a confirmation or a prompt, or render a `Dialog` for anything else.",examples:[{title:`Alert, confirm and prompt`,description:"Put `<DialogProvider>` around your app once, in the root `+layout.svelte`. Then `getDialogs()` returns `alert`, `confirm` and `prompt`, which work like the browser's own and return a promise with the answer.",source:`<script lang="ts">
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
`,component:function(e,C){y(C,!0);let i=S(),l=f(`Quarterly plan`),p=f(``);var v=D(),b=c(v),w=c(b);x(w,{variant:`tonal`,onclick:async function(){let e=await i.prompt({title:`Rename project`,message:`Name`,input:{value:h(l),required:!0},acceptText:`Rename`});e&&m(l,e,!0)},children:(e,C)=>{r();var n=a(`Rename`);o(e,n)},$$slots:{default:!0}});var T=g(w,2);x(T,{variant:`tonal`,onclick:async function(){await i.alert({title:`Link copied`,message:`Anyone with the link can view this project.`}),m(p,`Shared`)},children:(e,C)=>{r();var n=a(`Share`);o(e,n)},$$slots:{default:!0}});var E=g(T,2);x(E,{variant:`tonal`,color:`error`,onclick:async function(){let e=await i.confirm({icon:t,title:`Delete project?`,message:`${h(l)} and its tasks will be deleted for everyone.`,acceptText:`Delete`});m(p,e?`Deleted ${h(l)}`:`Kept`,!0)},children:(e,C)=>{r();var n=a(`Delete`);o(e,n)},$$slots:{default:!0}}),n(b);var O=g(b,2),k=d(O);n(v),_(()=>P(k,`Project: ${h(l)??``}${(h(p)&&` · ${h(p)}`)??``}`)),o(e,v),u()}},{title:`Choose between options`,description:"`show` takes any list of actions and resolves with the value of the one chosen, or `undefined` if the dialog is dismissed.",source:`<script lang="ts">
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
`,component:function(e,C){y(C,!0);let i=S(),l=f(void 0);var p=E(),v=c(p);x(v,{variant:`tonal`,onclick:async function(){m(l,await i.show({title:`Choose shipping`,message:`Standard arrives in 5–7 days. Express arrives tomorrow.`,actions:[{text:`Standard`,value:`standard`,variant:`plain`},{text:`Express`,value:`express`,variant:`filled`,default:!0}]}),!0)},children:(e,C)=>{r();var n=a(`Ship order`);o(e,n)},$$slots:{default:!0}});var b=g(v,2),t=d(b);n(p),_(()=>P(t,`Shipping: ${h(l)??`not chosen`}`)),o(e,p),u()}},{title:`Dialog with a form`,description:"A `Dialog` can hold a form, with its submit button among the actions. Here, cancelling with unsaved changes asks for confirmation in a second dialog on top of the first.",source:`<script lang="ts">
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
`,component:function(e){let u=l(),y=f(!1),b=f(!1),S=f(`Ada Lovelace`),t=f(``);var E=A(),D=C(E),j=c(D);x(j,{variant:`tonal`,onclick:()=>{m(t,h(S),!0),m(y,!0)},children:(e,C)=>{r();var n=a(`Edit profile`);o(e,n)},$$slots:{default:!0}});var M=g(j,2),N=d(M);n(D);var s=g(D,2);w(s,{title:`Edit profile`,get open(){return h(y)},set open(e){m(y,e,!0)},actions:e=>{var n=O(),i=C(n);x(i,{variant:`plain`,onclick:()=>{h(t)===h(S)?m(y,!1):m(b,!0)},children:(e,C)=>{r();var n=a(`Cancel`);o(e,n)},$$slots:{default:!0}});var P=g(i,2);x(P,{type:`submit`,get form(){return`${u}-form`},variant:`filled`,children:(e,C)=>{r();var n=a(`Save`);o(e,n)},$$slots:{default:!0}}),o(e,n)},children:(e,C)=>{var r=k(),a=c(r),P=g(c(a));T(P,{required:!0,get value(){return h(t)},set value(e){m(t,e,!0)}}),n(a),n(r),_(()=>p(r,`id`,`${u}-form`)),i(`submit`,r,e=>{e.preventDefault(),m(S,h(t),!0),m(y,!1)}),o(e,r)},$$slots:{actions:!0,default:!0}});var F=g(s,2);w(F,{title:`Discard changes?`,onSelect:e=>{e&&m(y,!1)},get open(){return h(b)},set open(e){m(b,e,!0)},actions:(e,n=v)=>{var i=O(),P=C(i);x(P,{variant:`plain`,onclick:()=>n()(!1),children:(e,C)=>{r();var n=a(`Keep editing`);o(e,n)},$$slots:{default:!0}});var c=g(P,2);x(c,{variant:`filled`,onclick:()=>n()(!0),children:(e,C)=>{r();var n=a(`Discard`);o(e,n)},$$slots:{default:!0}}),o(e,i)},children:(e,C)=>{r();var n=a(`Your edits to the profile will be lost.`);o(e,n)},$$slots:{actions:!0,default:!0}}),_(()=>P(N,`Name: ${h(S)??``}`)),o(e,E)}}],accessibility:["The `title` renders as a heading and names the dialog. Give a dialog without a title an `aria-label`. Alerts, confirmations and prompts also use their message as the description.",`Focus moves to the action marked as the default, or the first field or action, and returns to the button that opened the dialog when it closes, even when dialogs close together.`,"Escape, a click on the backdrop, and Android's back gesture dismiss a dialog: `onSelect` gets `undefined`, `confirm` resolves `false`, and `prompt` resolves `undefined`.","A prompt's field is a form: Enter submits it, and its validation, like `required`, applies.",`Dialog is built on Modal, so the page behind it is inert and nothing animates when reduced motion is requested.`],api:[{name:`Dialog`,rows:[{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the dialog is showing.`},{name:`title`,type:`string`,description:`The heading, which also names the dialog.`},{name:`icon`,type:`LucideIcon`,description:`An icon above the title, which centers the title.`},{name:`actions`,type:`Snippet<[select: (value: T | undefined) => void]>`,description:`The buttons along the bottom. Call select to close the dialog with a value.`},{name:`onSelect`,type:`(value: T | undefined) => void`,description:`Called when the dialog closes through select, or with undefined when it's dismissed.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xl"`,description:`The corner radius.`},{name:`el`,type:`HTMLDialogElement`,description:"Bindable. The `<dialog>`."},{name:`children`,type:`Snippet`,description:`The message or other content.`}],note:"Every other Modal prop, attribute and event handler passes through to the `<dialog>`."},{name:`getDialogs()`,description:"Each method takes an `icon`, a `title` and a `message` (a string or snippet), plus the options below. A request made while a dialog is showing waits for it to close.",rows:[{name:`alert`,type:`({ acceptText? }) => Promise<void>`,description:`Shows a message with an OK button.`},{name:`confirm`,type:`({ cancelText?, acceptText? }) => Promise<boolean>`,description:`Asks to go ahead. Resolves true for OK, false for Cancel or dismissal.`},{name:`prompt`,type:`({ input?, cancelText?, acceptText? }) => Promise<string | undefined>`,description:`Asks for a value. input takes Input props, like value, type and required. Resolves undefined when cancelled.`},{name:`show`,type:`<T>({ actions: DialogAction<T>[] }) => Promise<T | undefined>`,description:`Offers any actions, each { text, value, default?, variant?, color?, shape? }. default gives it focus.`}]}]};export{j as n,M as t};