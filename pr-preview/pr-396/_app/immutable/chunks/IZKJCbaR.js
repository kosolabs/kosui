import{n as e}from"./BLXQ4ufn.js";import{C as t,Et as n,G as r,H as i,L as a,P as o,Q as s,T as c,Tt as l,V as u,bt as d,et as f,f as p,g as m,gt as h,mt as g,pt as _,rt as v,tt as y,ut as b,yt as x,z as S}from"./ItJrAwJh.js";import{t as C}from"./BuCmo8Tb.js";import{n as w}from"./axD4XGDC.js";var T=S(`<div class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Username</label> <!> <p> </p></div>`),E=S(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Email</label> <!> <p class="text-xs text-m3-on-surface-variant">We'll send the newsletter here.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`),D=S(`<li> </li>`),O=S(`<li class="text-m3-on-surface-variant">No tasks match.</li>`),k=S(`<div class="flex w-full max-w-sm flex-col gap-3"><!> <ul class="flex flex-col gap-1 text-sm"></ul></div>`),A=e({docs:()=>j}),j={intro:`Inputs let people type a single line of text, like a name, an email address or a search.`,examples:[{title:`Form field`,description:'Name an input with a `<label>`, and connect a hint with `aria-describedby`. Native validation, like `required` and `type="email"`, shows in the error color once someone has edited the field or tried to submit.',source:`<script lang="ts">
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
`,component:function(e){let t=u(),c=g(``),d=g(``);var m=E(),h=s(m),x=y(h,2);C(x,{get id(){return`${t}-email`},type:`email`,autocomplete:`email`,required:!0,get"aria-describedby"(){return`${t}-hint`},get value(){return v(c)},set value(e){_(c,e,!0)}});var S=y(x,2),T=y(S,2);w(T,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,t)=>{l();var n=i(`Subscribe`);a(e,n)},$$slots:{default:!0}});var D=y(T,2),O=f(D,!0);n(m),b(()=>{p(h,`for`,`${t}-email`),p(S,`id`,`${t}-hint`),o(O,v(d)?`Subscribed ${v(d)}.`:`Not subscribed yet.`)}),r(`submit`,m,e=>{e.preventDefault(),_(d,v(c),!0)}),a(e,m)}},{title:`Checked by your app`,description:'For errors your app finds, like a username that\'s taken, set `aria-invalid="true"` and point `aria-describedby` at the message.',source:`<script lang="ts">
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
`,component:function(e,t){let r=u();d(t,!0);let i=[`ada`,`grace`,`linus`],l=g(`ada`),S=h(()=>i.includes(v(l).trim().toLowerCase()));var w=T(),E=s(w),D=y(E,2);C(D,{get id(){return`${r}-username`},autocomplete:`username`,get"aria-invalid"(){return v(S)},get"aria-describedby"(){return`${r}-message`},get value(){return v(l)},set value(e){_(l,e,!0)}});var O=y(D,2),k=f(O,!0);n(w),b(()=>{p(E,`for`,`${r}-username`),p(O,`id`,`${r}-message`),m(O,1,c([`text-xs`,v(S)?`text-m3-error`:`text-m3-on-surface-variant`])),o(k,v(S)?`${v(l)} is taken. Try another.`:`Letters and numbers only.`)}),a(e,w),x()}},{title:`Search`,description:"Without a visible label, name the input with `aria-label`. A placeholder isn't a name: it disappears as soon as someone types.",source:`<script lang="ts">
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
`,component:function(e,r){d(r,!0);let i=[`Write the release notes`,`Review the design language`,`Fix the flaky badge test`,`Plan the input audit`],c=g(``),l=h(()=>i.filter(e=>e.toLowerCase().includes(v(c).toLowerCase())));var u=k(),p=s(u);C(p,{type:`search`,variant:`filled`,"aria-label":`Search tasks`,placeholder:`Search tasks`,get value(){return v(c)},set value(e){_(c,e,!0)}});var m=y(p,2);t(m,20,()=>v(l),e=>e,(e,t)=>{var n=D(),r=f(n,!0);b(()=>o(r,t)),a(e,n)},e=>{var t=O();a(e,t)}),n(m),n(u),a(e,u),x()}}],accessibility:["Input renders a native `<input>`. Give it a name with a `<label>` or `aria-label`; a placeholder isn't one.",`Focus draws a 2-pixel outline in the input's color, in every variant and color.`,`At rest, the outlined variant's outline and the filled variant's bottom line contrast at least 3:1 with the input's background.`,'Invalid inputs turn the error color: after someone edits a field that fails native validation, or whenever `aria-invalid` is `"true"`. Describe the error in text too, and connect it with `aria-describedby`.'],api:[{rows:[{name:`value`,type:`string | number`,description:`Bindable. The input's value.`},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for inputs that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:"The row height: 32, 40, 48, 56 or 64 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus. Inputs line up with buttons of the same size."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the input. Your classes override the input's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `type`, `required`, `disabled` and `autocomplete`."}]};export{A as n,j as t};