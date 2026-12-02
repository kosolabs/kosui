import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,J as i,P as a,St as o,T as s,W as c,Z as l,_t as u,a as d,bt as f,ct as p,d as m,dt as h,ft as g,j as _,lt as v,mt as y,n as b,nt as x,ot as S,p as C,st as w,t as T,xt as E,yt as D}from"./D64341MQ.js";import{g as O,n as k,v as A}from"./Cu2MsOBp.js";var[j,M]=u(),N={xs:`size-4`,sm:`size-5`,md:`size-5.5`,lg:`size-6.5`,xl:`size-7.5`},P={primary:`text-m3-primary`,secondary:`text-m3-secondary`,tertiary:`text-m3-tertiary`,error:`text-m3-error ring-current`,plain:`text-m3-on-surface`,inherit:`ring-current`},F=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`class`]),I=r(`<input/>`);function L(e,n){f(n,!0);let r=T(n,`el`,15),i=b(n,F),a=j();var o=I();m(o,(e,t,r)=>({type:`radio`,name:a.name,value:e,checked:a.value===n.value,class:t,...r}),[()=>String(n.value),()=>A(`relative inline-block shrink-0 cursor-pointer appearance-none rounded-full align-middle ring-2 ring-m3-on-surface-variant ring-inset before:absolute before:inset-1/4 before:rounded-full checked:ring-current checked:before:bg-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-38`,P[a.color],N[a.size],n.class),()=>O(i,{onchange:()=>a.select(n.value)})],void 0,void 0,void 0,!0),d(o,e=>r(e),()=>r()),t(e,o),D()}var R=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`onChange`,`name`,`children`,`el`,`class`,`color`,`size`]),z=r(`<fieldset><!></fieldset>`);function B(e,n){let r=c();f(n,!0);let i=T(n,`value`,15),a=T(n,`el`,15),s=T(n,`color`,3,`primary`),l=T(n,`size`,3,`sm`),u=b(n,R);M({get value(){return i()},get name(){return n.name??r},get color(){return s()},get size(){return l()},select(e){i(e),n.onChange?.(e)}});var p=z();m(p,e=>({role:`radiogroup`,class:e,...u}),[()=>A(`flex flex-col gap-3`,n.class)]);var h=S(p);_(h,()=>n.children),o(p),d(p,e=>a(e),()=>a()),t(e,p),D()}var V=r(`<label class="flex items-center gap-3 text-sm"><!> </label>`),H=r(`<legend class="mb-3 text-sm font-medium">Size (required)</legend> <!>`,1),U=r(`<form class="flex w-full max-w-sm flex-col gap-3"><!> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function W(e,r){f(r,!0);let c=[`Small`,`Medium`,`Large`],u=g(void 0);var d=U(),m=S(d);B(m,{name:`size`,children:(e,n)=>{var r=H(),i=v(w(r),2);s(i,16,()=>c,e=>e,(e,n)=>{var r=V(),i=S(r);{let e=y(()=>n.toLowerCase());L(i,{get value(){return l(e)},required:!0})}var s=v(i);o(r),x(()=>a(s,` ${n??``}`)),t(e,r)}),t(e,r)},$$slots:{default:!0}});var _=v(m,2);k(_,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,r)=>{E();var i=n(`Add to cart`);t(e,i)},$$slots:{default:!0}});var b=v(_,2),C=p(b,!0);o(d),x(()=>a(C,l(u)?`Submitted size=${l(u)}`:`Not submitted yet`)),i(`submit`,d,e=>{e.preventDefault(),h(u,new FormData(e.currentTarget).get(`size`)?.toString(),!0)}),t(e,d),D()}var G=r(`<div class="flex items-start gap-3"><!> <div><label class="block text-sm font-medium"> </label> <p class="text-xs text-m3-on-surface-variant"> </p></div></div>`),K=r(`<legend class="mb-3 text-sm font-medium">Plan</legend> <!> <p class="text-sm" aria-live="polite"> </p>`,1);function q(e){let n=c(),r=[{value:`free`,label:`Free`,hint:`Up to three projects.`},{value:`pro`,label:`Pro`,hint:`Unlimited projects and history, $8 a month.`},{value:`team`,label:`Team`,hint:`Everything in Pro, plus shared billing, $20 a month.`}],i=g(`free`);B(e,{class:`w-full max-w-sm`,get value(){return l(i)},set value(e){h(i,e,!0)},children:(e,c)=>{var u=K(),d=v(w(u),2);s(d,17,()=>r,e=>e.value,(e,r)=>{var i=G(),s=S(i);L(s,{get value(){return l(r).value},get id(){return`${n}-${l(r).value??``}`},get"aria-describedby"(){return`${n}-${l(r).value??``}-hint`}});var c=v(s,2),u=S(c),d=p(u,!0),f=v(u,2),m=p(f,!0);o(c),o(i),x(()=>{C(u,`for`,`${n}-${l(r).value??``}`),a(d,l(r).label),C(f,`id`,`${n}-${l(r).value??``}-hint`),a(m,l(r).hint)}),t(e,i)});var f=v(d,2),m=p(f);x(()=>a(m,`Plan: ${l(i)??``}`)),t(e,u)},$$slots:{default:!0}})}var J=`<script lang="ts">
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