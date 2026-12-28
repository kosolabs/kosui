import{n as e}from"./BLXQ4ufn.js";import{Dt as v,Et as _,G as r,H as i,L as a,P as o,Q as s,et as c,mt as l,nt as u,pt as d,rt as f,tt as p,ut as m,w,z as g}from"./Cbzvd-rd.js";import{n}from"./B8bGonwP.js";import{t}from"./BJtXEY8W.js";import{t as y}from"./D6843b9G.js";var b=g(`<form class="flex w-full max-w-md flex-col gap-3"><!> <div class="flex flex-wrap gap-2" aria-label="Recipients" role="group"></div> <!> <p class="text-sm" aria-live="polite"> </p></form>`),x=g(`<div class="flex flex-wrap gap-2"><!> <!> <!></div>`),S=e({docs:()=>C}),C={intro:`Chips show short pieces of information, like tags or the recipients of a message. They can be clicked, removed, or both.`,examples:[{title:`Recipients`,description:`Removable chips work inside forms without submitting them. Each remove button is named after its chip, and Backspace or Delete removes a focused chip.`,source:`<script lang="ts">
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
`,component:function(e){let g=u([`ada@example.com`,`grace@example.com`]),x=l(``),S=l(``);var C=b(),h=s(C);y(h,{placeholder:`Add a recipient and press Enter`,"aria-label":`Add a recipient`,onkeydown:function(e){e.key===`Enter`&&f(x).trim()&&(e.preventDefault(),g.push(f(x).trim()),d(x,``))},get value(){return f(x)},set value(e){d(x,e,!0)}});var T=p(h,2);w(T,20,()=>g,e=>e,(e,v)=>{t(e,{variant:`tonal`,color:`secondary`,shape:`full`,onDelete:()=>g.splice(g.indexOf(v),1),children:(e,r)=>{_();var s=i();m(()=>o(s,v)),a(e,s)},$$slots:{default:!0}})}),v(T);var E=p(T,2);n(E,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,v)=>{_();var r=i(`Send`);a(e,r)},$$slots:{default:!0}});var D=p(E,2),O=c(D,!0);v(C),m(()=>o(O,f(S)||`Not sent yet`)),r(`submit`,C,e=>{e.preventDefault(),d(S,`Sent to ${g.length}`)}),a(e,C)}},{title:`Tags`,description:"Without `onClick` or `onDelete`, a chip is plain text and stays out of the tab order. A `title` adds a hover hint.",source:`<script lang="ts">
  import { Chip } from "#lib/index.js";
<\/script>

<div class="flex flex-wrap gap-2">
  <Chip color="tertiary" title="Due this week">Urgent</Chip>
  <Chip color="secondary" title="Owned by the design team">Design</Chip>
  <Chip variant="outlined" title="Waiting on review">In review</Chip>
</div>
`,component:function(e){var r=x(),o=s(r);t(o,{color:`tertiary`,title:`Due this week`,children:(e,v)=>{_();var r=i(`Urgent`);a(e,r)},$$slots:{default:!0}});var c=p(o,2);t(c,{color:`secondary`,title:`Owned by the design team`,children:(e,v)=>{_();var r=i(`Design`);a(e,r)},$$slots:{default:!0}});var l=p(c,2);t(l,{variant:`outlined`,title:`Waiting on review`,children:(e,v)=>{_();var r=i(`In review`);a(e,r)},$$slots:{default:!0}}),v(r),a(e,r)}}],accessibility:["With `onClick`, the label is a native `<button>`; without it, the label is text.",`The remove button is named "Remove" plus the chip's label, like "Remove ada@example.com", and is at least 24 pixels square.`,"Backspace or Delete on a focused chip calls `onDelete`.",'Chip\'s buttons have `type="button"`, so they never submit a form.'],api:[{rows:[{name:`onClick`,type:`(event: MouseEvent | KeyboardEvent) => void`,description:`Makes the label a button that calls this.`},{name:`onDelete`,type:`(event: MouseEvent | KeyboardEvent) => void`,description:`Adds a remove button, and Backspace or Delete on the focused chip, that call this.`},{name:`title`,type:`string`,description:`A hover hint for the label.`},{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,default:`"outlined"`,description:`How much attention the chip draws.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:`The theme color the chip uses. Without one, each variant takes Material 3's color for it, as on Button.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"sm"`,description:`Corner rounding.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"xs"`,description:`The row height: 32, 40, 48, 56 or 64 pixels. The remove button grows with it.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The chip's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the chip. Your classes override the chip's.`},{name:`children`,type:`Snippet`,description:`The label.`}],note:"Every other attribute, event handler and attachment passes through to the chip's `<div>`. A native `onclick` there fires for the whole chip, including its remove button; use `onClick` for the chip's own action."}]};export{S as n,C as t};