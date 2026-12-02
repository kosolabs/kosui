import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,J as i,P as a,T as o,W as s,Z as c,a as l,at as u,bt as d,ct as f,d as p,dt as m,gt as h,j as g,n as _,nt as v,ot as y,p as b,pt as x,st as S,t as C,ut as w,vt as T,xt as E,yt as D}from"./CLlS_O9K.js";import{_ as O,n as k,y as A}from"./C5FeLgoE.js";var[j,M]=h(),N={xs:`size-4`,sm:`size-5`,md:`size-5.5`,lg:`size-6.5`,xl:`size-7.5`},P={primary:`text-m3-primary`,secondary:`text-m3-secondary`,tertiary:`text-m3-tertiary`,error:`text-m3-error ring-current`,plain:`text-m3-on-surface`,inherit:`ring-current`},F=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`class`]),I=r(`<input/>`);function L(e,n){D(n,!0);let r=C(n,`el`,15),i=_(n,F),a=j();var o=I();p(o,(e,t,r)=>({type:`radio`,name:a.name,value:e,checked:a.value===n.value,class:t,...r}),[()=>String(n.value),()=>A(`relative inline-block shrink-0 cursor-pointer appearance-none rounded-full align-middle ring-2 ring-m3-on-surface-variant ring-inset before:absolute before:inset-1/4 before:rounded-full checked:ring-current checked:before:bg-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-38`,P[a.color],N[a.size],n.class),()=>O(i,{onchange:()=>a.select(n.value)})],void 0,void 0,void 0,!0),l(o,e=>r(e),()=>r()),t(e,o),T()}var R=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`onChange`,`name`,`children`,`el`,`class`,`color`,`size`]),z=r(`<fieldset><!></fieldset>`);function B(e,n){let r=s();D(n,!0);let i=C(n,`value`,15),a=C(n,`el`,15),o=C(n,`color`,3,`primary`),c=C(n,`size`,3,`sm`),d=_(n,R);M({get value(){return i()},get name(){return n.name??r},get color(){return o()},get size(){return c()},select(e){i(e),n.onChange?.(e)}});var f=z();p(f,e=>({role:`radiogroup`,class:e,...d}),[()=>A(`flex flex-col gap-3`,n.class)]);var m=u(f);g(m,()=>n.children),E(f),l(f,e=>a(e),()=>a()),t(e,f),T()}var V=r(`<label class="flex items-center gap-3 text-sm"><!> </label>`),H=r(`<legend class="mb-3 text-sm font-medium">Size (required)</legend> <!>`,1),U=r(`<form class="flex w-full max-w-sm flex-col gap-3"><!> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function W(e,r){D(r,!0);let s=[`Small`,`Medium`,`Large`],l=m(void 0);var p=U(),h=u(p);B(h,{name:`size`,children:(e,n)=>{var r=H(),i=f(y(r),2);o(i,16,()=>s,e=>e,(e,n)=>{var r=V(),i=u(r);{let e=x(()=>n.toLowerCase());L(i,{get value(){return c(e)},required:!0})}var o=f(i);E(r),v(()=>a(o,` ${n??``}`)),t(e,r)}),t(e,r)},$$slots:{default:!0}});var g=f(h,2);k(g,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,r)=>{d();var i=n(`Add to cart`);t(e,i)},$$slots:{default:!0}});var _=f(g,2),b=S(_,!0);E(p),v(()=>a(b,c(l)?`Submitted size=${c(l)}`:`Not submitted yet`)),i(`submit`,p,e=>{e.preventDefault(),w(l,new FormData(e.currentTarget).get(`size`)?.toString(),!0)}),t(e,p),T()}var G=r(`<div class="flex items-start gap-3"><!> <div><label class="block text-sm font-medium"> </label> <p class="text-xs text-m3-on-surface-variant"> </p></div></div>`),K=r(`<legend class="mb-3 text-sm font-medium">Plan</legend> <!> <p class="text-sm" aria-live="polite"> </p>`,1);function q(e){let n=s(),r=[{value:`free`,label:`Free`,hint:`Up to three projects.`},{value:`pro`,label:`Pro`,hint:`Unlimited projects and history, $8 a month.`},{value:`team`,label:`Team`,hint:`Everything in Pro, plus shared billing, $20 a month.`}],i=m(`free`);B(e,{class:`w-full max-w-sm`,get value(){return c(i)},set value(e){w(i,e,!0)},children:(e,s)=>{var l=K(),d=f(y(l),2);o(d,17,()=>r,e=>e.value,(e,r)=>{var i=G(),o=u(i);L(o,{get value(){return c(r).value},get id(){return`${n}-${c(r).value??``}`},get"aria-describedby"(){return`${n}-${c(r).value??``}-hint`}});var s=f(o,2),l=u(s),d=S(l,!0),p=f(l,2),m=S(p,!0);E(s),E(i),v(()=>{b(l,`for`,`${n}-${c(r).value??``}`),a(d,c(r).label),b(p,`id`,`${n}-${c(r).value??``}-hint`),a(m,c(r).hint)}),t(e,i)});var p=f(d,2),m=S(p);v(()=>a(m,`Plan: ${c(i)??``}`)),t(e,l)},$$slots:{default:!0}})}var J=`<script lang="ts">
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