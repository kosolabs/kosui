import{n}from"./BLXQ4ufn.js";import{$ as S,B as e,C,Ct as i,H as a,K as o,Ot as s,P as c,R as l,St as u,U as d,dt as p,f,ht as m,it as h,kt as g,mt as _,nt as v,rt as y,tt as b}from"./DJf6i8BK.js";import{n as x}from"./_iRIJbyT.js";import{t}from"./C5nnCrxM.js";var r=e(`<form class="flex w-full max-w-sm flex-col gap-3"><label class="flex items-center gap-3 text-sm"><!> Make the project public</label> <label class="flex items-center gap-3 text-sm"><!> I agree to the terms (required)</label> <!> <p class="text-sm" aria-live="polite"> </p></form>`),w=e(`<li class="flex items-center gap-4 py-3"><div class="flex-1"><label class="text-sm font-medium"> </label> <p class="text-xs text-m3-on-surface-variant"> </p></div> <!></li>`),T=e(`<ul class="flex max-w-md flex-col divide-y divide-m3-outline-variant"></ul>`),E=n({docs:()=>D}),D={intro:`Switches turn a single setting on or off, and the change takes effect right away.`,examples:[{title:`Settings`,description:"Name each switch with a `<label>`, which also toggles it when clicked, and connect any explanation with `aria-describedby`.",source:`<script lang="ts">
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
`,component:function(n){let e=a(),i=[{key:`notifications`,label:`Notifications`,hint:`Get told when someone assigns you a task.`},{key:`digest`,label:`Weekly digest`,hint:`A summary of your projects every Monday.`},{key:`sounds`,label:`Sounds`,hint:`Play a sound when a task is done.`}],o=y({notifications:!0,digest:!1,sounds:!1});var s=T();C(s,21,()=>i,n=>n.key,(n,C)=>{var i=w(),a=S(i),s=S(a),u=b(s,!0),d=v(s,2),m=b(d,!0);g(a);var _=v(a,2);t(_,{get id(){return`${e}-${h(C).key??``}`},get"aria-describedby"(){return`${e}-${h(C).key??``}-hint`},get checked(){return o[h(C).key]},set checked(n){o[h(C).key]=n}}),g(i),p(()=>{f(s,`for`,`${e}-${h(C).key??``}`),c(u,h(C).label),f(d,`id`,`${e}-${h(C).key??``}-hint`),c(m,h(C).hint)}),l(n,i)}),g(s),l(n,s)}},{title:`In a form`,description:"Switch is a checkbox underneath, so it submits its `name` and `value` with a form when it's on, and `required` works too.",source:`<script lang="ts">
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
`,component:function(n,e){i(e,!0);let C=m(void 0);var a=r(),f=S(a),y=S(f);t(y,{name:`public`}),s(),g(f);var w=v(f,2),T=S(w);t(T,{name:`terms`,required:!0}),s(),g(w);var E=v(w,2);x(E,{type:`submit`,variant:`filled`,class:`self-start`,children:(n,S)=>{s();var e=d(`Save`);l(n,e)},$$slots:{default:!0}});var D=v(E,2),O=b(D,!0);g(a),p(()=>c(O,h(C)?`Submitted: ${h(C)}`:`Not submitted yet`)),o(`submit`,a,n=>{n.preventDefault();let S=new FormData(n.currentTarget);_(C,[...S.keys()].join(`, `)||`nothing`,!0)}),l(n,a),u()}}],accessibility:['Switch renders `<input type="checkbox" role="switch">`, so screen readers announce it as a switch that\'s on or off, and Space toggles it.',"Give it a name with a `<label>` or `aria-label`.",`Off, the edge and thumb contrast at least 3:1 with the page; on, the track fills with the switch's color. The thumb's position shows the state too, so it doesn't rely on color alone.`,"From `sm` up, a switch is at least 24 pixels tall, the smallest comfortable target."],api:[{rows:[{name:`checked`,type:`boolean`,default:`false`,description:`Bindable. Whether the switch is on.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the track when on. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"lg"`,description:`The track, 16×28, 24×40, 28×48, 32×52 or 36×60 pixels, sits inside the shared row of the same size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`Corner rounding, for the track and its thumb.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the switch. Your classes override the switch's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `name`, `value`, `required`, `disabled` and `onchange`."}]};export{E as n,D as t};