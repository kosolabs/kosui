import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,Et as i,F as a,H as o,K as s,R as c,U as l,bt as u,dt as d,et as f,ht as p,it as m,mt as h,nt as g,p as _,tt as v,wt as y,xt as b}from"./DaaopOMg.js";import{n as x}from"./Dtu5FW1l.js";import{n as S}from"./DmhMNpdu.js";import{t as C}from"./CdvvK-28.js";import{t as w}from"./BrlvnwtV.js";import{t as T}from"./Dfc5kBs3.js";var E=n(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`);function D(e,n){b(n,!0);let o=S(),s=p(void 0);async function f(){h(s,await o.show({title:`Choose shipping`,message:`Standard arrives in 5–7 days. Express arrives tomorrow.`,actions:[{text:`Standard`,value:`standard`,variant:`plain`},{text:`Express`,value:`express`,variant:`filled`,default:!0}]}),!0)}var _=E(),y=t(_);x(y,{variant:`tonal`,onclick:f,children:(e,t)=>{i();var n=l(`Ship order`);c(e,n)},$$slots:{default:!0}});var C=g(y,2),w=v(C);r(_),d(()=>a(w,`Shipping: ${m(s)??`not chosen`??``}`)),c(e,_),u()}var O=n(`<div class="flex flex-col items-center gap-3"><div class="flex flex-wrap justify-center gap-2"><!> <!> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`);function k(e,n){b(n,!0);let o=S(),s=p(`Quarterly plan`),f=p(``);async function _(){let e=await o.confirm({icon:C,title:`Delete project?`,message:`${m(s)} and its tasks will be deleted for everyone.`,acceptText:`Delete`});h(f,e?`Deleted ${m(s)}`:`Kept`,!0)}async function y(){let e=await o.prompt({title:`Rename project`,message:`Name`,input:{value:m(s),required:!0},acceptText:`Rename`});e&&h(s,e,!0)}async function w(){await o.alert({title:`Link copied`,message:`Anyone with the link can view this project.`}),h(f,`Shared`)}var T=O(),E=t(T),D=t(E);x(D,{variant:`tonal`,onclick:y,children:(e,t)=>{i();var n=l(`Rename`);c(e,n)},$$slots:{default:!0}});var k=g(D,2);x(k,{variant:`tonal`,onclick:w,children:(e,t)=>{i();var n=l(`Share`);c(e,n)},$$slots:{default:!0}});var A=g(k,2);x(A,{variant:`tonal`,color:`error`,onclick:_,children:(e,t)=>{i();var n=l(`Delete`);c(e,n)},$$slots:{default:!0}}),r(E);var j=g(E,2),M=v(j);r(T),d(()=>a(M,`Project: ${m(s)??``}${(m(f)&&` · ${m(f)}`)??``}`)),c(e,T),u()}var A=n(`<!> <!>`,1),j=n(`<form><label class="flex flex-col gap-1">Name <!></label></form>`),M=n(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!> <!>`,1);function N(e){let n=o(),u=p(!1),b=p(!1),S=p(`Ada Lovelace`),C=p(``);var E=M(),D=f(E),O=t(D);x(O,{variant:`tonal`,onclick:()=>{h(C,m(S),!0),h(u,!0)},children:(e,t)=>{i();var n=l(`Edit profile`);c(e,n)},$$slots:{default:!0}});var k=g(O,2),N=v(k);r(D);var P=g(D,2);w(P,{title:`Edit profile`,get open(){return m(u)},set open(e){h(u,e,!0)},actions:e=>{var t=A(),r=f(t);x(r,{variant:`plain`,onclick:()=>{m(C)===m(S)?h(u,!1):h(b,!0)},children:(e,t)=>{i();var n=l(`Cancel`);c(e,n)},$$slots:{default:!0}});var a=g(r,2);x(a,{type:`submit`,get form(){return`${n}-form`},variant:`filled`,children:(e,t)=>{i();var n=l(`Save`);c(e,n)},$$slots:{default:!0}}),c(e,t)},children:(e,i)=>{var a=j(),o=t(a),l=g(t(o));T(l,{required:!0,get value(){return m(C)},set value(e){h(C,e,!0)}}),r(o),r(a),d(()=>_(a,`id`,`${n}-form`)),s(`submit`,a,e=>{e.preventDefault(),h(S,m(C),!0),h(u,!1)}),c(e,a)},$$slots:{actions:!0,default:!0}});var F=g(P,2);w(F,{title:`Discard changes?`,onSelect:e=>{e&&h(u,!1)},get open(){return m(b)},set open(e){h(b,e,!0)},actions:(e,t=y)=>{var n=A(),r=f(n);x(r,{variant:`plain`,onclick:()=>t()(!1),children:(e,t)=>{i();var n=l(`Keep editing`);c(e,n)},$$slots:{default:!0}});var a=g(r,2);x(a,{variant:`filled`,onclick:()=>t()(!0),children:(e,t)=>{i();var n=l(`Discard`);c(e,n)},$$slots:{default:!0}}),c(e,n)},children:(e,t)=>{i();var n=l(`Your edits to the profile will be lost.`);c(e,n)},$$slots:{actions:!0,default:!0}}),d(()=>a(N,`Name: ${m(S)??``}`)),c(e,E)}var P=`<script lang="ts">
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