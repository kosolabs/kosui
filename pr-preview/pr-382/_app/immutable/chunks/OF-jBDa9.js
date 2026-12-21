import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,Et as i,F as a,H as o,K as s,R as c,U as l,bt as u,dt as d,ht as f,it as p,mt as m,nt as h,p as g,rt as _,tt as v,w as y,xt as b}from"./DaaopOMg.js";import{n as x}from"./Dtu5FW1l.js";import{t as S}from"./DpieY_4-.js";var C=n(`<form class="flex w-full max-w-sm flex-col gap-3"><label class="flex items-center gap-3 text-sm"><!> Make the project public</label> <label class="flex items-center gap-3 text-sm"><!> I agree to the terms (required)</label> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function w(e,n){b(n,!0);let o=f(void 0);var g=C(),_=t(g),y=t(_);S(y,{name:`public`}),i(),r(_);var w=h(_,2),T=t(w);S(T,{name:`terms`,required:!0}),i(),r(w);var E=h(w,2);x(E,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,t)=>{i();var n=l(`Save`);c(e,n)},$$slots:{default:!0}});var D=h(E,2),O=v(D,!0);r(g),d(()=>a(O,p(o)?`Submitted: ${p(o)}`:`Not submitted yet`)),s(`submit`,g,e=>{e.preventDefault();let t=new FormData(e.currentTarget);m(o,[...t.keys()].join(`, `)||`nothing`,!0)}),c(e,g),u()}var T=n(`<li class="flex items-center gap-4 py-3"><div class="flex-1"><label class="text-sm font-medium"> </label> <p class="text-xs text-m3-on-surface-variant"> </p></div> <!></li>`),E=n(`<ul class="flex max-w-md flex-col divide-y divide-m3-outline-variant"></ul>`);function D(e){let n=o(),i=[{key:`notifications`,label:`Notifications`,hint:`Get told when someone assigns you a task.`},{key:`digest`,label:`Weekly digest`,hint:`A summary of your projects every Monday.`},{key:`sounds`,label:`Sounds`,hint:`Play a sound when a task is done.`}],s=_({notifications:!0,digest:!1,sounds:!1});var l=E();y(l,21,()=>i,e=>e.key,(e,i)=>{var o=T(),l=t(o),u=t(l),f=v(u,!0),m=h(u,2),_=v(m,!0);r(l);var y=h(l,2);S(y,{get id(){return`${n}-${p(i).key??``}`},get"aria-describedby"(){return`${n}-${p(i).key??``}-hint`},get checked(){return s[p(i).key]},set checked(e){s[p(i).key]=e}}),r(o),d(()=>{g(u,`for`,`${n}-${p(i).key??``}`),a(f,p(i).label),g(m,`id`,`${n}-${p(i).key??``}-hint`),a(_,p(i).hint)}),c(e,o)}),r(l),c(e,l)}var O=`<script lang="ts">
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
`,k=`<script lang="ts">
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
`,A=e({docs:()=>j}),j={intro:`Switches turn a single setting on or off, and the change takes effect right away.`,examples:[{title:`Settings`,description:"Name each switch with a `<label>`, which also toggles it when clicked, and connect any explanation with `aria-describedby`.",source:k,component:D},{title:`In a form`,description:"Switch is a checkbox underneath, so it submits its `name` and `value` with a form when it's on, and `required` works too.",source:O,component:w}],accessibility:['Switch renders `<input type="checkbox" role="switch">`, so screen readers announce it as a switch that\'s on or off, and Space toggles it.',"Give it a name with a `<label>` or `aria-label`.",`Off, the edge and thumb contrast at least 3:1 with the page; on, the track fills with the switch's color. The thumb's position shows the state too, so it doesn't rely on color alone.`,"From `sm` up, a switch is at least 24 pixels tall, the smallest comfortable target."],api:[{rows:[{name:`checked`,type:`boolean`,default:`false`,description:`Bindable. Whether the switch is on.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the track when on. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"lg"`,description:`The track, 16×28, 24×40, 28×48, 32×52 or 36×60 pixels, sits inside the shared row of the same size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`Corner rounding, for the track and its thumb.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the switch. Your classes override the switch's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `name`, `value`, `required`, `disabled` and `onchange`."}]};export{A as n,j as t};