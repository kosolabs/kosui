import{n as e}from"./BLXQ4ufn.js";import{Dt as C,E,Et as r,G as i,H as a,L as o,P as s,Q as c,V as l,_,_t as d,bt as f,et as h,mt as m,p,pt as g,rt as u,tt as v,ut as y,w,xt as x,z as S}from"./Cbzvd-rd.js";import{t}from"./mus9VTd0.js";import{n}from"./BggvQJ47.js";var T=S(`<div class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Username</label> <!> <p> </p></div>`),b=S(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Email</label> <!> <p class="text-xs text-m3-on-surface-variant">We'll send the newsletter here.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`),D=S(`<li> </li>`),O=S(`<li class="text-m3-on-surface-variant">No tasks match.</li>`),k=S(`<div class="flex w-full max-w-sm flex-col gap-3"><!> <ul class="flex flex-col gap-1 text-sm"></ul></div>`),A=e({docs:()=>j}),j={intro:`Inputs let people type a single line of text, like a name, an email address or a search.`,examples:[{title:`Form field`,description:'Name an input with a `<label>`, and connect a hint with `aria-describedby`. Native validation, like `required` and `type="email"`, shows in the error color once someone has edited the field or tried to submit.',source:`<script lang="ts">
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
`,component:function(e){let E=l(),_=m(``),d=m(``);var f=b(),w=c(f),x=v(w,2);t(x,{get id(){return`${E}-email`},type:`email`,autocomplete:`email`,required:!0,get"aria-describedby"(){return`${E}-hint`},get value(){return u(_)},set value(e){g(_,e,!0)}});var S=v(x,2),T=v(S,2);n(T,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,C)=>{r();var E=a(`Subscribe`);o(e,E)},$$slots:{default:!0}});var D=v(T,2),O=h(D,!0);C(f),y(()=>{p(w,`for`,`${E}-email`),p(S,`id`,`${E}-hint`),s(O,u(d)?`Subscribed ${u(d)}.`:`Not subscribed yet.`)}),i(`submit`,f,e=>{e.preventDefault(),g(d,u(_),!0)}),o(e,f)}},{title:`Checked by your app`,description:'For errors your app finds, like a username that\'s taken, set `aria-invalid="true"` and point `aria-describedby` at the message.',source:`<script lang="ts">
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
`,component:function(e,r){let i=l();x(r,!0);let a=[`ada`,`grace`,`linus`],w=m(`ada`),S=d(()=>a.includes(u(w).trim().toLowerCase()));var n=T(),b=c(n),D=v(b,2);t(D,{get id(){return`${i}-username`},autocomplete:`username`,get"aria-invalid"(){return u(S)},get"aria-describedby"(){return`${i}-message`},get value(){return u(w)},set value(e){g(w,e,!0)}});var O=v(D,2),k=h(O,!0);C(n),y(()=>{p(b,`for`,`${i}-username`),p(O,`id`,`${i}-message`),_(O,1,E([`text-xs`,u(S)?`text-m3-error`:`text-m3-on-surface-variant`])),s(k,u(S)?`${u(w)} is taken. Try another.`:`Letters and numbers only.`)}),o(e,n),f()}},{title:`Search`,description:"Without a visible label, name the input with `aria-label`. A placeholder isn't a name: it disappears as soon as someone types.",source:`<script lang="ts">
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
`,component:function(e,E){x(E,!0);let r=[`Write the release notes`,`Review the design language`,`Fix the flaky badge test`,`Plan the input audit`],i=m(``),a=d(()=>r.filter(e=>e.toLowerCase().includes(u(i).toLowerCase())));var l=k(),_=c(l);t(_,{type:`search`,variant:`filled`,"aria-label":`Search tasks`,placeholder:`Search tasks`,get value(){return u(i)},set value(e){g(i,e,!0)}});var p=v(_,2);w(p,20,()=>u(a),e=>e,(e,C)=>{var E=D(),r=h(E,!0);y(()=>s(r,C)),o(e,E)},e=>{var C=O();o(e,C)}),C(p),C(l),o(e,l),f()}}],accessibility:["Input renders a native `<input>`. Give it a name with a `<label>` or `aria-label`; a placeholder isn't one.",`Focus draws a 2-pixel outline in the input's color, in every variant and color.`,`At rest, the outlined variant's outline and the filled variant's bottom line contrast at least 3:1 with the input's background.`,'Invalid inputs turn the error color: after someone edits a field that fails native validation, or whenever `aria-invalid` is `"true"`. Describe the error in text too, and connect it with `aria-describedby`.'],api:[{rows:[{name:`value`,type:`string | number`,description:`Bindable. The input's value.`},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for inputs that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:"The row height: 32, 40, 48, 56 or 64 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus. Inputs line up with buttons of the same size."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the input. Your classes override the input's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `type`, `required`, `disabled` and `autocomplete`."}]};export{A as n,j as t};