import{n as e}from"./XKyaHtl9.js";import{E as t,F as n,K as r,Q as i,St as a,U as o,V as s,Y as c,ct as l,dt as u,ft as d,lt as f,ot as p,rt as m,ut as h,xt as g}from"./DE1w6tlj.js";import{n as _}from"./CRQpPrUW.js";import{t as v}from"./B9HY1669.js";import{t as y}from"./DZZexI44.js";var b=o(`<form class="flex w-full max-w-md flex-col gap-3"><!> <div class="flex flex-wrap gap-2" aria-label="Recipients" role="group"></div> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function x(e){let o=h([`ada@example.com`,`grace@example.com`]),x=d(``),S=d(``);function C(e){e.key===`Enter`&&i(x).trim()&&(e.preventDefault(),o.push(i(x).trim()),u(x,``))}var w=b(),T=p(w);y(T,{placeholder:`Add a recipient and press Enter`,"aria-label":`Add a recipient`,onkeydown:C,get value(){return i(x)},set value(e){u(x,e,!0)}});var E=f(T,2);t(E,20,()=>o,e=>e,(e,t)=>{v(e,{variant:`tonal`,color:`secondary`,shape:`full`,onDelete:()=>o.splice(o.indexOf(t),1),children:(e,i)=>{g();var a=r();m(()=>n(a,t)),s(e,a)},$$slots:{default:!0}})}),a(E);var D=f(E,2);_(D,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,t)=>{g();var n=r(`Send`);s(e,n)},$$slots:{default:!0}});var O=f(D,2),k=l(O,!0);a(w),m(()=>n(k,i(S)||`Not sent yet`)),c(`submit`,w,e=>{e.preventDefault(),u(S,`Sent to ${o.length}`)}),s(e,w)}var S=o(`<div class="flex flex-wrap gap-2"><!> <!> <!></div>`);function C(e){var t=S(),n=p(t);v(n,{color:`tertiary`,title:`Due this week`,children:(e,t)=>{g();var n=r(`Urgent`);s(e,n)},$$slots:{default:!0}});var i=f(n,2);v(i,{color:`secondary`,title:`Owned by the design team`,children:(e,t)=>{g();var n=r(`Design`);s(e,n)},$$slots:{default:!0}});var o=f(i,2);v(o,{variant:`outlined`,title:`Waiting on review`,children:(e,t)=>{g();var n=r(`In review`);s(e,n)},$$slots:{default:!0}}),a(t),s(e,t)}var w=`<script lang="ts">
  import { Button, Chip, Input } from "#lib/index.js";

  let recipients = $state(["ada@example.com", "grace@example.com"]);
  let draft = $state("");
  let sent = $state("");

  function add(event: KeyboardEvent) {
    if (event.key === "Enter" && draft.trim()) {
      event.preventDefault();
      recipients.push(draft.trim());
      draft = "";
    }
  }
<\/script>

<form
  class="flex w-full max-w-md flex-col gap-3"
  onsubmit={(event) => {
    event.preventDefault();
    sent = \`Sent to \${recipients.length}\`;
  }}
>
  <Input
    bind:value={draft}
    placeholder="Add a recipient and press Enter"
    aria-label="Add a recipient"
    onkeydown={add}
  />
  <div class="flex flex-wrap gap-2" aria-label="Recipients" role="group">
    {#each recipients as recipient (recipient)}
      <Chip
        variant="tonal"
        color="secondary"
        shape="full"
        onDelete={() => recipients.splice(recipients.indexOf(recipient), 1)}
      >
        {recipient}
      </Chip>
    {/each}
  </div>
  <Button type="submit" variant="filled" class="self-start">Send</Button>
  <p class="text-sm" aria-live="polite">{sent || "Not sent yet"}</p>
</form>
`,T=`<script lang="ts">
  import { Chip } from "#lib/index.js";
<\/script>

<div class="flex flex-wrap gap-2">
  <Chip color="tertiary" title="Due this week">Urgent</Chip>
  <Chip color="secondary" title="Owned by the design team">Design</Chip>
  <Chip variant="outlined" title="Waiting on review">In review</Chip>
</div>
`,E=e({docs:()=>D}),D={intro:`Chips show short pieces of information, like tags or the recipients of a message. They can be clicked, removed, or both.`,examples:[{title:`Recipients`,description:`Removable chips work inside forms without submitting them. Each remove button is named after its chip, and Backspace or Delete removes a focused chip.`,source:w,component:x},{title:`Tags`,description:"Without `onClick` or `onDelete`, a chip is plain text and stays out of the tab order. A `title` adds a hover hint.",source:T,component:C}],accessibility:["With `onClick`, the label is a native `<button>`; without it, the label is text.",'The remove button is named "Remove" plus the chip\'s label, like "Remove ada@example.com", and is at least 24 pixels square from the `sm` size up.',"Backspace or Delete on a focused chip calls `onDelete`.",'Chip\'s buttons have `type="button"`, so they never submit a form.'],api:[{rows:[{name:`onClick`,type:`(event: MouseEvent | KeyboardEvent) => void`,description:`Makes the label a button that calls this.`},{name:`onDelete`,type:`(event: MouseEvent | KeyboardEvent) => void`,description:`Adds a remove button, and Backspace or Delete on the focused chip, that call this.`},{name:`title`,type:`string`,description:`A hover hint for the label.`},{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,default:`"filled"`,description:`How much attention the chip draws.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color the chip uses.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"sm"`,description:`Corner rounding.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:"Text size and padding. The remove button grows with it, and is 24 pixels or larger from `sm` up."},{name:`el`,type:`HTMLElement`,description:"Bindable. The chip's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the chip. Your classes override the chip's.`},{name:`children`,type:`Snippet`,description:`The label.`}],note:"Every other attribute, event handler and attachment passes through to the chip's `<div>`. A native `onclick` there fires for the whole chip, including its remove button; use `onClick` for the chip's own action."}]};export{E as n,D as t};