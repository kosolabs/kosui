import{n}from"./BLXQ4ufn.js";import{Dt as S,Et as e,G as r,H as i,L as a,P as o,Q as s,T,V as l,_t as u,et as d,mt as f,nt as m,p,pt as h,rt as g,tt as _,ut as v,w,z as b}from"./Cbzvd-rd.js";import{n as x}from"./BggvQJ47.js";import{t}from"./CAWkgBhI.js";var C=b(`<li> </li>`),y=b(`<div class="flex w-full max-w-md flex-col gap-3"><form class="flex items-start gap-2"><!> <!></form> <ul class="flex flex-col gap-1 text-sm"></ul></div>`),c=b(`<form class="flex w-full max-w-md flex-col gap-1"><label class="text-sm font-medium">Feedback</label> <!> <p class="text-xs text-m3-on-surface-variant"> </p> <!> <p class="text-sm" aria-live="polite"> </p></form>`),E=n({docs:()=>D}),D={intro:`Textareas let people write more than a line, like a comment, a message or a description.`,examples:[{title:`Feedback`,description:"Name a textarea with a `<label>`. Native limits like `required` and `maxlength` work as they do on any textarea, and the count is linked with `aria-describedby`.",source:`<script lang="ts">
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
`,component:function(n){let T=l(),u=f(``),m=f(!1);var w=c(),b=s(w),C=_(b,2);t(C,{get id(){return`${T}-feedback`},rows:4,required:!0,maxlength:280,get"aria-describedby"(){return`${T}-count`},get value(){return g(u)},set value(n){h(u,n,!0)}});var y=_(C,2),E=d(y),D=_(y,2);x(D,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(n,S)=>{e();var r=i(`Send`);a(n,r)},$$slots:{default:!0}});var O=_(D,2),k=d(O,!0);S(w),v(()=>{p(b,`for`,`${T}-feedback`),p(y,`id`,`${T}-count`),o(E,`${g(u).length??``} of 280 characters`),o(k,g(m)?`Thanks for the feedback.`:`Not sent yet.`)}),r(`submit`,w,n=>{n.preventDefault(),h(m,!0)}),a(n,w)}},{title:`Comment box`,description:"With `rows={1}`, a textarea is exactly as tall as an Input or Button of the same size, so it lines up in a row. The `field-sizing-content` class grows it with its text, up to a `max-h-*`.",source:`<script lang="ts">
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
`,component:function(n){let l=f(``),p=m([]);var b=y(),c=s(b),E=s(c);t(E,{rows:1,size:`sm`,"aria-label":`Comment`,placeholder:`Add a comment`,class:`field-sizing-content max-h-40 flex-1 resize-none`,get value(){return g(l)},set value(n){h(l,n,!0)}});var D=_(E,2);{let n=u(()=>!g(l).trim());x(D,{type:`submit`,variant:`filled`,get disabled(){return g(n)},children:(n,S)=>{e();var r=i(`Post`);a(n,r)},$$slots:{default:!0}})}S(c);var O=_(c,2);w(O,21,()=>p,T,(n,S)=>{var e=C(),r=d(e,!0);v(()=>o(r,g(S))),a(n,e)}),S(O),S(b),r(`submit`,c,n=>{n.preventDefault(),p.unshift(g(l).trim()),h(l,``)}),a(n,b)}}],accessibility:["Textarea renders a native `<textarea>`. Give it a name with a `<label>` or `aria-label`; a placeholder isn't one.",'Textarea looks and behaves like Input: focus draws a 2-pixel outline in its color, its resting edge contrasts at least 3:1, and invalid textareas turn the error color, for native validation or `aria-invalid="true"`.',`Enter adds a new line. If Enter sends, as in a chat, say so nearby and keep a button that does the same.`],api:[{rows:[{name:`value`,type:`string`,description:`Bindable. The textarea's text.`},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for textareas that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:"Padding, and text size from `lg` up. One row is the shared row height: 32, 40, 48, 56 or 64 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLTextAreaElement`,description:"Bindable. The `<textarea>`."},{name:`class`,type:`ClassValue`,description:`Classes for the textarea. Your classes override the textarea's.`}],note:"Every other attribute, event handler and attachment passes through to the `<textarea>`, including `rows`, `required`, `maxlength` and `disabled`."}]};export{E as n,D as t};