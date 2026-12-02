import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,J as i,P as a,St as o,Tt as s,W as c,Z as l,bt as u,ct as d,dt as f,ft as p,lt as m,nt as h,ot as g,p as _,st as v,xt as y,yt as b}from"./D64341MQ.js";import{n as x}from"./Cu2MsOBp.js";import{i as S,n as C}from"./BQUBF-2A.js";import{t as w}from"./DK_S8hAC.js";import{t as T}from"./D0qEWCgY.js";var E=r(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`);function D(e,r){u(r,!0);let i=C(),s=p(void 0);async function c(){f(s,await i.show({title:`Choose shipping`,message:`Standard arrives in 5–7 days. Express arrives tomorrow.`,actions:[{text:`Standard`,value:`standard`,variant:`plain`},{text:`Express`,value:`express`,variant:`filled`,default:!0}]}),!0)}var _=E(),v=g(_);x(v,{variant:`tonal`,onclick:c,children:(e,r)=>{y();var i=n(`Ship order`);t(e,i)},$$slots:{default:!0}});var S=m(v,2),w=d(S);o(_),h(()=>a(w,`Shipping: ${l(s)??`not chosen`??``}`)),t(e,_),b()}var O=r(`<div class="flex flex-col items-center gap-3"><div class="flex flex-wrap justify-center gap-2"><!> <!> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`);function k(e,r){u(r,!0);let i=C(),s=p(`Quarterly plan`),c=p(``);async function _(){let e=await i.confirm({icon:w,title:`Delete project?`,message:`${l(s)} and its tasks will be deleted for everyone.`,acceptText:`Delete`});f(c,e?`Deleted ${l(s)}`:`Kept`,!0)}async function v(){let e=await i.prompt({title:`Rename project`,message:`Name`,input:{value:l(s),required:!0},acceptText:`Rename`});e&&f(s,e,!0)}async function S(){await i.alert({title:`Link copied`,message:`Anyone with the link can view this project.`}),f(c,`Shared`)}var T=O(),E=g(T),D=g(E);x(D,{variant:`tonal`,onclick:v,children:(e,r)=>{y();var i=n(`Rename`);t(e,i)},$$slots:{default:!0}});var k=m(D,2);x(k,{variant:`tonal`,onclick:S,children:(e,r)=>{y();var i=n(`Share`);t(e,i)},$$slots:{default:!0}});var A=m(k,2);x(A,{variant:`tonal`,color:`error`,onclick:_,children:(e,r)=>{y();var i=n(`Delete`);t(e,i)},$$slots:{default:!0}}),o(E);var j=m(E,2),M=d(j);o(T),h(()=>a(M,`Project: ${l(s)??``}${(l(c)&&` · ${l(c)}`)??``}`)),t(e,T),b()}var A=r(`<!> <!>`,1),j=r(`<form><label class="flex flex-col gap-1">Name <!></label></form>`),M=r(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!> <!>`,1);function N(e){let r=c(),u=p(!1),b=p(!1),C=p(`Ada Lovelace`),w=p(``);var E=M(),D=v(E),O=g(D);x(O,{variant:`tonal`,onclick:()=>{f(w,l(C),!0),f(u,!0)},children:(e,r)=>{y();var i=n(`Edit profile`);t(e,i)},$$slots:{default:!0}});var k=m(O,2),N=d(k);o(D);var P=m(D,2);S(P,{title:`Edit profile`,get open(){return l(u)},set open(e){f(u,e,!0)},actions:e=>{var i=A(),a=v(i);x(a,{variant:`plain`,onclick:()=>{l(w)===l(C)?f(u,!1):f(b,!0)},children:(e,r)=>{y();var i=n(`Cancel`);t(e,i)},$$slots:{default:!0}});var o=m(a,2);x(o,{type:`submit`,get form(){return`${r}-form`},variant:`filled`,children:(e,r)=>{y();var i=n(`Save`);t(e,i)},$$slots:{default:!0}}),t(e,i)},children:(e,n)=>{var a=j(),s=g(a),c=m(g(s));T(c,{required:!0,get value(){return l(w)},set value(e){f(w,e,!0)}}),o(s),o(a),h(()=>_(a,`id`,`${r}-form`)),i(`submit`,a,e=>{e.preventDefault(),f(C,l(w),!0),f(u,!1)}),t(e,a)},$$slots:{actions:!0,default:!0}});var F=m(P,2);S(F,{title:`Discard changes?`,onSelect:e=>{e&&f(u,!1)},get open(){return l(b)},set open(e){f(b,e,!0)},actions:(e,r=s)=>{var i=A(),a=v(i);x(a,{variant:`plain`,onclick:()=>r()(!1),children:(e,r)=>{y();var i=n(`Keep editing`);t(e,i)},$$slots:{default:!0}});var o=m(a,2);x(o,{variant:`filled`,onclick:()=>r()(!0),children:(e,r)=>{y();var i=n(`Discard`);t(e,i)},$$slots:{default:!0}}),t(e,i)},children:(e,r)=>{y();var i=n(`Your edits to the profile will be lost.`);t(e,i)},$$slots:{actions:!0,default:!0}}),h(()=>a(N,`Name: ${l(C)??``}`)),t(e,E)}var P=`<script lang="ts">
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