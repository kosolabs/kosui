import{n as e}from"./BLXQ4ufn.js";import{$ as r,B as w,C,Et as i,I as a,N as o,R as s,T,Tt as l,V as u,W as d,Z as h,bt as p,et as m,f,ft as _,g,gt as v,lt as y,nt as b,pt as x,yt as S}from"./5qOUCoW0.js";import{t}from"./CAZSoQnN.js";import{n}from"./CDzUtwvK.js";var c=s(`<div class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Username</label> <!> <p> </p></div>`),E=s(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Email</label> <!> <p class="text-xs text-m3-on-surface-variant">We'll send the newsletter here.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`),D=s(`<li> </li>`),O=s(`<li class="text-m3-on-surface-variant">No tasks match.</li>`),k=s(`<div class="flex w-full max-w-sm flex-col gap-3"><!> <ul class="flex flex-col gap-1 text-sm"></ul></div>`),A=e({docs:()=>j}),j={intro:`Inputs let people type a single line of text, like a name, an email address or a search.`,examples:[{title:`Form field`,description:'Name an input with a `<label>`, and connect a hint with `aria-describedby`. Native validation, like `required` and `type="email"`, shows in the error color once someone has edited the field or tried to submit.',source:`<script lang="ts">
  import { Button, Input } from "#lib/index.js";

  const id = $props.id();
  let email = $state("");
  let subscribed = $state("");
<\/script>

<form
  class="flex w-full max-w-sm flex-col gap-1"
  onsubmit={(event) => {
    event.preventDefault();
    subscribed = email;
  }}
>
  <label for="{id}-email" class="text-sm font-medium">Email</label>
  <Input
    id="{id}-email"
    type="email"
    autocomplete="email"
    required
    aria-describedby="{id}-hint"
    bind:value={email}
  />
  <p id="{id}-hint" class="text-xs text-m3-on-surface-variant">
    We'll send the newsletter here.
  </p>
  <Button type="submit" variant="filled" class="mt-2 self-start">
    Subscribe
  </Button>
  <p class="text-sm" aria-live="polite">
    {subscribed ? \`Subscribed \${subscribed}.\` : "Not subscribed yet."}
  </p>
</form>
`,component:function(e){let C=w(),s=x(``),T=x(``);var p=E(),g=h(p),v=m(g,2);t(v,{get id(){return`${C}-email`},type:`email`,autocomplete:`email`,required:!0,get"aria-describedby"(){return`${C}-hint`},get value(){return b(s)},set value(e){_(s,e,!0)}});var S=m(v,2),c=m(S,2);n(c,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,r)=>{l();var w=u(`Subscribe`);a(e,w)},$$slots:{default:!0}});var D=m(c,2),O=r(D,!0);i(p),y(()=>{f(g,`for`,`${C}-email`),f(S,`id`,`${C}-hint`),o(O,b(T)?`Subscribed ${b(T)}.`:`Not subscribed yet.`)}),d(`submit`,p,e=>{e.preventDefault(),_(T,b(s),!0)}),a(e,p)}},{title:`Checked by your app`,description:'For errors your app finds, like a username that\'s taken, set `aria-invalid="true"` and point `aria-describedby` at the message.',source:`<script lang="ts">
  import { Input } from "#lib/index.js";

  const TAKEN = ["ada", "grace", "linus"];

  const id = $props.id();
  let username = $state("ada");
  let taken = $derived(TAKEN.includes(username.trim().toLowerCase()));
<\/script>

<div class="flex w-full max-w-sm flex-col gap-1">
  <label for="{id}-username" class="text-sm font-medium">Username</label>
  <Input
    id="{id}-username"
    autocomplete="username"
    aria-invalid={taken}
    aria-describedby="{id}-message"
    bind:value={username}
  />
  <p
    id="{id}-message"
    class={["text-xs", taken ? "text-m3-error" : "text-m3-on-surface-variant"]}
  >
    {taken ? \`\${username} is taken. Try another.\` : "Letters and numbers only."}
  </p>
</div>
`,component:function(e,C){let s=w();p(C,!0);let l=[`ada`,`grace`,`linus`],u=x(`ada`),d=v(()=>l.includes(b(u).trim().toLowerCase()));var n=c(),E=h(n),D=m(E,2);t(D,{get id(){return`${s}-username`},autocomplete:`username`,get"aria-invalid"(){return b(d)},get"aria-describedby"(){return`${s}-message`},get value(){return b(u)},set value(e){_(u,e,!0)}});var O=m(D,2),k=r(O,!0);i(n),y(()=>{f(E,`for`,`${s}-username`),f(O,`id`,`${s}-message`),g(O,1,T([`text-xs`,b(d)?`text-m3-error`:`text-m3-on-surface-variant`])),o(k,b(d)?`${b(u)} is taken. Try another.`:`Letters and numbers only.`)}),a(e,n),S()}},{title:`Search`,description:"Without a visible label, name the input with `aria-label`. A placeholder isn't a name: it disappears as soon as someone types.",source:`<script lang="ts">
  import { Input } from "#lib/index.js";

  const TASKS = [
    "Write the release notes",
    "Review the design language",
    "Fix the flaky badge test",
    "Plan the input audit",
  ];

  let query = $state("");
  let matches = $derived(
    TASKS.filter((task) => task.toLowerCase().includes(query.toLowerCase())),
  );
<\/script>

<div class="flex w-full max-w-sm flex-col gap-3">
  <Input
    type="search"
    variant="filled"
    aria-label="Search tasks"
    placeholder="Search tasks"
    bind:value={query}
  />
  <ul class="flex flex-col gap-1 text-sm">
    {#each matches as task (task)}
      <li>{task}</li>
    {:else}
      <li class="text-m3-on-surface-variant">No tasks match.</li>
    {/each}
  </ul>
</div>
`,component:function(e,w){p(w,!0);let s=[`Write the release notes`,`Review the design language`,`Fix the flaky badge test`,`Plan the input audit`],T=x(``),l=v(()=>s.filter(e=>e.toLowerCase().includes(b(T).toLowerCase())));var u=k(),d=h(u);t(d,{type:`search`,variant:`filled`,"aria-label":`Search tasks`,placeholder:`Search tasks`,get value(){return b(T)},set value(e){_(T,e,!0)}});var f=m(d,2);C(f,20,()=>b(l),e=>e,(e,w)=>{var C=D(),i=r(C,!0);y(()=>o(i,w)),a(e,C)},e=>{var r=O();a(e,r)}),i(f),i(u),a(e,u),S()}}],accessibility:["Input renders a native `<input>`. Give it a name with a `<label>` or `aria-label`; a placeholder isn't one.",`Focus draws a 2-pixel outline in the input's color, in every variant and color.`,`At rest, the outlined variant's outline and the filled variant's bottom line contrast at least 3:1 with the input's background.`,'Invalid inputs turn the error color: after someone edits a field that fails native validation, or whenever `aria-invalid` is `"true"`. Describe the error in text too, and connect it with `aria-describedby`.'],api:[{rows:[{name:`value`,type:`string | number`,description:`Bindable. The input's value.`},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for inputs that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:"The row height: 32, 40, 48, 56 or 64 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus. Inputs line up with buttons of the same size."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the input. Your classes override the input's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `type`, `required`, `disabled` and `autocomplete`."}]};export{A as n,j as t};