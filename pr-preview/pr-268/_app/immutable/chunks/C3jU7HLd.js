import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,J as i,P as a,St as o,T as s,Z as c,ct as l,dt as u,ft as d,lt as f,nt as p,ot as m,ut as h,xt as g}from"./D64341MQ.js";import{n as _}from"./Cu2MsOBp.js";import{t as v}from"./BKwS8jeb.js";import{t as y}from"./COJO1MXQ.js";var b=r(`<form class="flex w-full max-w-md flex-col gap-3"><!> <div class="flex flex-wrap gap-2" aria-label="Recipients" role="group"></div> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function x(e){let r=h([`ada@example.com`,`grace@example.com`]),x=d(``),S=d(``);function C(e){e.key===`Enter`&&c(x).trim()&&(e.preventDefault(),r.push(c(x).trim()),u(x,``))}var w=b(),T=m(w);y(T,{placeholder:`Add a recipient and press Enter`,"aria-label":`Add a recipient`,onkeydown:C,get value(){return c(x)},set value(e){u(x,e,!0)}});var E=f(T,2);s(E,20,()=>r,e=>e,(e,i)=>{v(e,{variant:`tonal`,color:`secondary`,shape:`full`,onDelete:()=>r.splice(r.indexOf(i),1),children:(e,r)=>{g();var o=n();p(()=>a(o,i)),t(e,o)},$$slots:{default:!0}})}),o(E);var D=f(E,2);_(D,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,r)=>{g();var i=n(`Send`);t(e,i)},$$slots:{default:!0}});var O=f(D,2),k=l(O,!0);o(w),p(()=>a(k,c(S)||`Not sent yet`)),i(`submit`,w,e=>{e.preventDefault(),u(S,`Sent to ${r.length}`)}),t(e,w)}var S=r(`<div class="flex flex-wrap gap-2"><!> <!> <!></div>`);function C(e){var r=S(),i=m(r);v(i,{color:`tertiary`,title:`Due this week`,children:(e,r)=>{g();var i=n(`Urgent`);t(e,i)},$$slots:{default:!0}});var a=f(i,2);v(a,{color:`secondary`,title:`Owned by the design team`,children:(e,r)=>{g();var i=n(`Design`);t(e,i)},$$slots:{default:!0}});var s=f(a,2);v(s,{variant:`outlined`,title:`Waiting on review`,children:(e,r)=>{g();var i=n(`In review`);t(e,i)},$$slots:{default:!0}}),o(r),t(e,r)}var w=`<script lang="ts">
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