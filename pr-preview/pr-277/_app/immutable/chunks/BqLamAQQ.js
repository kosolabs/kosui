import{n as e}from"./XKyaHtl9.js";import{D as t,E as n,F as r,G as i,K as a,Q as o,St as s,U as c,V as l,Y as u,ct as d,dt as f,ft as p,lt as m,mt as h,ot as g,p as _,rt as v,ut as y,xt as b}from"./DE1w6tlj.js";import{n as x}from"./k9SR-AZJ.js";import{t as S}from"./BLjVdt-O.js";var C=c(`<li> </li>`),w=c(`<div class="flex w-full max-w-md flex-col gap-3"><form class="flex items-start gap-2"><!> <!></form> <ul class="flex flex-col gap-1 text-sm"></ul></div>`);function T(e){let i=p(``),c=y([]);var _=w(),T=g(_),E=g(T);S(E,{rows:1,"aria-label":`Comment`,placeholder:`Add a comment`,class:`field-sizing-content max-h-40 flex-1 resize-none`,get value(){return o(i)},set value(e){f(i,e,!0)}});var D=m(E,2);{let e=h(()=>!o(i).trim());x(D,{type:`submit`,variant:`filled`,get disabled(){return o(e)},children:(e,t)=>{b();var n=a(`Post`);l(e,n)},$$slots:{default:!0}})}s(T);var O=m(T,2);n(O,21,()=>c,t,(e,t)=>{var n=C(),i=d(n,!0);v(()=>r(i,o(t))),l(e,n)}),s(O),s(_),u(`submit`,T,e=>{e.preventDefault(),c.unshift(o(i).trim()),f(i,``)}),l(e,_)}var E=c(`<form class="flex w-full max-w-md flex-col gap-1"><label class="text-sm font-medium">Feedback</label> <!> <p class="text-xs text-m3-on-surface-variant"> </p> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function D(e){let t=i(),n=p(``),c=p(!1);var h=E(),y=g(h),C=m(y,2);S(C,{get id(){return`${t}-feedback`},rows:4,required:!0,maxlength:280,get"aria-describedby"(){return`${t}-count`},get value(){return o(n)},set value(e){f(n,e,!0)}});var w=m(C,2),T=d(w),D=m(w,2);x(D,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,t)=>{b();var n=a(`Send`);l(e,n)},$$slots:{default:!0}});var O=m(D,2),k=d(O,!0);s(h),v(()=>{_(y,`for`,`${t}-feedback`),_(w,`id`,`${t}-count`),r(T,`${o(n).length??``} of 280 characters`),r(k,o(c)?`Thanks for the feedback.`:`Not sent yet.`)}),u(`submit`,h,e=>{e.preventDefault(),f(c,!0)}),l(e,h)}var O=`<script lang="ts">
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
`,k=`<script lang="ts">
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
`,A=e({docs:()=>j}),j={intro:`Textareas let people write more than a line, like a comment, a message or a description.`,examples:[{title:`Feedback`,description:"Name a textarea with a `<label>`. Native limits like `required` and `maxlength` work as they do on any textarea, and the count is linked with `aria-describedby`.",source:k,component:D},{title:`Comment box`,description:"With `rows={1}`, a textarea is exactly as tall as an Input or Button of the same size, so it lines up in a row. The `field-sizing-content` class grows it with its text in browsers that support it.",source:O,component:T}],accessibility:["Textarea renders a native `<textarea>`. Give it a name with a `<label>` or `aria-label`; a placeholder isn't one.",'Textarea looks and behaves like Input: focus draws a 2-pixel outline in its color, its resting edge contrasts at least 3:1, and invalid textareas turn the error color, for native validation or `aria-invalid="true"`.',`Enter adds a new line. If Enter sends, as in a chat, say so nearby and keep a button that does the same.`],api:[{rows:[{name:`value`,type:`string`,description:`Bindable. The textarea's text.`},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for textareas that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:"Padding, and text size from `lg` up. One row is the shared row height: 28, 36, 44, 52 or 60 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLTextAreaElement`,description:"Bindable. The `<textarea>`."},{name:`class`,type:`ClassValue`,description:`Classes for the textarea. Your classes override the textarea's.`}],note:"Every other attribute, event handler and attachment passes through to the `<textarea>`, including `rows`, `required`, `maxlength` and `disabled`."}]};export{A as n,j as t};