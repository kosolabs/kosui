import{n}from"./BLXQ4ufn.js";import{C,Dt as e,Et as r,G as i,H as a,L as o,P as s,Q as c,V as l,bt as u,et as d,f,mt as p,nt as m,pt as h,rt as g,tt as _,ut as v,xt as y,z as b}from"./BfAz6tnD.js";import{n as x}from"./gkDgEVcP.js";import{t}from"./DFw_utBG.js";var S=b(`<form class="flex w-full max-w-sm flex-col gap-3"><label class="flex items-center gap-3 text-sm"><!> Make the project public</label> <label class="flex items-center gap-3 text-sm"><!> I agree to the terms (required)</label> <!> <p class="text-sm" aria-live="polite"> </p></form>`),w=b(`<li class="flex items-center gap-4 py-3"><div class="flex-1"><label class="text-sm font-medium"> </label> <p class="text-xs text-m3-on-surface-variant"> </p></div> <!></li>`),T=b(`<ul class="flex max-w-md flex-col divide-y divide-m3-outline-variant"></ul>`),E=n({docs:()=>D}),D={intro:`Switches turn a single setting on or off, and the change takes effect right away.`,examples:[{title:`Settings`,description:"Name each switch with a `<label>`, which also toggles it when clicked, and connect any explanation with `aria-describedby`.",source:`<script lang="ts">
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
`,component:function(n){let r=l(),i=[{key:`notifications`,label:`Notifications`,hint:`Get told when someone assigns you a task.`},{key:`digest`,label:`Weekly digest`,hint:`A summary of your projects every Monday.`},{key:`sounds`,label:`Sounds`,hint:`Play a sound when a task is done.`}],a=m({notifications:!0,digest:!1,sounds:!1});var u=T();C(u,21,()=>i,n=>n.key,(n,C)=>{var i=w(),l=c(i),u=c(l),p=d(u,!0),m=_(u,2),h=d(m,!0);e(l);var y=_(l,2);t(y,{get id(){return`${r}-${g(C).key??``}`},get"aria-describedby"(){return`${r}-${g(C).key??``}-hint`},get checked(){return a[g(C).key]},set checked(n){a[g(C).key]=n}}),e(i),v(()=>{f(u,`for`,`${r}-${g(C).key??``}`),s(p,g(C).label),f(m,`id`,`${r}-${g(C).key??``}-hint`),s(h,g(C).hint)}),o(n,i)}),e(u),o(n,u)}},{title:`In a form`,description:"Switch is a checkbox underneath, so it submits its `name` and `value` with a form when it's on, and `required` works too.",source:`<script lang="ts">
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
`,component:function(n,C){y(C,!0);let l=p(void 0);var f=S(),m=c(f),b=c(m);t(b,{name:`public`}),r(),e(m);var w=_(m,2),T=c(w);t(T,{name:`terms`,required:!0}),r(),e(w);var E=_(w,2);x(E,{type:`submit`,variant:`filled`,class:`self-start`,children:(n,C)=>{r();var e=a(`Save`);o(n,e)},$$slots:{default:!0}});var D=_(E,2),O=d(D,!0);e(f),v(()=>s(O,g(l)?`Submitted: ${g(l)}`:`Not submitted yet`)),i(`submit`,f,n=>{n.preventDefault();let C=new FormData(n.currentTarget);h(l,[...C.keys()].join(`, `)||`nothing`,!0)}),o(n,f),u()}}],accessibility:['Switch renders `<input type="checkbox" role="switch">`, so screen readers announce it as a switch that\'s on or off, and Space toggles it.',"Give it a name with a `<label>` or `aria-label`.",`Off, the edge and thumb contrast at least 3:1 with the page; on, the track fills with the switch's color. The thumb's position shows the state too, so it doesn't rely on color alone.`,"From `sm` up, a switch is at least 24 pixels tall, the smallest comfortable target."],api:[{rows:[{name:`checked`,type:`boolean`,default:`false`,description:`Bindable. Whether the switch is on.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the track when on. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"lg"`,description:`The track, 16×28, 24×40, 28×48, 32×52 or 36×60 pixels, sits inside the shared row of the same size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`Corner rounding, for the track and its thumb.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the switch. Your classes override the switch's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `name`, `value`, `required`, `disabled` and `onchange`."}]};export{E as n,D as t};