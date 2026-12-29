import{n as e}from"./BLXQ4ufn.js";import{C as t,Et as n,G as r,H as i,L as a,P as o,Q as s,Tt as c,V as l,et as u,f as d,gt as f,mt as p,nt as m,pt as h,rt as g,tt as _,ut as v,w as y,z as b}from"./ItJrAwJh.js";import{n as x}from"./axD4XGDC.js";import{t as S}from"./CBKc-Srm.js";var C=b(`<li> </li>`),w=b(`<div class="flex w-full max-w-md flex-col gap-3"><form class="flex items-start gap-2"><!> <!></form> <ul class="flex flex-col gap-1 text-sm"></ul></div>`),T=b(`<form class="flex w-full max-w-md flex-col gap-1"><label class="text-sm font-medium">Feedback</label> <!> <p class="text-xs text-m3-on-surface-variant"> </p> <!> <p class="text-sm" aria-live="polite"> </p></form>`),E=e({docs:()=>D}),D={intro:`Textareas let people write more than a line, like a comment, a message or a description.`,examples:[{title:`Feedback`,description:"Name a textarea with a `<label>`. Native limits like `required` and `maxlength` work as they do on any textarea, and the count is linked with `aria-describedby`.",source:`<script lang="ts">
  import { Button, Textarea } from "#lib/index.js";

  const MAX = 280;

  const id = $props.id();
  let feedback = $state("");
  let sent = $state(false);
<\/script>

<form
  class="flex w-full max-w-md flex-col gap-1"
  onsubmit={(event) => {
    event.preventDefault();
    sent = true;
  }}
>
  <label for="{id}-feedback" class="text-sm font-medium">Feedback</label>
  <Textarea
    id="{id}-feedback"
    rows={4}
    required
    maxlength={MAX}
    aria-describedby="{id}-count"
    bind:value={feedback}
  />
  <p id="{id}-count" class="text-xs text-m3-on-surface-variant">
    {feedback.length} of {MAX} characters
  </p>
  <Button type="submit" variant="filled" class="mt-2 self-start">Send</Button>
  <p class="text-sm" aria-live="polite">
    {sent ? "Thanks for the feedback." : "Not sent yet."}
  </p>
</form>
`,component:function(e){let t=l(),f=p(``),m=p(!1);var y=T(),b=s(y),C=_(b,2);S(C,{get id(){return`${t}-feedback`},rows:4,required:!0,maxlength:280,get"aria-describedby"(){return`${t}-count`},get value(){return g(f)},set value(e){h(f,e,!0)}});var w=_(C,2),E=u(w),D=_(w,2);x(D,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,t)=>{c();var n=i(`Send`);a(e,n)},$$slots:{default:!0}});var O=_(D,2),k=u(O,!0);n(y),v(()=>{d(b,`for`,`${t}-feedback`),d(w,`id`,`${t}-count`),o(E,`${g(f).length??``} of 280 characters`),o(k,g(m)?`Thanks for the feedback.`:`Not sent yet.`)}),r(`submit`,y,e=>{e.preventDefault(),h(m,!0)}),a(e,y)}},{title:`Comment box`,description:"With `rows={1}`, a textarea is exactly as tall as an Input or Button of the same size, so it lines up in a row. The `field-sizing-content` class grows it with its text, up to a `max-h-*`.",source:`<script lang="ts">
  import { Button, Textarea } from "#lib/index.js";

  let comment = $state("");
  let comments: string[] = $state([]);
<\/script>

<div class="flex w-full max-w-md flex-col gap-3">
  <form
    class="flex items-start gap-2"
    onsubmit={(event) => {
      event.preventDefault();
      comments.unshift(comment.trim());
      comment = "";
    }}
  >
    <Textarea
      rows={1}
      size="sm"
      aria-label="Comment"
      placeholder="Add a comment"
      class="field-sizing-content max-h-40 flex-1 resize-none"
      bind:value={comment}
    />
    <Button type="submit" variant="filled" disabled={!comment.trim()}>
      Post
    </Button>
  </form>
  <ul class="flex flex-col gap-1 text-sm">
    {#each comments as posted, index (index)}
      <li>{posted}</li>
    {/each}
  </ul>
</div>
`,component:function(e){let l=p(``),d=m([]);var b=w(),T=s(b),E=s(T);S(E,{rows:1,size:`sm`,"aria-label":`Comment`,placeholder:`Add a comment`,class:`field-sizing-content max-h-40 flex-1 resize-none`,get value(){return g(l)},set value(e){h(l,e,!0)}});var D=_(E,2);{let e=f(()=>!g(l).trim());x(D,{type:`submit`,variant:`filled`,get disabled(){return g(e)},children:(e,t)=>{c();var n=i(`Post`);a(e,n)},$$slots:{default:!0}})}n(T);var O=_(T,2);t(O,21,()=>d,y,(e,t)=>{var n=C(),r=u(n,!0);v(()=>o(r,g(t))),a(e,n)}),n(O),n(b),r(`submit`,T,e=>{e.preventDefault(),d.unshift(g(l).trim()),h(l,``)}),a(e,b)}}],accessibility:["Textarea renders a native `<textarea>`. Give it a name with a `<label>` or `aria-label`; a placeholder isn't one.",'Textarea looks and behaves like Input: focus draws a 2-pixel outline in its color, its resting edge contrasts at least 3:1, and invalid textareas turn the error color, for native validation or `aria-invalid="true"`.',`Enter adds a new line. If Enter sends, as in a chat, say so nearby and keep a button that does the same.`],api:[{rows:[{name:`value`,type:`string`,description:`Bindable. The textarea's text.`},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for textareas that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:"Padding, and text size from `lg` up. One row is the shared row height: 32, 40, 48, 56 or 64 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLTextAreaElement`,description:"Bindable. The `<textarea>`."},{name:`class`,type:`ClassValue`,description:`Classes for the textarea. Your classes override the textarea's.`}],note:"Every other attribute, event handler and attachment passes through to the `<textarea>`, including `rows`, `required`, `maxlength` and `disabled`."}]};export{E as n,D as t};