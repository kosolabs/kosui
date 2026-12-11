import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,E as r,Et as i,F as a,H as o,K as s,R as c,Tt as l,U as u,_ as d,bt as f,dt as p,gt as m,it as h,mt as g,nt as _,p as v,pt as y,tt as b,w as x,yt as S}from"./CC0BzYSy.js";import{t as C}from"./3ZEVdJmc.js";import{n as w}from"./Ds1yStJ7.js";var T=n(`<div class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Username</label> <!> <p> </p></div>`);function E(e,n){let s=o();f(n,!0);let l=[`ada`,`grace`,`linus`],u=g(`ada`),x=m(()=>l.includes(h(u).trim().toLowerCase()));var w=T(),E=t(w),D=_(E,2);C(D,{get id(){return`${s}-username`},autocomplete:`username`,get"aria-invalid"(){return h(x)},get"aria-describedby"(){return`${s}-message`},get value(){return h(u)},set value(e){y(u,e,!0)}});var O=_(D,2),k=b(O,!0);i(w),p(()=>{v(E,`for`,`${s}-username`),v(O,`id`,`${s}-message`),d(O,1,r([`text-xs`,h(x)?`text-m3-error`:`text-m3-on-surface-variant`])),a(k,h(x)?`${h(u)} is taken. Try another.`:`Letters and numbers only.`)}),c(e,w),S()}var D=n(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Email</label> <!> <p class="text-xs text-m3-on-surface-variant">We'll send the newsletter here.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function O(e){let n=o(),r=g(``),d=g(``);var f=D(),m=t(f),x=_(m,2);C(x,{get id(){return`${n}-email`},type:`email`,autocomplete:`email`,required:!0,get"aria-describedby"(){return`${n}-hint`},get value(){return h(r)},set value(e){y(r,e,!0)}});var S=_(x,2),T=_(S,2);w(T,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,t)=>{l();var n=u(`Subscribe`);c(e,n)},$$slots:{default:!0}});var E=_(T,2),O=b(E,!0);i(f),p(()=>{v(m,`for`,`${n}-email`),v(S,`id`,`${n}-hint`),a(O,h(d)?`Subscribed ${h(d)}.`:`Not subscribed yet.`)}),s(`submit`,f,e=>{e.preventDefault(),y(d,h(r),!0)}),c(e,f)}var k=n(`<li> </li>`),A=n(`<li class="text-m3-on-surface-variant">No tasks match.</li>`),j=n(`<div class="flex w-full max-w-sm flex-col gap-3"><!> <ul class="flex flex-col gap-1 text-sm"></ul></div>`);function M(e,n){f(n,!0);let r=[`Write the release notes`,`Review the design language`,`Fix the flaky badge test`,`Plan the input audit`],o=g(``),s=m(()=>r.filter(e=>e.toLowerCase().includes(h(o).toLowerCase())));var l=j(),u=t(l);C(u,{type:`search`,variant:`filled`,"aria-label":`Search tasks`,placeholder:`Search tasks`,get value(){return h(o)},set value(e){y(o,e,!0)}});var d=_(u,2);x(d,20,()=>h(s),e=>e,(e,t)=>{var n=k(),r=b(n,!0);p(()=>a(r,t)),c(e,n)},e=>{var t=A();c(e,t)}),i(d),i(l),c(e,l),S()}var N=`<script lang="ts">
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
`,P=`<script lang="ts">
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
`,F=`<script lang="ts">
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
`,I=e({docs:()=>L}),L={intro:`Inputs let people type a single line of text, like a name, an email address or a search.`,examples:[{title:`Form field`,description:'Name an input with a `<label>`, and connect a hint with `aria-describedby`. Native validation, like `required` and `type="email"`, shows in the error color once someone has edited the field or tried to submit.',source:P,component:O},{title:`Checked by your app`,description:'For errors your app finds, like a username that\'s taken, set `aria-invalid="true"` and point `aria-describedby` at the message.',source:N,component:E},{title:`Search`,description:"Without a visible label, name the input with `aria-label`. A placeholder isn't a name: it disappears as soon as someone types.",source:F,component:M}],accessibility:["Input renders a native `<input>`. Give it a name with a `<label>` or `aria-label`; a placeholder isn't one.",`Focus draws a 2-pixel outline in the input's color, in every variant and color.`,`At rest, the outlined variant's outline and the filled variant's bottom line contrast at least 3:1 with the input's background.`,'Invalid inputs turn the error color: after someone edits a field that fails native validation, or whenever `aria-invalid` is `"true"`. Describe the error in text too, and connect it with `aria-describedby`.'],api:[{rows:[{name:`value`,type:`string | number`,description:`Bindable. The input's value.`},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for inputs that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:"The row height: 32, 40, 48, 56 or 64 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus. Inputs line up with buttons of the same size."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the input. Your classes override the input's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `type`, `required`, `disabled` and `autocomplete`."}]};export{I as n,L as t};