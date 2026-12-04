import{n as e}from"./XKyaHtl9.js";import{E as t,F as n,G as r,K as i,M as a,Q as o,St as s,U as c,V as l,Y as u,_t as d,a as f,bt as p,ct as m,d as h,dt as g,ft as _,lt as v,mt as y,n as b,ot as x,p as S,rt as C,st as w,t as T,xt as E,yt as D}from"./DE1w6tlj.js";import{b as O,n as k,v as A}from"./CRQpPrUW.js";var[j,M]=d(),N={xs:`size-4`,sm:`size-5`,md:`size-5.5`,lg:`size-6.5`,xl:`size-7.5`},P={primary:`text-m3-primary`,secondary:`text-m3-secondary`,tertiary:`text-m3-tertiary`,error:`text-m3-error ring-current`,plain:`text-m3-on-surface`,inherit:`ring-current`},F=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`class`]),I=c(`<input/>`);function L(e,t){p(t,!0);let n=T(t,`el`,15),r=b(t,F),i=j();var a=I();h(a,(e,n,r)=>({type:`radio`,name:i.name,value:e,checked:i.value===t.value,class:n,...r}),[()=>String(t.value),()=>O(`relative inline-block shrink-0 cursor-pointer appearance-none rounded-full align-middle ring-2 ring-m3-on-surface-variant ring-inset before:absolute before:inset-1/4 before:rounded-full checked:ring-current checked:before:bg-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-38`,P[i.color],N[i.size],t.class),()=>A(r,{onchange:()=>i.select(t.value)})],void 0,void 0,void 0,!0),f(a,e=>n(e),()=>n()),l(e,a),D()}var R=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`onChange`,`name`,`children`,`el`,`class`,`color`,`size`]),z=c(`<fieldset><!></fieldset>`);function B(e,t){let n=r();p(t,!0);let i=T(t,`value`,15),o=T(t,`el`,15),c=T(t,`color`,3,`primary`),u=T(t,`size`,3,`sm`),d=b(t,R);M({get value(){return i()},get name(){return t.name??n},get color(){return c()},get size(){return u()},select(e){i(e),t.onChange?.(e)}});var m=z();h(m,e=>({role:`radiogroup`,class:e,...d}),[()=>O(`flex flex-col gap-3`,t.class)]);var g=x(m);a(g,()=>t.children),s(m),f(m,e=>o(e),()=>o()),l(e,m),D()}var V=c(`<label class="flex items-center gap-3 text-sm"><!> </label>`),H=c(`<legend class="mb-3 text-sm font-medium">Size (required)</legend> <!>`,1),U=c(`<form class="flex w-full max-w-sm flex-col gap-3"><!> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function W(e,r){p(r,!0);let a=[`Small`,`Medium`,`Large`],c=_(void 0);var d=U(),f=x(d);B(f,{name:`size`,children:(e,r)=>{var i=H(),c=v(w(i),2);t(c,16,()=>a,e=>e,(e,t)=>{var r=V(),i=x(r);{let e=y(()=>t.toLowerCase());L(i,{get value(){return o(e)},required:!0})}var a=v(i);s(r),C(()=>n(a,` ${t??``}`)),l(e,r)}),l(e,i)},$$slots:{default:!0}});var h=v(f,2);k(h,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,t)=>{E();var n=i(`Add to cart`);l(e,n)},$$slots:{default:!0}});var b=v(h,2),S=m(b,!0);s(d),C(()=>n(S,o(c)?`Submitted size=${o(c)}`:`Not submitted yet`)),u(`submit`,d,e=>{e.preventDefault(),g(c,new FormData(e.currentTarget).get(`size`)?.toString(),!0)}),l(e,d),D()}var G=c(`<div class="flex items-start gap-3"><!> <div><label class="block text-sm font-medium"> </label> <p class="text-xs text-m3-on-surface-variant"> </p></div></div>`),K=c(`<legend class="mb-3 text-sm font-medium">Plan</legend> <!> <p class="text-sm" aria-live="polite"> </p>`,1);function q(e){let i=r(),a=[{value:`free`,label:`Free`,hint:`Up to three projects.`},{value:`pro`,label:`Pro`,hint:`Unlimited projects and history, $8 a month.`},{value:`team`,label:`Team`,hint:`Everything in Pro, plus shared billing, $20 a month.`}],c=_(`free`);B(e,{class:`w-full max-w-sm`,get value(){return o(c)},set value(e){g(c,e,!0)},children:(e,r)=>{var u=K(),d=v(w(u),2);t(d,17,()=>a,e=>e.value,(e,t)=>{var r=G(),a=x(r);L(a,{get value(){return o(t).value},get id(){return`${i}-${o(t).value??``}`},get"aria-describedby"(){return`${i}-${o(t).value??``}-hint`}});var c=v(a,2),u=x(c),d=m(u,!0),f=v(u,2),p=m(f,!0);s(c),s(r),C(()=>{S(u,`for`,`${i}-${o(t).value??``}`),n(d,o(t).label),S(f,`id`,`${i}-${o(t).value??``}-hint`),n(p,o(t).hint)}),l(e,r)});var f=v(d,2),p=m(f);C(()=>n(p,`Plan: ${o(c)??``}`)),l(e,u)},$$slots:{default:!0}})}var J=`<script lang="ts">
  import { Button, Radio, RadioGroup } from "#lib/index.js";

  const SIZES = ["Small", "Medium", "Large"];

  let submitted: string | undefined = $state();
<\/script>

<form
  class="flex w-full max-w-sm flex-col gap-3"
  onsubmit={(event) => {
    event.preventDefault();
    submitted = new FormData(event.currentTarget).get("size")?.toString();
  }}
>
  <RadioGroup name="size">
    <legend class="mb-3 text-sm font-medium">Size (required)</legend>
    {#each SIZES as size (size)}
      <label class="flex items-center gap-3 text-sm">
        <Radio value={size.toLowerCase()} required />
        {size}
      </label>
    {/each}
  </RadioGroup>
  <Button type="submit" variant="filled" class="self-start">Add to cart</Button>
  <p class="text-sm" aria-live="polite">
    {submitted ? \`Submitted size=\${submitted}\` : "Not submitted yet"}
  </p>
</form>
`,Y=`<script lang="ts">
  import { Radio, RadioGroup } from "#lib/index.js";

  const PLANS = [
    { value: "free", label: "Free", hint: "Up to three projects." },
    {
      value: "pro",
      label: "Pro",
      hint: "Unlimited projects and history, $8 a month.",
    },
    {
      value: "team",
      label: "Team",
      hint: "Everything in Pro, plus shared billing, $20 a month.",
    },
  ];

  const id = $props.id();
  let plan = $state("free");
<\/script>

<RadioGroup bind:value={plan} class="w-full max-w-sm">
  <legend class="mb-3 text-sm font-medium">Plan</legend>
  {#each PLANS as option (option.value)}
    <div class="flex items-start gap-3">
      <Radio
        value={option.value}
        id="{id}-{option.value}"
        aria-describedby="{id}-{option.value}-hint"
      />
      <div>
        <label for="{id}-{option.value}" class="block text-sm font-medium">
          {option.label}
        </label>
        <p
          id="{id}-{option.value}-hint"
          class="text-xs text-m3-on-surface-variant"
        >
          {option.hint}
        </p>
      </div>
    </div>
  {/each}
  <p class="text-sm" aria-live="polite">Plan: {plan}</p>
</RadioGroup>
`,X=e({docs:()=>Z}),Z={intro:`Radio groups pick one option from a list, usually in a form, where options can have longer labels and explanations. For a few short options that take effect right away, like a view or a mode, use a [Toggle Group](/toggles).`,examples:[{title:`Options with explanations`,description:"Name each radio with a `<label>` and connect its explanation with `aria-describedby`.",source:Y,component:q},{title:`In a form`,description:"With a `name`, the group submits its value with a form. Put `required` on its radios to make choosing one required.",source:J,component:W}],accessibility:["A radio group is a `<fieldset>` with the `radiogroup` role, holding native radio buttons. Tab moves into the group once, onto the chosen radio, and the arrow keys move between radios and choose them.","Name the group with a `<legend>` as its first child, and each radio with a `<label>`. Wrap the radio and its text in the `<label>`, so clicking the text chooses it too and the target is bigger than the circle.",`Unchosen, the ring contrasts at least 3:1 with the page; chosen, it takes the group's color and gains a dot, so it doesn't rely on color alone.`,"`disabled` on the group disables every radio in it, as it does on any `<fieldset>`."],api:[{name:`RadioGroup`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen radio's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a radio.`},{name:`name`,type:`string`,description:`The name the value submits under in a form. Without it, the group has a generated name.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the chosen radio. Error and inherit color the unchosen rings too. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`Each radio, 16, 20, 22, 26 or 30 pixels across, sits inside the shared row of the same size.`},{name:`el`,type:`HTMLFieldSetElement`,description:"Bindable. The group's `<fieldset>`."},{name:`class`,type:`ClassValue`,description:"Classes for the group, a column by default. Use `flex-row` to lay the radios out in a row."}],note:"Every other attribute, event handler and attachment passes through to the `<fieldset>`, including `disabled`."},{name:`Radio`,rows:[{name:`value`,type:`T`,description:`The value the group takes when this radio is chosen.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The radio `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the radio. Your classes override the radio's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `required`, `disabled` and `aria-describedby`."}]};export{L as i,X as n,B as r,Z as t};