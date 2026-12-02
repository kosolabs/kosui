import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,J as i,P as a,St as o,T as s,W as c,Z as l,_ as u,bt as d,ct as f,dt as p,ft as m,lt as h,mt as g,nt as _,ot as v,p as y,v as b,xt as x,yt as S}from"./D64341MQ.js";import{t as C}from"./CARhRVcg.js";import{n as w}from"./BoKFei3H.js";var T=r(`<div class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Username</label> <!> <p> </p></div>`);function E(e,n){let r=c();d(n,!0);let i=[`ada`,`grace`,`linus`],s=m(`ada`),x=g(()=>i.includes(l(s).trim().toLowerCase()));var w=T(),E=v(w),D=h(E,2);C(D,{get id(){return`${r}-username`},autocomplete:`username`,get"aria-invalid"(){return l(x)},get"aria-describedby"(){return`${r}-message`},get value(){return l(s)},set value(e){p(s,e,!0)}});var O=h(D,2),k=f(O,!0);o(w),_(()=>{y(E,`for`,`${r}-username`),y(O,`id`,`${r}-message`),u(O,1,b([`text-xs`,l(x)?`text-m3-error`:`text-m3-on-surface-variant`])),a(k,l(x)?`${l(s)} is taken. Try another.`:`Letters and numbers only.`)}),t(e,w),S()}var D=r(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Email</label> <!> <p class="text-xs text-m3-on-surface-variant">We'll send the newsletter here.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function O(e){let r=c(),s=m(``),u=m(``);var d=D(),g=v(d),b=h(g,2);C(b,{get id(){return`${r}-email`},type:`email`,autocomplete:`email`,required:!0,get"aria-describedby"(){return`${r}-hint`},get value(){return l(s)},set value(e){p(s,e,!0)}});var S=h(b,2),T=h(S,2);w(T,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,r)=>{x();var i=n(`Subscribe`);t(e,i)},$$slots:{default:!0}});var E=h(T,2),O=f(E,!0);o(d),_(()=>{y(g,`for`,`${r}-email`),y(S,`id`,`${r}-hint`),a(O,l(u)?`Subscribed ${l(u)}.`:`Not subscribed yet.`)}),i(`submit`,d,e=>{e.preventDefault(),p(u,l(s),!0)}),t(e,d)}var k=r(`<li> </li>`),A=r(`<li class="text-m3-on-surface-variant">No tasks match.</li>`),j=r(`<div class="flex w-full max-w-sm flex-col gap-3"><!> <ul class="flex flex-col gap-1 text-sm"></ul></div>`);function M(e,n){d(n,!0);let r=[`Write the release notes`,`Review the design language`,`Fix the flaky badge test`,`Plan the input audit`],i=m(``),c=g(()=>r.filter(e=>e.toLowerCase().includes(l(i).toLowerCase())));var u=j(),y=v(u);C(y,{type:`search`,variant:`filled`,"aria-label":`Search tasks`,placeholder:`Search tasks`,get value(){return l(i)},set value(e){p(i,e,!0)}});var b=h(y,2);s(b,20,()=>l(c),e=>e,(e,n)=>{var r=k(),i=f(r,!0);_(()=>a(i,n)),t(e,r)},e=>{var n=A();t(e,n)}),o(b),o(u),t(e,u),S()}var N=`<script lang="ts">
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