import{n as e}from"./BLXQ4ufn.js";import{$ as t,Ct as n,Et as r,G as i,H as a,L as o,P as s,Q as c,Tt as l,V as u,bt as d,et as f,f as p,mt as m,pt as h,rt as g,tt as _,ut as v,yt as y,z as b}from"./ItJrAwJh.js";import{n as x}from"./axD4XGDC.js";import{n as S}from"./CvERnaxK.js";import{t as C}from"./CiaU3PNX.js";import{t as w}from"./BdwJmKHR.js";import{t as T}from"./BuCmo8Tb.js";var E=b(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),D=b(`<div class="flex flex-col items-center gap-3"><div class="flex flex-wrap justify-center gap-2"><!> <!> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`),O=b(`<!> <!>`,1),k=b(`<form><label class="flex flex-col gap-1">Name <!></label></form>`),A=b(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!> <!>`,1),j=e({docs:()=>M}),M={intro:"Dialogs ask a question or confirm an action before the page continues. Each has a title, a message and a row of actions. Call `getDialogs()` for an alert, a confirmation or a prompt, or render a `Dialog` for anything else.",examples:[{title:`Alert, confirm and prompt`,description:"Put `<DialogProvider>` around your app once, in the root `+layout.svelte`. Then `getDialogs()` returns `alert`, `confirm` and `prompt`, which work like the browser's own and return a promise with the answer.",source:`<script lang="ts">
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
`,component:function(e,t){d(t,!0);let n=S(),i=m(`Quarterly plan`),u=m(``);var p=D(),b=c(p),w=c(b);x(w,{variant:`tonal`,onclick:async function(){let e=await n.prompt({title:`Rename project`,message:`Name`,input:{value:g(i),required:!0},acceptText:`Rename`});e&&h(i,e,!0)},children:(e,t)=>{l();var n=a(`Rename`);o(e,n)},$$slots:{default:!0}});var T=_(w,2);x(T,{variant:`tonal`,onclick:async function(){await n.alert({title:`Link copied`,message:`Anyone with the link can view this project.`}),h(u,`Shared`)},children:(e,t)=>{l();var n=a(`Share`);o(e,n)},$$slots:{default:!0}});var E=_(T,2);x(E,{variant:`tonal`,color:`error`,onclick:async function(){let e=await n.confirm({icon:C,title:`Delete project?`,message:`${g(i)} and its tasks will be deleted for everyone.`,acceptText:`Delete`});h(u,e?`Deleted ${g(i)}`:`Kept`,!0)},children:(e,t)=>{l();var n=a(`Delete`);o(e,n)},$$slots:{default:!0}}),r(b);var O=_(b,2),k=f(O);r(p),v(()=>s(k,`Project: ${g(i)??``}${(g(u)&&` · ${g(u)}`)??``}`)),o(e,p),y()}},{title:`Choose between options`,description:"`show` takes any list of actions and resolves with the value of the one chosen, or `undefined` if the dialog is dismissed.",source:`<script lang="ts">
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
`,component:function(e,t){d(t,!0);let n=S(),i=m(void 0);var u=E(),p=c(u);x(p,{variant:`tonal`,onclick:async function(){h(i,await n.show({title:`Choose shipping`,message:`Standard arrives in 5–7 days. Express arrives tomorrow.`,actions:[{text:`Standard`,value:`standard`,variant:`plain`},{text:`Express`,value:`express`,variant:`filled`,default:!0}]}),!0)},children:(e,t)=>{l();var n=a(`Ship order`);o(e,n)},$$slots:{default:!0}});var b=_(p,2),C=f(b);r(u),v(()=>s(C,`Shipping: ${g(i)??`not chosen`??``}`)),o(e,u),y()}},{title:`Dialog with a form`,description:"A `Dialog` can hold a form, with its submit button among the actions. Here, cancelling with unsaved changes asks for confirmation in a second dialog on top of the first.",source:`<script lang="ts">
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
`,component:function(e){let d=u(),y=m(!1),b=m(!1),S=m(`Ada Lovelace`),C=m(``);var E=A(),D=t(E),j=c(D);x(j,{variant:`tonal`,onclick:()=>{h(C,g(S),!0),h(y,!0)},children:(e,t)=>{l();var n=a(`Edit profile`);o(e,n)},$$slots:{default:!0}});var M=_(j,2),N=f(M);r(D);var P=_(D,2);w(P,{title:`Edit profile`,get open(){return g(y)},set open(e){h(y,e,!0)},actions:e=>{var n=O(),r=t(n);x(r,{variant:`plain`,onclick:()=>{g(C)===g(S)?h(y,!1):h(b,!0)},children:(e,t)=>{l();var n=a(`Cancel`);o(e,n)},$$slots:{default:!0}});var i=_(r,2);x(i,{type:`submit`,get form(){return`${d}-form`},variant:`filled`,children:(e,t)=>{l();var n=a(`Save`);o(e,n)},$$slots:{default:!0}}),o(e,n)},children:(e,t)=>{var n=k(),a=c(n),s=_(c(a));T(s,{required:!0,get value(){return g(C)},set value(e){h(C,e,!0)}}),r(a),r(n),v(()=>p(n,`id`,`${d}-form`)),i(`submit`,n,e=>{e.preventDefault(),h(S,g(C),!0),h(y,!1)}),o(e,n)},$$slots:{actions:!0,default:!0}});var F=_(P,2);w(F,{title:`Discard changes?`,onSelect:e=>{e&&h(y,!1)},get open(){return g(b)},set open(e){h(b,e,!0)},actions:(e,r=n)=>{var i=O(),s=t(i);x(s,{variant:`plain`,onclick:()=>r()(!1),children:(e,t)=>{l();var n=a(`Keep editing`);o(e,n)},$$slots:{default:!0}});var c=_(s,2);x(c,{variant:`filled`,onclick:()=>r()(!0),children:(e,t)=>{l();var n=a(`Discard`);o(e,n)},$$slots:{default:!0}}),o(e,i)},children:(e,t)=>{l();var n=a(`Your edits to the profile will be lost.`);o(e,n)},$$slots:{actions:!0,default:!0}}),v(()=>s(N,`Name: ${g(S)??``}`)),o(e,E)}}],accessibility:["The `title` renders as a heading and names the dialog. Give a dialog without a title an `aria-label`. Alerts, confirmations and prompts also use their message as the description.",`Focus moves to the action marked as the default, or the first field or action, and returns to the button that opened the dialog when it closes, even when dialogs close together.`,"Escape, a click on the backdrop, and Android's back gesture dismiss a dialog: `onSelect` gets `undefined`, `confirm` resolves `false`, and `prompt` resolves `undefined`.","A prompt's field is a form: Enter submits it, and its validation, like `required`, applies.",`Dialog is built on Modal, so the page behind it is inert and nothing animates when reduced motion is requested.`],api:[{name:`Dialog`,rows:[{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the dialog is showing.`},{name:`title`,type:`string`,description:`The heading, which also names the dialog.`},{name:`icon`,type:`LucideIcon`,description:`An icon above the title, which centers the title.`},{name:`actions`,type:`Snippet<[select: (value: T | undefined) => void]>`,description:`The buttons along the bottom. Call select to close the dialog with a value.`},{name:`onSelect`,type:`(value: T | undefined) => void`,description:`Called when the dialog closes through select, or with undefined when it's dismissed.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xl"`,description:`The corner radius.`},{name:`el`,type:`HTMLDialogElement`,description:"Bindable. The `<dialog>`."},{name:`children`,type:`Snippet`,description:`The message or other content.`}],note:"Every other Modal prop, attribute and event handler passes through to the `<dialog>`."},{name:`getDialogs()`,description:"Each method takes an `icon`, a `title` and a `message` (a string or snippet), plus the options below. A request made while a dialog is showing waits for it to close.",rows:[{name:`alert`,type:`({ acceptText? }) => Promise<void>`,description:`Shows a message with an OK button.`},{name:`confirm`,type:`({ cancelText?, acceptText? }) => Promise<boolean>`,description:`Asks to go ahead. Resolves true for OK, false for Cancel or dismissal.`},{name:`prompt`,type:`({ input?, cancelText?, acceptText? }) => Promise<string | undefined>`,description:`Asks for a value. input takes Input props, like value, type and required. Resolves undefined when cancelled.`},{name:`show`,type:`<T>({ actions: DialogAction<T>[] }) => Promise<T | undefined>`,description:`Offers any actions, each { text, value, default?, variant?, color?, shape? }. default gives it focus.`}]}]};export{j as n,M as t};