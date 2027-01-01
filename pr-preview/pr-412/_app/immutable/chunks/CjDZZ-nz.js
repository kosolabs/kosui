import{n as e}from"./BLXQ4ufn.js";import{$ as v,B as _,C,K as i,Ot as a,P as o,R as s,U as c,dt as l,ht as u,it as d,kt as f,mt as p,nt as m,rt as h,tt as g}from"./DJf6i8BK.js";import{n}from"./_iRIJbyT.js";import{t}from"./Dc0eqt5d.js";import{t as y}from"./DZ_LKcNo.js";var b=_(`<form class="flex w-full max-w-md flex-col gap-3"><!> <div class="flex flex-wrap gap-2" aria-label="Recipients" role="group"></div> <!> <p class="text-sm" aria-live="polite"> </p></form>`),x=_(`<div class="flex flex-wrap gap-2"><!> <!> <!></div>`),S=e({docs:()=>r}),r={intro:`Chips show short pieces of information, like tags or the recipients of a message. They can be clicked, removed, or both.`,examples:[{title:`Recipients`,description:`Removable chips work inside forms without submitting them. Each remove button is named after its chip, and Backspace or Delete removes a focused chip.`,source:`<script lang="ts">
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
`,component:function(e){let _=h([`ada@example.com`,`grace@example.com`]),x=u(``),S=u(``);var r=b(),w=v(r);y(w,{placeholder:`Add a recipient and press Enter`,"aria-label":`Add a recipient`,onkeydown:function(e){e.key===`Enter`&&d(x).trim()&&(e.preventDefault(),_.push(d(x).trim()),p(x,``))},get value(){return d(x)},set value(e){p(x,e,!0)}});var T=m(w,2);C(T,20,()=>_,e=>e,(e,v)=>{t(e,{variant:`tonal`,color:`secondary`,shape:`full`,onDelete:()=>_.splice(_.indexOf(v),1),children:(e,_)=>{a();var C=c();l(()=>o(C,v)),s(e,C)},$$slots:{default:!0}})}),f(T);var E=m(T,2);n(E,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,v)=>{a();var _=c(`Send`);s(e,_)},$$slots:{default:!0}});var D=m(E,2),O=g(D,!0);f(r),l(()=>o(O,d(S)||`Not sent yet`)),i(`submit`,r,e=>{e.preventDefault(),p(S,`Sent to ${_.length}`)}),s(e,r)}},{title:`Tags`,description:"Without `onClick` or `onDelete`, a chip is plain text and stays out of the tab order. A `title` adds a hover hint.",source:`<script lang="ts">
  import { Chip } from "#lib/index.js";
<\/script>

<div class="flex flex-wrap gap-2">
  <Chip color="tertiary" title="Due this week">Urgent</Chip>
  <Chip color="secondary" title="Owned by the design team">Design</Chip>
  <Chip variant="outlined" title="Waiting on review">In review</Chip>
</div>
`,component:function(e){var _=x(),C=v(_);t(C,{color:`tertiary`,title:`Due this week`,children:(e,v)=>{a();var _=c(`Urgent`);s(e,_)},$$slots:{default:!0}});var i=m(C,2);t(i,{color:`secondary`,title:`Owned by the design team`,children:(e,v)=>{a();var _=c(`Design`);s(e,_)},$$slots:{default:!0}});var o=m(i,2);t(o,{variant:`outlined`,title:`Waiting on review`,children:(e,v)=>{a();var _=c(`In review`);s(e,_)},$$slots:{default:!0}}),f(_),s(e,_)}}],accessibility:["With `onClick`, the label is a native `<button>`; without it, the label is text.",`The remove button is named "Remove" plus the chip's label, like "Remove ada@example.com", and is at least 24 pixels square.`,"Backspace or Delete on a focused chip calls `onDelete`.",'Chip\'s buttons have `type="button"`, so they never submit a form.'],api:[{rows:[{name:`onClick`,type:`(event: MouseEvent | KeyboardEvent) => void`,description:`Makes the label a button that calls this.`},{name:`onDelete`,type:`(event: MouseEvent | KeyboardEvent) => void`,description:`Adds a remove button, and Backspace or Delete on the focused chip, that call this.`},{name:`title`,type:`string`,description:`A hover hint for the label.`},{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,default:`"outlined"`,description:`How much attention the chip draws.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:`The theme color the chip uses. Without one, each variant takes Material 3's color for it, as on Button.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"sm"`,description:`Corner rounding.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"xs"`,description:`The row height: 32, 40, 48, 56 or 64 pixels. The remove button grows with it.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The chip's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the chip. Your classes override the chip's.`},{name:`children`,type:`Snippet`,description:`The label.`}],note:"Every other attribute, event handler and attachment passes through to the chip's `<div>`. A native `onclick` there fires for the whole chip, including its remove button; use `onClick` for the chip's own action."}]};export{S as n,r as t};