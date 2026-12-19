import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,Et as i,F as a,H as o,K as s,R as c,T as l,U as u,_t as d,dt as f,ht as p,it as m,mt as h,nt as g,p as _,rt as v,tt as y,w as b}from"./DaaopOMg.js";import{n as x}from"./Dtu5FW1l.js";import{t as S}from"./jQLJeQfm.js";var C=n(`<li> </li>`),w=n(`<div class="flex w-full max-w-md flex-col gap-3"><form class="flex items-start gap-2"><!> <!></form> <ul class="flex flex-col gap-1 text-sm"></ul></div>`);function T(e){let n=p(``),o=v([]);var _=w(),T=t(_),E=t(T);S(E,{rows:1,size:`sm`,"aria-label":`Comment`,placeholder:`Add a comment`,class:`field-sizing-content max-h-40 flex-1 resize-none`,get value(){return m(n)},set value(e){h(n,e,!0)}});var D=g(E,2);{let e=d(()=>!m(n).trim());x(D,{type:`submit`,variant:`filled`,get disabled(){return m(e)},children:(e,t)=>{i();var n=u(`Post`);c(e,n)},$$slots:{default:!0}})}r(T);var O=g(T,2);b(O,21,()=>o,l,(e,t)=>{var n=C(),r=y(n,!0);f(()=>a(r,m(t))),c(e,n)}),r(O),r(_),s(`submit`,T,e=>{e.preventDefault(),o.unshift(m(n).trim()),h(n,``)}),c(e,_)}var E=n(`<form class="flex w-full max-w-md flex-col gap-1"><label class="text-sm font-medium">Feedback</label> <!> <p class="text-xs text-m3-on-surface-variant"> </p> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function D(e){let n=o(),l=p(``),d=p(!1);var v=E(),b=t(v),C=g(b,2);S(C,{get id(){return`${n}-feedback`},rows:4,required:!0,maxlength:280,get"aria-describedby"(){return`${n}-count`},get value(){return m(l)},set value(e){h(l,e,!0)}});var w=g(C,2),T=y(w),D=g(w,2);x(D,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,t)=>{i();var n=u(`Send`);c(e,n)},$$slots:{default:!0}});var O=g(D,2),k=y(O,!0);r(v),f(()=>{_(b,`for`,`${n}-feedback`),_(w,`id`,`${n}-count`),a(T,`${m(l).length??``} of 280 characters`),a(k,m(d)?`Thanks for the feedback.`:`Not sent yet.`)}),s(`submit`,v,e=>{e.preventDefault(),h(d,!0)}),c(e,v)}var O=`<script lang="ts">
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
`,A=e({docs:()=>j}),j={intro:`Textareas let people write more than a line, like a comment, a message or a description.`,examples:[{title:`Feedback`,description:"Name a textarea with a `<label>`. Native limits like `required` and `maxlength` work as they do on any textarea, and the count is linked with `aria-describedby`.",source:k,component:D},{title:`Comment box`,description:"With `rows={1}`, a textarea is exactly as tall as an Input or Button of the same size, so it lines up in a row. The `field-sizing-content` class grows it with its text, up to a `max-h-*`.",source:O,component:T}],accessibility:["Textarea renders a native `<textarea>`. Give it a name with a `<label>` or `aria-label`; a placeholder isn't one.",'Textarea looks and behaves like Input: focus draws a 2-pixel outline in its color, its resting edge contrasts at least 3:1, and invalid textareas turn the error color, for native validation or `aria-invalid="true"`.',`Enter adds a new line. If Enter sends, as in a chat, say so nearby and keep a button that does the same.`],api:[{rows:[{name:`value`,type:`string`,description:`Bindable. The textarea's text.`},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for textareas that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:"Padding, and text size from `lg` up. One row is the shared row height: 32, 40, 48, 56 or 64 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLTextAreaElement`,description:"Bindable. The `<textarea>`."},{name:`class`,type:`ClassValue`,description:`Classes for the textarea. Your classes override the textarea's.`}],note:"Every other attribute, event handler and attachment passes through to the `<textarea>`, including `rows`, `required`, `maxlength` and `disabled`."}]};export{A as n,j as t};