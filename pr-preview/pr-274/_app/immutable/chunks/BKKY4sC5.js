import{n as e}from"./XKyaHtl9.js";import{E as t,F as n,G as r,K as i,Q as a,St as o,U as s,V as c,Y as l,_ as u,bt as d,ct as f,dt as p,ft as m,lt as h,mt as g,ot as _,p as v,rt as y,v as b,xt as x,yt as S}from"./DE1w6tlj.js";import{t as C}from"./BbY16k0F.js";import{n as w}from"./LIkNkBxK.js";var T=s(`<div class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Username</label> <!> <p> </p></div>`);function E(e,t){let i=r();d(t,!0);let s=[`ada`,`grace`,`linus`],l=m(`ada`),x=g(()=>s.includes(a(l).trim().toLowerCase()));var w=T(),E=_(w),D=h(E,2);C(D,{get id(){return`${i}-username`},autocomplete:`username`,get"aria-invalid"(){return a(x)},get"aria-describedby"(){return`${i}-message`},get value(){return a(l)},set value(e){p(l,e,!0)}});var O=h(D,2),k=f(O,!0);o(w),y(()=>{v(E,`for`,`${i}-username`),v(O,`id`,`${i}-message`),u(O,1,b([`text-xs`,a(x)?`text-m3-error`:`text-m3-on-surface-variant`])),n(k,a(x)?`${a(l)} is taken. Try another.`:`Letters and numbers only.`)}),c(e,w),S()}var D=s(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Email</label> <!> <p class="text-xs text-m3-on-surface-variant">We'll send the newsletter here.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function O(e){let t=r(),s=m(``),u=m(``);var d=D(),g=_(d),b=h(g,2);C(b,{get id(){return`${t}-email`},type:`email`,autocomplete:`email`,required:!0,get"aria-describedby"(){return`${t}-hint`},get value(){return a(s)},set value(e){p(s,e,!0)}});var S=h(b,2),T=h(S,2);w(T,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,t)=>{x();var n=i(`Subscribe`);c(e,n)},$$slots:{default:!0}});var E=h(T,2),O=f(E,!0);o(d),y(()=>{v(g,`for`,`${t}-email`),v(S,`id`,`${t}-hint`),n(O,a(u)?`Subscribed ${a(u)}.`:`Not subscribed yet.`)}),l(`submit`,d,e=>{e.preventDefault(),p(u,a(s),!0)}),c(e,d)}var k=s(`<li> </li>`),A=s(`<li class="text-m3-on-surface-variant">No tasks match.</li>`),j=s(`<div class="flex w-full max-w-sm flex-col gap-3"><!> <ul class="flex flex-col gap-1 text-sm"></ul></div>`);function M(e,r){d(r,!0);let i=[`Write the release notes`,`Review the design language`,`Fix the flaky badge test`,`Plan the input audit`],s=m(``),l=g(()=>i.filter(e=>e.toLowerCase().includes(a(s).toLowerCase())));var u=j(),v=_(u);C(v,{type:`search`,variant:`filled`,"aria-label":`Search tasks`,placeholder:`Search tasks`,get value(){return a(s)},set value(e){p(s,e,!0)}});var b=h(v,2);t(b,20,()=>a(l),e=>e,(e,t)=>{var r=k(),i=f(r,!0);y(()=>n(i,t)),c(e,r)},e=>{var t=A();c(e,t)}),o(b),o(u),c(e,u),S()}var N=`<script lang="ts">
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