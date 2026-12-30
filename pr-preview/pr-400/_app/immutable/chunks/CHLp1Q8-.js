import{n}from"./BLXQ4ufn.js";import{$ as S,B as e,C,Et as i,I as a,N as o,R as s,Tt as c,V as l,W as u,Z as d,bt as m,et as p,f,ft as h,lt as g,nt as _,pt as v,tt as y,yt as b}from"./5qOUCoW0.js";import{n as x}from"./CDzUtwvK.js";import{t}from"./BPYvTnca.js";var r=s(`<form class="flex w-full max-w-sm flex-col gap-3"><label class="flex items-center gap-3 text-sm"><!> Make the project public</label> <label class="flex items-center gap-3 text-sm"><!> I agree to the terms (required)</label> <!> <p class="text-sm" aria-live="polite"> </p></form>`),w=s(`<li class="flex items-center gap-4 py-3"><div class="flex-1"><label class="text-sm font-medium"> </label> <p class="text-xs text-m3-on-surface-variant"> </p></div> <!></li>`),T=s(`<ul class="flex max-w-md flex-col divide-y divide-m3-outline-variant"></ul>`),E=n({docs:()=>D}),D={intro:`Switches turn a single setting on or off, and the change takes effect right away.`,examples:[{title:`Settings`,description:"Name each switch with a `<label>`, which also toggles it when clicked, and connect any explanation with `aria-describedby`.",source:`<script lang="ts">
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
`,component:function(n){let s=e(),c=[{key:`notifications`,label:`Notifications`,hint:`Get told when someone assigns you a task.`},{key:`digest`,label:`Weekly digest`,hint:`A summary of your projects every Monday.`},{key:`sounds`,label:`Sounds`,hint:`Play a sound when a task is done.`}],l=y({notifications:!0,digest:!1,sounds:!1});var u=T();C(u,21,()=>c,n=>n.key,(n,e)=>{var C=w(),c=d(C),u=d(c),m=S(u,!0),h=p(u,2),v=S(h,!0);i(c);var y=p(c,2);t(y,{get id(){return`${s}-${_(e).key??``}`},get"aria-describedby"(){return`${s}-${_(e).key??``}-hint`},get checked(){return l[_(e).key]},set checked(n){l[_(e).key]=n}}),i(C),g(()=>{f(u,`for`,`${s}-${_(e).key??``}`),o(m,_(e).label),f(h,`id`,`${s}-${_(e).key??``}-hint`),o(v,_(e).hint)}),a(n,C)}),i(u),a(n,u)}},{title:`In a form`,description:"Switch is a checkbox underneath, so it submits its `name` and `value` with a form when it's on, and `required` works too.",source:`<script lang="ts">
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
`,component:function(n,e){m(e,!0);let C=v(void 0);var s=r(),f=d(s),y=d(f);t(y,{name:`public`}),c(),i(f);var w=p(f,2),T=d(w);t(T,{name:`terms`,required:!0}),c(),i(w);var E=p(w,2);x(E,{type:`submit`,variant:`filled`,class:`self-start`,children:(n,S)=>{c();var e=l(`Save`);a(n,e)},$$slots:{default:!0}});var D=p(E,2),O=S(D,!0);i(s),g(()=>o(O,_(C)?`Submitted: ${_(C)}`:`Not submitted yet`)),u(`submit`,s,n=>{n.preventDefault();let S=new FormData(n.currentTarget);h(C,[...S.keys()].join(`, `)||`nothing`,!0)}),a(n,s),b()}}],accessibility:['Switch renders `<input type="checkbox" role="switch">`, so screen readers announce it as a switch that\'s on or off, and Space toggles it.',"Give it a name with a `<label>` or `aria-label`.",`Off, the edge and thumb contrast at least 3:1 with the page; on, the track fills with the switch's color. The thumb's position shows the state too, so it doesn't rely on color alone.`,"From `sm` up, a switch is at least 24 pixels tall, the smallest comfortable target."],api:[{rows:[{name:`checked`,type:`boolean`,default:`false`,description:`Bindable. Whether the switch is on.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the track when on. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"lg"`,description:`The track, 16×28, 24×40, 28×48, 32×52 or 36×60 pixels, sits inside the shared row of the same size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`Corner rounding, for the track and its thumb.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the switch. Your classes override the switch's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `name`, `value`, `required`, `disabled` and `onchange`."}]};export{E as n,D as t};