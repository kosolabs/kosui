import{n}from"./BLXQ4ufn.js";import{Dt as S,Et as e,G as r,H as i,L as a,P as o,Q as s,V as c,bt as l,et as u,mt as d,nt as f,p,pt as m,rt as h,tt as g,ut as _,w,xt as y,z as b}from"./Cbzvd-rd.js";import{n as x}from"./B8bGonwP.js";import{t}from"./JnvjQUwe.js";var C=b(`<form class="flex w-full max-w-sm flex-col gap-3"><label class="flex items-center gap-3 text-sm"><!> Make the project public</label> <label class="flex items-center gap-3 text-sm"><!> I agree to the terms (required)</label> <!> <p class="text-sm" aria-live="polite"> </p></form>`),v=b(`<li class="flex items-center gap-4 py-3"><div class="flex-1"><label class="text-sm font-medium"> </label> <p class="text-xs text-m3-on-surface-variant"> </p></div> <!></li>`),T=b(`<ul class="flex max-w-md flex-col divide-y divide-m3-outline-variant"></ul>`),E=n({docs:()=>D}),D={intro:`Switches turn a single setting on or off, and the change takes effect right away.`,examples:[{title:`Settings`,description:"Name each switch with a `<label>`, which also toggles it when clicked, and connect any explanation with `aria-describedby`.",source:`<script lang="ts">
  import { Switch } from "#lib/index.js";

  const SETTINGS = [
    {
      key: "notifications",
      label: "Notifications",
      hint: "Get told when someone assigns you a task.",
    },
    {
      key: "digest",
      label: "Weekly digest",
      hint: "A summary of your projects every Monday.",
    },
    {
      key: "sounds",
      label: "Sounds",
      hint: "Play a sound when a task is done.",
    },
  ];

  const id = $props.id();
  let enabled: Record<string, boolean> = $state({
    notifications: true,
    digest: false,
    sounds: false,
  });
<\/script>

<ul class="flex max-w-md flex-col divide-y divide-m3-outline-variant">
  {#each SETTINGS as setting (setting.key)}
    <li class="flex items-center gap-4 py-3">
      <div class="flex-1">
        <label for="{id}-{setting.key}" class="text-sm font-medium">
          {setting.label}
        </label>
        <p
          id="{id}-{setting.key}-hint"
          class="text-xs text-m3-on-surface-variant"
        >
          {setting.hint}
        </p>
      </div>
      <Switch
        id="{id}-{setting.key}"
        aria-describedby="{id}-{setting.key}-hint"
        bind:checked={enabled[setting.key]}
      />
    </li>
  {/each}
</ul>
`,component:function(n){let e=c(),r=[{key:`notifications`,label:`Notifications`,hint:`Get told when someone assigns you a task.`},{key:`digest`,label:`Weekly digest`,hint:`A summary of your projects every Monday.`},{key:`sounds`,label:`Sounds`,hint:`Play a sound when a task is done.`}],i=f({notifications:!0,digest:!1,sounds:!1});var l=T();w(l,21,()=>r,n=>n.key,(n,r)=>{var c=v(),l=s(c),d=s(l),f=u(d,!0),m=g(d,2),w=u(m,!0);S(l);var y=g(l,2);t(y,{get id(){return`${e}-${h(r).key??``}`},get"aria-describedby"(){return`${e}-${h(r).key??``}-hint`},get checked(){return i[h(r).key]},set checked(n){i[h(r).key]=n}}),S(c),_(()=>{p(d,`for`,`${e}-${h(r).key??``}`),o(f,h(r).label),p(m,`id`,`${e}-${h(r).key??``}-hint`),o(w,h(r).hint)}),a(n,c)}),S(l),a(n,l)}},{title:`In a form`,description:"Switch is a checkbox underneath, so it submits its `name` and `value` with a form when it's on, and `required` works too.",source:`<script lang="ts">
  import { Button, Switch } from "#lib/index.js";

  let submitted: string | undefined = $state();
<\/script>

<form
  class="flex w-full max-w-sm flex-col gap-3"
  onsubmit={(event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    submitted = [...data.keys()].join(", ") || "nothing";
  }}
>
  <label class="flex items-center gap-3 text-sm">
    <Switch name="public" />
    Make the project public
  </label>
  <label class="flex items-center gap-3 text-sm">
    <Switch name="terms" required />
    I agree to the terms (required)
  </label>
  <Button type="submit" variant="filled" class="self-start">Save</Button>
  <p class="text-sm" aria-live="polite">
    {submitted ? \`Submitted: \${submitted}\` : "Not submitted yet"}
  </p>
</form>
`,component:function(n,c){y(c,!0);let f=d(void 0);var p=C(),w=s(p),b=s(w);t(b,{name:`public`}),e(),S(w);var v=g(w,2),T=s(v);t(T,{name:`terms`,required:!0}),e(),S(v);var E=g(v,2);x(E,{type:`submit`,variant:`filled`,class:`self-start`,children:(n,S)=>{e();var r=i(`Save`);a(n,r)},$$slots:{default:!0}});var D=g(E,2),O=u(D,!0);S(p),_(()=>o(O,h(f)?`Submitted: ${h(f)}`:`Not submitted yet`)),r(`submit`,p,n=>{n.preventDefault();let S=new FormData(n.currentTarget);m(f,[...S.keys()].join(`, `)||`nothing`,!0)}),a(n,p),l()}}],accessibility:['Switch renders `<input type="checkbox" role="switch">`, so screen readers announce it as a switch that\'s on or off, and Space toggles it.',"Give it a name with a `<label>` or `aria-label`.",`Off, the edge and thumb contrast at least 3:1 with the page; on, the track fills with the switch's color. The thumb's position shows the state too, so it doesn't rely on color alone.`,"From `sm` up, a switch is at least 24 pixels tall, the smallest comfortable target."],api:[{rows:[{name:`checked`,type:`boolean`,default:`false`,description:`Bindable. Whether the switch is on.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the track when on. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"lg"`,description:`The track, 16×28, 24×40, 28×48, 32×52 or 36×60 pixels, sits inside the shared row of the same size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`Corner rounding, for the track and its thumb.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the switch. Your classes override the switch's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `name`, `value`, `required`, `disabled` and `onchange`."}]};export{E as n,D as t};