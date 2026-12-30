import{n as e}from"./BLXQ4ufn.js";import{C,Dt as w,Et as r,G as i,H as a,L as o,P as s,Q as c,T,V as u,_t as d,bt as m,et as p,f,g,mt as h,pt as _,rt as v,tt as y,ut as b,xt as x,z as S}from"./BfAz6tnD.js";import{t}from"./UkrMudID.js";import{n}from"./gkDgEVcP.js";var l=S(`<div class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Username</label> <!> <p> </p></div>`),E=S(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Email</label> <!> <p class="text-xs text-m3-on-surface-variant">We'll send the newsletter here.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`),D=S(`<li> </li>`),O=S(`<li class="text-m3-on-surface-variant">No tasks match.</li>`),k=S(`<div class="flex w-full max-w-sm flex-col gap-3"><!> <ul class="flex flex-col gap-1 text-sm"></ul></div>`),A=e({docs:()=>j}),j={intro:`Inputs let people type a single line of text, like a name, an email address or a search.`,examples:[{title:`Form field`,description:'Name an input with a `<label>`, and connect a hint with `aria-describedby`. Native validation, like `required` and `type="email"`, shows in the error color once someone has edited the field or tried to submit.',source:`<script lang="ts">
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
`,component:function(e){let C=u(),T=h(``),d=h(``);var m=E(),g=c(m),x=y(g,2);t(x,{get id(){return`${C}-email`},type:`email`,autocomplete:`email`,required:!0,get"aria-describedby"(){return`${C}-hint`},get value(){return v(T)},set value(e){_(T,e,!0)}});var S=y(x,2),l=y(S,2);n(l,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,C)=>{r();var w=a(`Subscribe`);o(e,w)},$$slots:{default:!0}});var D=y(l,2),O=p(D,!0);w(m),b(()=>{f(g,`for`,`${C}-email`),f(S,`id`,`${C}-hint`),s(O,v(d)?`Subscribed ${v(d)}.`:`Not subscribed yet.`)}),i(`submit`,m,e=>{e.preventDefault(),_(d,v(T),!0)}),o(e,m)}},{title:`Checked by your app`,description:'For errors your app finds, like a username that\'s taken, set `aria-invalid="true"` and point `aria-describedby` at the message.',source:`<script lang="ts">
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
`,component:function(e,C){let r=u();x(C,!0);let i=[`ada`,`grace`,`linus`],a=h(`ada`),S=d(()=>i.includes(v(a).trim().toLowerCase()));var n=l(),E=c(n),D=y(E,2);t(D,{get id(){return`${r}-username`},autocomplete:`username`,get"aria-invalid"(){return v(S)},get"aria-describedby"(){return`${r}-message`},get value(){return v(a)},set value(e){_(a,e,!0)}});var O=y(D,2),k=p(O,!0);w(n),b(()=>{f(E,`for`,`${r}-username`),f(O,`id`,`${r}-message`),g(O,1,T([`text-xs`,v(S)?`text-m3-error`:`text-m3-on-surface-variant`])),s(k,v(S)?`${v(a)} is taken. Try another.`:`Letters and numbers only.`)}),o(e,n),m()}},{title:`Search`,description:"Without a visible label, name the input with `aria-label`. A placeholder isn't a name: it disappears as soon as someone types.",source:`<script lang="ts">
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
`,component:function(e,r){x(r,!0);let i=[`Write the release notes`,`Review the design language`,`Fix the flaky badge test`,`Plan the input audit`],a=h(``),T=d(()=>i.filter(e=>e.toLowerCase().includes(v(a).toLowerCase())));var u=k(),f=c(u);t(f,{type:`search`,variant:`filled`,"aria-label":`Search tasks`,placeholder:`Search tasks`,get value(){return v(a)},set value(e){_(a,e,!0)}});var g=y(f,2);C(g,20,()=>v(T),e=>e,(e,C)=>{var w=D(),r=p(w,!0);b(()=>s(r,C)),o(e,w)},e=>{var C=O();o(e,C)}),w(g),w(u),o(e,u),m()}}],accessibility:["Input renders a native `<input>`. Give it a name with a `<label>` or `aria-label`; a placeholder isn't one.",`Focus draws a 2-pixel outline in the input's color, in every variant and color.`,`At rest, the outlined variant's outline and the filled variant's bottom line contrast at least 3:1 with the input's background.`,'Invalid inputs turn the error color: after someone edits a field that fails native validation, or whenever `aria-invalid` is `"true"`. Describe the error in text too, and connect it with `aria-describedby`.'],api:[{rows:[{name:`value`,type:`string | number`,description:`Bindable. The input's value.`},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for inputs that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:"The row height: 32, 40, 48, 56 or 64 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus. Inputs line up with buttons of the same size."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the input. Your classes override the input's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `type`, `required`, `disabled` and `autocomplete`."}]};export{A as n,j as t};