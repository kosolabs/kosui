import{n}from"./BLXQ4ufn.js";import{$ as S,B as e,C,H as i,K as a,Ot as o,P as s,R as c,U as l,dt as u,f,ht as d,it as p,kt as m,mt as h,nt as g,rt as _,tt as v,vt as y,w}from"./DJf6i8BK.js";import{n as x}from"./_iRIJbyT.js";import{t}from"./Cyu-4zOa.js";var r=e(`<li> </li>`),b=e(`<div class="flex w-full max-w-md flex-col gap-3"><form class="flex items-start gap-2"><!> <!></form> <ul class="flex flex-col gap-1 text-sm"></ul></div>`),T=e(`<form class="flex w-full max-w-md flex-col gap-1"><label class="text-sm font-medium">Feedback</label> <!> <p class="text-xs text-m3-on-surface-variant"> </p> <!> <p class="text-sm" aria-live="polite"> </p></form>`),E=n({docs:()=>D}),D={intro:`Textareas let people write more than a line, like a comment, a message or a description.`,examples:[{title:`Feedback`,description:"Name a textarea with a `<label>`. Native limits like `required` and `maxlength` work as they do on any textarea, and the count is linked with `aria-describedby`.",source:`<script lang="ts">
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
`,component:function(n){let e=i(),C=d(``),_=d(!1);var y=T(),w=S(y),r=g(w,2);t(r,{get id(){return`${e}-feedback`},rows:4,required:!0,maxlength:280,get"aria-describedby"(){return`${e}-count`},get value(){return p(C)},set value(n){h(C,n,!0)}});var b=g(r,2),E=v(b),D=g(b,2);x(D,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(n,S)=>{o();var e=l(`Send`);c(n,e)},$$slots:{default:!0}});var O=g(D,2),k=v(O,!0);m(y),u(()=>{f(w,`for`,`${e}-feedback`),f(b,`id`,`${e}-count`),s(E,`${p(C).length??``} of 280 characters`),s(k,p(_)?`Thanks for the feedback.`:`Not sent yet.`)}),a(`submit`,y,n=>{n.preventDefault(),h(_,!0)}),c(n,y)}},{title:`Comment box`,description:"With `rows={1}`, a textarea is exactly as tall as an Input or Button of the same size, so it lines up in a row. The `field-sizing-content` class grows it with its text, up to a `max-h-*`.",source:`<script lang="ts">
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
`,component:function(n){let e=d(``),i=_([]);var f=b(),T=S(f),E=S(T);t(E,{rows:1,size:`sm`,"aria-label":`Comment`,placeholder:`Add a comment`,class:`field-sizing-content max-h-40 flex-1 resize-none`,get value(){return p(e)},set value(n){h(e,n,!0)}});var D=g(E,2);{let n=y(()=>!p(e).trim());x(D,{type:`submit`,variant:`filled`,get disabled(){return p(n)},children:(n,S)=>{o();var e=l(`Post`);c(n,e)},$$slots:{default:!0}})}m(T);var O=g(T,2);C(O,21,()=>i,w,(n,S)=>{var e=r(),C=v(e,!0);u(()=>s(C,p(S))),c(n,e)}),m(O),m(f),a(`submit`,T,n=>{n.preventDefault(),i.unshift(p(e).trim()),h(e,``)}),c(n,f)}}],accessibility:["Textarea renders a native `<textarea>`. Give it a name with a `<label>` or `aria-label`; a placeholder isn't one.",'Textarea looks and behaves like Input: focus draws a 2-pixel outline in its color, its resting edge contrasts at least 3:1, and invalid textareas turn the error color, for native validation or `aria-invalid="true"`.',`Enter adds a new line. If Enter sends, as in a chat, say so nearby and keep a button that does the same.`],api:[{rows:[{name:`value`,type:`string`,description:`Bindable. The textarea's text.`},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for textareas that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:"Padding, and text size from `lg` up. One row is the shared row height: 32, 40, 48, 56 or 64 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLTextAreaElement`,description:"Bindable. The `<textarea>`."},{name:`class`,type:`ClassValue`,description:`Classes for the textarea. Your classes override the textarea's.`}],note:"Every other attribute, event handler and attachment passes through to the `<textarea>`, including `rows`, `required`, `maxlength` and `disabled`."}]};export{E as n,D as t};