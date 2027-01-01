import{n as e}from"./BLXQ4ufn.js";import{$ as r,B as w,C,Ct as i,H as a,K as o,Ot as s,P as c,R as l,St as u,T,U as m,dt as p,f,g,ht as h,it as _,kt as v,mt as y,nt as b,tt as x,vt as S}from"./DJf6i8BK.js";import{t}from"./DZ_LKcNo.js";import{n}from"./_iRIJbyT.js";var d=w(`<div class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Username</label> <!> <p> </p></div>`),E=w(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Email</label> <!> <p class="text-xs text-m3-on-surface-variant">We'll send the newsletter here.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`),D=w(`<li> </li>`),O=w(`<li class="text-m3-on-surface-variant">No tasks match.</li>`),k=w(`<div class="flex w-full max-w-sm flex-col gap-3"><!> <ul class="flex flex-col gap-1 text-sm"></ul></div>`),A=e({docs:()=>j}),j={intro:`Inputs let people type a single line of text, like a name, an email address or a search.`,examples:[{title:`Form field`,description:'Name an input with a `<label>`, and connect a hint with `aria-describedby`. Native validation, like `required` and `type="email"`, shows in the error color once someone has edited the field or tried to submit.',source:`<script lang="ts">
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
`,component:function(e){let w=a(),C=h(``),i=h(``);var u=E(),T=r(u),g=b(T,2);t(g,{get id(){return`${w}-email`},type:`email`,autocomplete:`email`,required:!0,get"aria-describedby"(){return`${w}-hint`},get value(){return _(C)},set value(e){y(C,e,!0)}});var S=b(g,2),d=b(S,2);n(d,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,r)=>{s();var w=m(`Subscribe`);l(e,w)},$$slots:{default:!0}});var D=b(d,2),O=x(D,!0);v(u),p(()=>{f(T,`for`,`${w}-email`),f(S,`id`,`${w}-hint`),c(O,_(i)?`Subscribed ${_(i)}.`:`Not subscribed yet.`)}),o(`submit`,u,e=>{e.preventDefault(),y(i,_(C),!0)}),l(e,u)}},{title:`Checked by your app`,description:'For errors your app finds, like a username that\'s taken, set `aria-invalid="true"` and point `aria-describedby` at the message.',source:`<script lang="ts">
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
`,component:function(e,w){let C=a();i(w,!0);let o=[`ada`,`grace`,`linus`],s=h(`ada`),m=S(()=>o.includes(_(s).trim().toLowerCase()));var n=d(),E=r(n),D=b(E,2);t(D,{get id(){return`${C}-username`},autocomplete:`username`,get"aria-invalid"(){return _(m)},get"aria-describedby"(){return`${C}-message`},get value(){return _(s)},set value(e){y(s,e,!0)}});var O=b(D,2),k=x(O,!0);v(n),p(()=>{f(E,`for`,`${C}-username`),f(O,`id`,`${C}-message`),g(O,1,T([`text-xs`,_(m)?`text-m3-error`:`text-m3-on-surface-variant`])),c(k,_(m)?`${_(s)} is taken. Try another.`:`Letters and numbers only.`)}),l(e,n),u()}},{title:`Search`,description:"Without a visible label, name the input with `aria-label`. A placeholder isn't a name: it disappears as soon as someone types.",source:`<script lang="ts">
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
`,component:function(e,w){i(w,!0);let a=[`Write the release notes`,`Review the design language`,`Fix the flaky badge test`,`Plan the input audit`],o=h(``),s=S(()=>a.filter(e=>e.toLowerCase().includes(_(o).toLowerCase())));var T=k(),m=r(T);t(m,{type:`search`,variant:`filled`,"aria-label":`Search tasks`,placeholder:`Search tasks`,get value(){return _(o)},set value(e){y(o,e,!0)}});var f=b(m,2);C(f,20,()=>_(s),e=>e,(e,r)=>{var w=D(),C=x(w,!0);p(()=>c(C,r)),l(e,w)},e=>{var r=O();l(e,r)}),v(f),v(T),l(e,T),u()}}],accessibility:["Input renders a native `<input>`. Give it a name with a `<label>` or `aria-label`; a placeholder isn't one.",`Focus draws a 2-pixel outline in the input's color, in every variant and color.`,`At rest, the outlined variant's outline and the filled variant's bottom line contrast at least 3:1 with the input's background.`,'Invalid inputs turn the error color: after someone edits a field that fails native validation, or whenever `aria-invalid` is `"true"`. Describe the error in text too, and connect it with `aria-describedby`.'],api:[{rows:[{name:`value`,type:`string | number`,description:`Bindable. The input's value.`},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for inputs that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:"The row height: 32, 40, 48, 56 or 64 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus. Inputs line up with buttons of the same size."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the input. Your classes override the input's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `type`, `required`, `disabled` and `autocomplete`."}]};export{A as n,j as t};