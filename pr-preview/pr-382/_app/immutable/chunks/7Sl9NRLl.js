import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,Et as i,F as a,K as o,R as s,U as c,dt as l,ht as u,it as d,mt as f,nt as p,rt as m,tt as h,w as g}from"./DaaopOMg.js";import{n as _}from"./Dtu5FW1l.js";import{t as v}from"./DGy9RDvu.js";import{t as y}from"./Dfc5kBs3.js";var b=n(`<form class="flex w-full max-w-md flex-col gap-3"><!> <div class="flex flex-wrap gap-2" aria-label="Recipients" role="group"></div> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function x(e){let n=m([`ada@example.com`,`grace@example.com`]),x=u(``),S=u(``);function C(e){e.key===`Enter`&&d(x).trim()&&(e.preventDefault(),n.push(d(x).trim()),f(x,``))}var w=b(),T=t(w);y(T,{placeholder:`Add a recipient and press Enter`,"aria-label":`Add a recipient`,onkeydown:C,get value(){return d(x)},set value(e){f(x,e,!0)}});var E=p(T,2);g(E,20,()=>n,e=>e,(e,t)=>{v(e,{variant:`tonal`,color:`secondary`,shape:`full`,onDelete:()=>n.splice(n.indexOf(t),1),children:(e,n)=>{i();var r=c();l(()=>a(r,t)),s(e,r)},$$slots:{default:!0}})}),r(E);var D=p(E,2);_(D,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,t)=>{i();var n=c(`Send`);s(e,n)},$$slots:{default:!0}});var O=p(D,2),k=h(O,!0);r(w),l(()=>a(k,d(S)||`Not sent yet`)),o(`submit`,w,e=>{e.preventDefault(),f(S,`Sent to ${n.length}`)}),s(e,w)}var S=n(`<div class="flex flex-wrap gap-2"><!> <!> <!></div>`);function C(e){var n=S(),a=t(n);v(a,{color:`tertiary`,title:`Due this week`,children:(e,t)=>{i();var n=c(`Urgent`);s(e,n)},$$slots:{default:!0}});var o=p(a,2);v(o,{color:`secondary`,title:`Owned by the design team`,children:(e,t)=>{i();var n=c(`Design`);s(e,n)},$$slots:{default:!0}});var l=p(o,2);v(l,{variant:`outlined`,title:`Waiting on review`,children:(e,t)=>{i();var n=c(`In review`);s(e,n)},$$slots:{default:!0}}),r(n),s(e,n)}var w=`<script lang="ts">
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
`,E=e({docs:()=>D}),D={intro:`Chips show short pieces of information, like tags or the recipients of a message. They can be clicked, removed, or both.`,examples:[{title:`Recipients`,description:`Removable chips work inside forms without submitting them. Each remove button is named after its chip, and Backspace or Delete removes a focused chip.`,source:w,component:x},{title:`Tags`,description:"Without `onClick` or `onDelete`, a chip is plain text and stays out of the tab order. A `title` adds a hover hint.",source:T,component:C}],accessibility:["With `onClick`, the label is a native `<button>`; without it, the label is text.",`The remove button is named "Remove" plus the chip's label, like "Remove ada@example.com", and is at least 24 pixels square.`,"Backspace or Delete on a focused chip calls `onDelete`.",'Chip\'s buttons have `type="button"`, so they never submit a form.'],api:[{rows:[{name:`onClick`,type:`(event: MouseEvent | KeyboardEvent) => void`,description:`Makes the label a button that calls this.`},{name:`onDelete`,type:`(event: MouseEvent | KeyboardEvent) => void`,description:`Adds a remove button, and Backspace or Delete on the focused chip, that call this.`},{name:`title`,type:`string`,description:`A hover hint for the label.`},{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,default:`"outlined"`,description:`How much attention the chip draws.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:`The theme color the chip uses. Without one, each variant takes Material 3's color for it, as on Button.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"sm"`,description:`Corner rounding.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"xs"`,description:`The row height: 32, 40, 48, 56 or 64 pixels. The remove button grows with it.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The chip's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the chip. Your classes override the chip's.`},{name:`children`,type:`Snippet`,description:`The label.`}],note:"Every other attribute, event handler and attachment passes through to the chip's `<div>`. A native `onclick` there fires for the whole chip, including its remove button; use `onClick` for the chip's own action."}]};export{E as n,D as t};