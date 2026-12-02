import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,J as i,P as a,T as o,W as s,Z as c,_ as l,at as u,bt as d,ct as f,dt as p,nt as m,p as h,pt as g,st as _,ut as v,v as y,vt as b,xt as x,yt as S}from"./CLlS_O9K.js";import{t as C}from"./DwtTJXhA.js";import{n as w}from"./C5FeLgoE.js";var T=r(`<div class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Username</label> <!> <p> </p></div>`);function E(e,n){let r=s();S(n,!0);let i=[`ada`,`grace`,`linus`],o=p(`ada`),d=g(()=>i.includes(c(o).trim().toLowerCase()));var w=T(),E=u(w),D=f(E,2);C(D,{get id(){return`${r}-username`},autocomplete:`username`,get"aria-invalid"(){return c(d)},get"aria-describedby"(){return`${r}-message`},get value(){return c(o)},set value(e){v(o,e,!0)}});var O=f(D,2),k=_(O,!0);x(w),m(()=>{h(E,`for`,`${r}-username`),h(O,`id`,`${r}-message`),l(O,1,y([`text-xs`,c(d)?`text-m3-error`:`text-m3-on-surface-variant`])),a(k,c(d)?`${c(o)} is taken. Try another.`:`Letters and numbers only.`)}),t(e,w),b()}var D=r(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Email</label> <!> <p class="text-xs text-m3-on-surface-variant">We'll send the newsletter here.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function O(e){let r=s(),o=p(``),l=p(``);var g=D(),y=u(g),b=f(y,2);C(b,{get id(){return`${r}-email`},type:`email`,autocomplete:`email`,required:!0,get"aria-describedby"(){return`${r}-hint`},get value(){return c(o)},set value(e){v(o,e,!0)}});var S=f(b,2),T=f(S,2);w(T,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,r)=>{d();var i=n(`Subscribe`);t(e,i)},$$slots:{default:!0}});var E=f(T,2),O=_(E,!0);x(g),m(()=>{h(y,`for`,`${r}-email`),h(S,`id`,`${r}-hint`),a(O,c(l)?`Subscribed ${c(l)}.`:`Not subscribed yet.`)}),i(`submit`,g,e=>{e.preventDefault(),v(l,c(o),!0)}),t(e,g)}var k=r(`<li> </li>`),A=r(`<li class="text-m3-on-surface-variant">No tasks match.</li>`),j=r(`<div class="flex w-full max-w-sm flex-col gap-3"><!> <ul class="flex flex-col gap-1 text-sm"></ul></div>`);function M(e,n){S(n,!0);let r=[`Write the release notes`,`Review the design language`,`Fix the flaky badge test`,`Plan the input audit`],i=p(``),s=g(()=>r.filter(e=>e.toLowerCase().includes(c(i).toLowerCase())));var l=j(),d=u(l);C(d,{type:`search`,variant:`filled`,"aria-label":`Search tasks`,placeholder:`Search tasks`,get value(){return c(i)},set value(e){v(i,e,!0)}});var h=f(d,2);o(h,20,()=>c(s),e=>e,(e,n)=>{var r=k(),i=_(r,!0);m(()=>a(i,n)),t(e,r)},e=>{var n=A();t(e,n)}),x(h),x(l),t(e,l),b()}var N=`<script lang="ts">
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
`,I=e({docs:()=>L}),L={intro:`Inputs let people type a single line of text, like a name, an email address or a search.`,examples:[{title:`Form field`,description:'Name an input with a `<label>`, and connect a hint with `aria-describedby`. Native validation, like `required` and `type="email"`, shows in the error color once someone has edited the field or tried to submit.',source:P,component:O},{title:`Checked by your app`,description:'For errors your app finds, like a username that\'s taken, set `aria-invalid="true"` and point `aria-describedby` at the message.',source:N,component:E},{title:`Search`,description:"Without a visible label, name the input with `aria-label`. A placeholder isn't a name: it disappears as soon as someone types.",source:F,component:M}],accessibility:["Input renders a native `<input>`. Give it a name with a `<label>` or `aria-label`; a placeholder isn't one.",`Focus draws a 2-pixel outline in the input's color, in every variant and color.`,`At rest, the outlined variant's outline and the filled variant's bottom line contrast at least 3:1 with the input's background.`,'Invalid inputs turn the error color: after someone edits a field that fails native validation, or whenever `aria-invalid` is `"true"`. Describe the error in text too, and connect it with `aria-describedby`.'],api:[{rows:[{name:`value`,type:`string | number`,description:`Bindable. The input's value.`},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for inputs that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:"The row height: 28, 36, 44, 52 or 60 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus. Inputs line up with buttons of the same size."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the input. Your classes override the input's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `type`, `required`, `disabled` and `autocomplete`."}]};export{I as n,L as t};