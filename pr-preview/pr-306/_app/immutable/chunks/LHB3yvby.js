import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as r,F as i,H as a,K as o,R as s,Tt as c,U as l,bt as u,dt as d,it as f,mt as p,nt as m,p as h,pt as g,rt as _,tt as v,w as y,yt as b}from"./CC0BzYSy.js";import{n as x}from"./4pSatGAh.js";import{t as S}from"./JQ1qWQkQ.js";var C=n(`<form class="flex w-full max-w-sm flex-col gap-3"><label class="flex items-center gap-3 text-sm"><!> Make the project public</label> <label class="flex items-center gap-3 text-sm"><!> I agree to the terms (required)</label> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function w(e,n){u(n,!0);let a=p(void 0);var h=C(),_=t(h),y=t(_);S(y,{name:`public`}),c(),r(_);var w=m(_,2),T=t(w);S(T,{name:`terms`,required:!0}),c(),r(w);var E=m(w,2);x(E,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,t)=>{c();var n=l(`Save`);s(e,n)},$$slots:{default:!0}});var D=m(E,2),O=v(D,!0);r(h),d(()=>i(O,f(a)?`Submitted: ${f(a)}`:`Not submitted yet`)),o(`submit`,h,e=>{e.preventDefault();let t=new FormData(e.currentTarget);g(a,[...t.keys()].join(`, `)||`nothing`,!0)}),s(e,h),b()}var T=n(`<li class="flex items-center gap-4 py-3"><div class="flex-1"><label class="text-sm font-medium"> </label> <p class="text-xs text-m3-on-surface-variant"> </p></div> <!></li>`),E=n(`<ul class="flex max-w-md flex-col divide-y divide-m3-outline-variant"></ul>`);function D(e){let n=a(),o=[{key:`notifications`,label:`Notifications`,hint:`Get told when someone assigns you a task.`},{key:`digest`,label:`Weekly digest`,hint:`A summary of your projects every Monday.`},{key:`sounds`,label:`Sounds`,hint:`Play a sound when a task is done.`}],c=_({notifications:!0,digest:!1,sounds:!1});var l=E();y(l,21,()=>o,e=>e.key,(e,a)=>{var o=T(),l=t(o),u=t(l),p=v(u,!0),g=m(u,2),_=v(g,!0);r(l);var y=m(l,2);S(y,{get id(){return`${n}-${f(a).key??``}`},get"aria-describedby"(){return`${n}-${f(a).key??``}-hint`},get checked(){return c[f(a).key]},set checked(e){c[f(a).key]=e}}),r(o),d(()=>{h(u,`for`,`${n}-${f(a).key??``}`),i(p,f(a).label),h(g,`id`,`${n}-${f(a).key??``}-hint`),i(_,f(a).hint)}),s(e,o)}),r(l),s(e,l)}var O=`<script lang="ts">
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
`,A=e({docs:()=>j}),j={intro:`Switches turn a single setting on or off, and the change takes effect right away.`,examples:[{title:`Settings`,description:"Name each switch with a `<label>`, which also toggles it when clicked, and connect any explanation with `aria-describedby`.",source:k,component:D},{title:`In a form`,description:"Switch is a checkbox underneath, so it submits its `name` and `value` with a form when it's on, and `required` works too.",source:O,component:w}],accessibility:['Switch renders `<input type="checkbox" role="switch">`, so screen readers announce it as a switch that\'s on or off, and Space toggles it.',"Give it a name with a `<label>` or `aria-label`.",`Off, the edge and thumb contrast at least 3:1 with the page; on, the track fills with the switch's color. The thumb's position shows the state too, so it doesn't rely on color alone.`,"From `sm` up, a switch is at least 24 pixels tall, the smallest comfortable target."],api:[{rows:[{name:`checked`,type:`boolean`,default:`false`,description:`Bindable. Whether the switch is on.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the track when on. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The track, 16×28, 24×40, 28×48, 32×52 or 36×60 pixels, sits inside the shared row of the same size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`Corner rounding, for the track and its thumb.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the switch. Your classes override the switch's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `name`, `value`, `required`, `disabled` and `onchange`."}]};export{A as n,j as t};