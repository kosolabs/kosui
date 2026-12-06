import{n as e}from"./XKyaHtl9.js";import{E as t,F as n,G as r,K as i,Q as a,St as o,U as s,V as c,Y as l,bt as u,ct as d,dt as f,ft as p,lt as m,ot as h,p as g,rt as _,ut as v,xt as y,yt as b}from"./DE1w6tlj.js";import{n as x}from"./CRQpPrUW.js";import{t as S}from"./yW3KgXBI.js";var C=s(`<form class="flex w-full max-w-sm flex-col gap-3"><label class="flex items-center gap-3 text-sm"><!> Make the project public</label> <label class="flex items-center gap-3 text-sm"><!> I agree to the terms (required)</label> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function w(e,t){u(t,!0);let r=p(void 0);var s=C(),g=h(s),v=h(g);S(v,{name:`public`}),y(),o(g);var w=m(g,2),T=h(w);S(T,{name:`terms`,required:!0}),y(),o(w);var E=m(w,2);x(E,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,t)=>{y();var n=i(`Save`);c(e,n)},$$slots:{default:!0}});var D=m(E,2),O=d(D,!0);o(s),_(()=>n(O,a(r)?`Submitted: ${a(r)}`:`Not submitted yet`)),l(`submit`,s,e=>{e.preventDefault();let t=new FormData(e.currentTarget);f(r,[...t.keys()].join(`, `)||`nothing`,!0)}),c(e,s),b()}var T=s(`<li class="flex items-center gap-4 py-3"><div class="flex-1"><label class="text-sm font-medium"> </label> <p class="text-xs text-m3-on-surface-variant"> </p></div> <!></li>`),E=s(`<ul class="flex max-w-md flex-col divide-y divide-m3-outline-variant"></ul>`);function D(e){let i=r(),s=[{key:`notifications`,label:`Notifications`,hint:`Get told when someone assigns you a task.`},{key:`digest`,label:`Weekly digest`,hint:`A summary of your projects every Monday.`},{key:`sounds`,label:`Sounds`,hint:`Play a sound when a task is done.`}],l=v({notifications:!0,digest:!1,sounds:!1});var u=E();t(u,21,()=>s,e=>e.key,(e,t)=>{var r=T(),s=h(r),u=h(s),f=d(u,!0),p=m(u,2),v=d(p,!0);o(s);var y=m(s,2);S(y,{get id(){return`${i}-${a(t).key??``}`},get"aria-describedby"(){return`${i}-${a(t).key??``}-hint`},get checked(){return l[a(t).key]},set checked(e){l[a(t).key]=e}}),o(r),_(()=>{g(u,`for`,`${i}-${a(t).key??``}`),n(f,a(t).label),g(p,`id`,`${i}-${a(t).key??``}-hint`),n(v,a(t).hint)}),c(e,r)}),o(u),c(e,u)}var O=`<script lang="ts">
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