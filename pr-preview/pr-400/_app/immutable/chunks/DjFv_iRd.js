import{n as e}from"./BLXQ4ufn.js";import{$ as C,B as n,Ct as r,Et as i,I as a,N,Q as s,R as c,Tt as l,V as u,W as d,Z as h,bt as p,et as m,f,ft as g,lt as _,nt as v,pt as y,yt as b}from"./5qOUCoW0.js";import{n as x}from"./CDzUtwvK.js";import{n as S}from"./CsB5Txxp.js";import{t}from"./CyUGT6qP.js";import{t as w}from"./DwuC6IZ3.js";import{t as T}from"./CAZSoQnN.js";var E=c(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),D=c(`<div class="flex flex-col items-center gap-3"><div class="flex flex-wrap justify-center gap-2"><!> <!> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`),O=c(`<!> <!>`,1),k=c(`<form><label class="flex flex-col gap-1">Name <!></label></form>`),A=c(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!> <!>`,1),j=e({docs:()=>M}),M={intro:"Dialogs ask a question or confirm an action before the page continues. Each has a title, a message and a row of actions. Call `getDialogs()` for an alert, a confirmation or a prompt, or render a `Dialog` for anything else.",examples:[{title:`Alert, confirm and prompt`,description:"Put `<DialogProvider>` around your app once, in the root `+layout.svelte`. Then `getDialogs()` returns `alert`, `confirm` and `prompt`, which work like the browser's own and return a promise with the answer.",source:`<script lang="ts">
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
`,component:function(e,n){p(n,!0);let r=S(),s=y(`Quarterly plan`),c=y(``);var d=D(),f=h(d),w=h(f);x(w,{variant:`tonal`,onclick:async function(){let e=await r.prompt({title:`Rename project`,message:`Name`,input:{value:v(s),required:!0},acceptText:`Rename`});e&&g(s,e,!0)},children:(e,C)=>{l();var n=u(`Rename`);a(e,n)},$$slots:{default:!0}});var T=m(w,2);x(T,{variant:`tonal`,onclick:async function(){await r.alert({title:`Link copied`,message:`Anyone with the link can view this project.`}),g(c,`Shared`)},children:(e,C)=>{l();var n=u(`Share`);a(e,n)},$$slots:{default:!0}});var E=m(T,2);x(E,{variant:`tonal`,color:`error`,onclick:async function(){let e=await r.confirm({icon:t,title:`Delete project?`,message:`${v(s)} and its tasks will be deleted for everyone.`,acceptText:`Delete`});g(c,e?`Deleted ${v(s)}`:`Kept`,!0)},children:(e,C)=>{l();var n=u(`Delete`);a(e,n)},$$slots:{default:!0}}),i(f);var O=m(f,2),k=C(O);i(d),_(()=>N(k,`Project: ${v(s)??``}${(v(c)&&` · ${v(c)}`)??``}`)),a(e,d),b()}},{title:`Choose between options`,description:"`show` takes any list of actions and resolves with the value of the one chosen, or `undefined` if the dialog is dismissed.",source:`<script lang="ts">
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
`,component:function(e,n){p(n,!0);let r=S(),s=y(void 0);var c=E(),d=h(c);x(d,{variant:`tonal`,onclick:async function(){g(s,await r.show({title:`Choose shipping`,message:`Standard arrives in 5–7 days. Express arrives tomorrow.`,actions:[{text:`Standard`,value:`standard`,variant:`plain`},{text:`Express`,value:`express`,variant:`filled`,default:!0}]}),!0)},children:(e,C)=>{l();var n=u(`Ship order`);a(e,n)},$$slots:{default:!0}});var f=m(d,2),t=C(f);i(c),_(()=>N(t,`Shipping: ${v(s)??`not chosen`}`)),a(e,c),b()}},{title:`Dialog with a form`,description:"A `Dialog` can hold a form, with its submit button among the actions. Here, cancelling with unsaved changes asks for confirmation in a second dialog on top of the first.",source:`<script lang="ts">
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
`,component:function(e){let c=n(),p=y(!1),b=y(!1),S=y(`Ada Lovelace`),t=y(``);var E=A(),D=s(E),j=h(D);x(j,{variant:`tonal`,onclick:()=>{g(t,v(S),!0),g(p,!0)},children:(e,C)=>{l();var n=u(`Edit profile`);a(e,n)},$$slots:{default:!0}});var M=m(j,2),o=C(M);i(D);var P=m(D,2);w(P,{title:`Edit profile`,get open(){return v(p)},set open(e){g(p,e,!0)},actions:e=>{var C=O(),n=s(C);x(n,{variant:`plain`,onclick:()=>{v(t)===v(S)?g(p,!1):g(b,!0)},children:(e,C)=>{l();var n=u(`Cancel`);a(e,n)},$$slots:{default:!0}});var r=m(n,2);x(r,{type:`submit`,get form(){return`${c}-form`},variant:`filled`,children:(e,C)=>{l();var n=u(`Save`);a(e,n)},$$slots:{default:!0}}),a(e,C)},children:(e,C)=>{var n=k(),r=h(n),N=m(h(r));T(N,{required:!0,get value(){return v(t)},set value(e){g(t,e,!0)}}),i(r),i(n),_(()=>f(n,`id`,`${c}-form`)),d(`submit`,n,e=>{e.preventDefault(),g(S,v(t),!0),g(p,!1)}),a(e,n)},$$slots:{actions:!0,default:!0}});var F=m(P,2);w(F,{title:`Discard changes?`,onSelect:e=>{e&&g(p,!1)},get open(){return v(b)},set open(e){g(b,e,!0)},actions:(e,C=r)=>{var n=O(),i=s(n);x(i,{variant:`plain`,onclick:()=>C()(!1),children:(e,C)=>{l();var n=u(`Keep editing`);a(e,n)},$$slots:{default:!0}});var N=m(i,2);x(N,{variant:`filled`,onclick:()=>C()(!0),children:(e,C)=>{l();var n=u(`Discard`);a(e,n)},$$slots:{default:!0}}),a(e,n)},children:(e,C)=>{l();var n=u(`Your edits to the profile will be lost.`);a(e,n)},$$slots:{actions:!0,default:!0}}),_(()=>N(o,`Name: ${v(S)??``}`)),a(e,E)}}],accessibility:["The `title` renders as a heading and names the dialog. Give a dialog without a title an `aria-label`. Alerts, confirmations and prompts also use their message as the description.",`Focus moves to the action marked as the default, or the first field or action, and returns to the button that opened the dialog when it closes, even when dialogs close together.`,"Escape, a click on the backdrop, and Android's back gesture dismiss a dialog: `onSelect` gets `undefined`, `confirm` resolves `false`, and `prompt` resolves `undefined`.","A prompt's field is a form: Enter submits it, and its validation, like `required`, applies.",`Dialog is built on Modal, so the page behind it is inert and nothing animates when reduced motion is requested.`],api:[{name:`Dialog`,rows:[{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the dialog is showing.`},{name:`title`,type:`string`,description:`The heading, which also names the dialog.`},{name:`icon`,type:`LucideIcon`,description:`An icon above the title, which centers the title.`},{name:`actions`,type:`Snippet<[select: (value: T | undefined) => void]>`,description:`The buttons along the bottom. Call select to close the dialog with a value.`},{name:`onSelect`,type:`(value: T | undefined) => void`,description:`Called when the dialog closes through select, or with undefined when it's dismissed.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xl"`,description:`The corner radius.`},{name:`el`,type:`HTMLDialogElement`,description:"Bindable. The `<dialog>`."},{name:`children`,type:`Snippet`,description:`The message or other content.`}],note:"Every other Modal prop, attribute and event handler passes through to the `<dialog>`."},{name:`getDialogs()`,description:"Each method takes an `icon`, a `title` and a `message` (a string or snippet), plus the options below. A request made while a dialog is showing waits for it to close.",rows:[{name:`alert`,type:`({ acceptText? }) => Promise<void>`,description:`Shows a message with an OK button.`},{name:`confirm`,type:`({ cancelText?, acceptText? }) => Promise<boolean>`,description:`Asks to go ahead. Resolves true for OK, false for Cancel or dismissal.`},{name:`prompt`,type:`({ input?, cancelText?, acceptText? }) => Promise<string | undefined>`,description:`Asks for a value. input takes Input props, like value, type and required. Resolves undefined when cancelled.`},{name:`show`,type:`<T>({ actions: DialogAction<T>[] }) => Promise<T | undefined>`,description:`Offers any actions, each { text, value, default?, variant?, color?, shape? }. default gives it focus.`}]}]};export{j as n,M as t};