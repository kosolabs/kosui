import{n as e}from"./BLXQ4ufn.js";import{$ as v,C,Et as r,I as i,N as a,R as o,Tt as s,V as c,W as l,Z as u,et as d,ft as f,lt as p,nt as m,pt as h,tt as g}from"./5qOUCoW0.js";import{n}from"./CDzUtwvK.js";import{t}from"./asIcM5Z4.js";import{t as y}from"./CAZSoQnN.js";var b=o(`<form class="flex w-full max-w-md flex-col gap-3"><!> <div class="flex flex-wrap gap-2" aria-label="Recipients" role="group"></div> <!> <p class="text-sm" aria-live="polite"> </p></form>`),x=o(`<div class="flex flex-wrap gap-2"><!> <!> <!></div>`),S=e({docs:()=>_}),_={intro:`Chips show short pieces of information, like tags or the recipients of a message. They can be clicked, removed, or both.`,examples:[{title:`Recipients`,description:`Removable chips work inside forms without submitting them. Each remove button is named after its chip, and Backspace or Delete removes a focused chip.`,source:`<script lang="ts">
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
`,component:function(e){let o=g([`ada@example.com`,`grace@example.com`]),x=h(``),S=h(``);var _=b(),w=u(_);y(w,{placeholder:`Add a recipient and press Enter`,"aria-label":`Add a recipient`,onkeydown:function(e){e.key===`Enter`&&m(x).trim()&&(e.preventDefault(),o.push(m(x).trim()),f(x,``))},get value(){return m(x)},set value(e){f(x,e,!0)}});var T=d(w,2);C(T,20,()=>o,e=>e,(e,v)=>{t(e,{variant:`tonal`,color:`secondary`,shape:`full`,onDelete:()=>o.splice(o.indexOf(v),1),children:(e,C)=>{s();var r=c();p(()=>a(r,v)),i(e,r)},$$slots:{default:!0}})}),r(T);var E=d(T,2);n(E,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,v)=>{s();var C=c(`Send`);i(e,C)},$$slots:{default:!0}});var D=d(E,2),O=v(D,!0);r(_),p(()=>a(O,m(S)||`Not sent yet`)),l(`submit`,_,e=>{e.preventDefault(),f(S,`Sent to ${o.length}`)}),i(e,_)}},{title:`Tags`,description:"Without `onClick` or `onDelete`, a chip is plain text and stays out of the tab order. A `title` adds a hover hint.",source:`<script lang="ts">
  import { Chip } from "#lib/index.js";
<\/script>

<div class="flex flex-wrap gap-2">
  <Chip color="tertiary" title="Due this week">Urgent</Chip>
  <Chip color="secondary" title="Owned by the design team">Design</Chip>
  <Chip variant="outlined" title="Waiting on review">In review</Chip>
</div>
`,component:function(e){var v=x(),C=u(v);t(C,{color:`tertiary`,title:`Due this week`,children:(e,v)=>{s();var C=c(`Urgent`);i(e,C)},$$slots:{default:!0}});var a=d(C,2);t(a,{color:`secondary`,title:`Owned by the design team`,children:(e,v)=>{s();var C=c(`Design`);i(e,C)},$$slots:{default:!0}});var o=d(a,2);t(o,{variant:`outlined`,title:`Waiting on review`,children:(e,v)=>{s();var C=c(`In review`);i(e,C)},$$slots:{default:!0}}),r(v),i(e,v)}}],accessibility:["With `onClick`, the label is a native `<button>`; without it, the label is text.",`The remove button is named "Remove" plus the chip's label, like "Remove ada@example.com", and is at least 24 pixels square.`,"Backspace or Delete on a focused chip calls `onDelete`.",'Chip\'s buttons have `type="button"`, so they never submit a form.'],api:[{rows:[{name:`onClick`,type:`(event: MouseEvent | KeyboardEvent) => void`,description:`Makes the label a button that calls this.`},{name:`onDelete`,type:`(event: MouseEvent | KeyboardEvent) => void`,description:`Adds a remove button, and Backspace or Delete on the focused chip, that call this.`},{name:`title`,type:`string`,description:`A hover hint for the label.`},{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,default:`"outlined"`,description:`How much attention the chip draws.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:`The theme color the chip uses. Without one, each variant takes Material 3's color for it, as on Button.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"sm"`,description:`Corner rounding.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"xs"`,description:`The row height: 32, 40, 48, 56 or 64 pixels. The remove button grows with it.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The chip's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the chip. Your classes override the chip's.`},{name:`children`,type:`Snippet`,description:`The label.`}],note:"Every other attribute, event handler and attachment passes through to the chip's `<div>`. A native `onclick` there fires for the whole chip, including its remove button; use `onClick` for the chip's own action."}]};export{S as n,_ as t};