import{n as e}from"./BLXQ4ufn.js";import{$ as r,B as n,C,Ct as i,H,K,Ot as s,P,R,St as T,U,a,dt as p,et as m,f,ht as g,it as _,j,kt as y,mt as b,n as A,nt as S,t,tt as w,u,vt as E,yt as D}from"./DJf6i8BK.js";import{C as O,n as k,x}from"./_iRIJbyT.js";var[v,M]=D(),N={xs:`size-4`,sm:`size-5`,md:`size-5.5`,lg:`size-6.5`,xl:`size-7.5`},c={primary:`text-m3-primary`,secondary:`text-m3-secondary`,tertiary:`text-m3-tertiary`,error:`text-m3-error ring-current`,plain:`text-m3-on-surface`,inherit:`ring-current`},F=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`class`]),I=n(`<input/>`);function L(e,r){i(r,!0);let n=t(r,`el`,15),C=A(r,F),H=v();var K=I();u(K,(e,n,C)=>({type:`radio`,name:H.name,value:e,checked:H.value===r.value,class:n,...C}),[()=>String(r.value),()=>O(`relative inline-block shrink-0 cursor-pointer appearance-none rounded-full align-middle ring-2 ring-m3-on-surface-variant ring-inset before:absolute before:inset-1/4 before:scale-0 before:rounded-full before:bg-current checked:ring-current checked:before:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-38 motion-safe:checked:before:transition-transform motion-safe:checked:before:duration-300 motion-safe:checked:before:ease-out`,c[H.color],N[H.size],r.class),()=>x(C,{onchange:()=>H.select(r.value)})],void 0,void 0,void 0,!0),a(K,e=>n(e),()=>n()),R(e,K),T()}var l=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`onChange`,`name`,`children`,`el`,`class`,`color`,`size`]),z=n(`<fieldset><!></fieldset>`);function B(e,n){let C=H();i(n,!0);let K=t(n,`value`,15),s=t(n,`el`,15),P=t(n,`color`,3,`primary`),U=t(n,`size`,3,`sm`),p=A(n,l);M({get value(){return K()},get name(){return n.name??C},get color(){return P()},get size(){return U()},select(e){K(e),n.onChange?.(e)}});var m=z();u(m,e=>({role:`radiogroup`,class:e,...p}),[()=>O(`flex flex-col gap-3`,n.class)]);var f=r(m);j(f,()=>n.children),y(m),a(m,e=>s(e),()=>s()),R(e,m),T()}var V=n(`<label class="flex items-center gap-3 text-sm"><!> </label>`),h=n(`<legend class="mb-3 text-sm font-medium">Size (required)</legend> <!>`,1),d=n(`<form class="flex w-full max-w-sm flex-col gap-3"><!> <!> <p class="text-sm" aria-live="polite"> </p></form>`),W=n(`<div class="flex items-start gap-3"><!> <div><label class="block text-sm font-medium"> </label> <p class="text-xs text-m3-on-surface-variant"> </p></div></div>`),G=n(`<legend class="mb-3 text-sm font-medium">Plan</legend> <!> <p class="text-sm" aria-live="polite"> </p>`,1),o=e({docs:()=>q}),q={intro:`Radio groups pick one option from a list, usually in a form, where options can have longer labels and explanations. For a few short options that take effect right away, like a view or a mode, use a [Button Group](/button-group).`,examples:[{title:`Options with explanations`,description:"Name each radio with a `<label>` and connect its explanation with `aria-describedby`.",source:`<script lang="ts">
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
`,component:function(e){let n=H(),i=[{value:`free`,label:`Free`,hint:`Up to three projects.`},{value:`pro`,label:`Pro`,hint:`Unlimited projects and history, $8 a month.`},{value:`team`,label:`Team`,hint:`Everything in Pro, plus shared billing, $20 a month.`}],K=g(`free`);B(e,{class:`w-full max-w-sm`,get value(){return _(K)},set value(e){b(K,e,!0)},children:(e,H)=>{var s=G(),T=S(m(s),2);C(T,17,()=>i,e=>e.value,(e,C)=>{var i=W(),H=r(i);L(H,{get value(){return _(C).value},get id(){return`${n}-${_(C).value??``}`},get"aria-describedby"(){return`${n}-${_(C).value??``}-hint`}});var K=S(H,2),s=r(K),T=w(s,!0),U=S(s,2),a=w(U,!0);y(K),y(i),p(()=>{f(s,`for`,`${n}-${_(C).value??``}`),P(T,_(C).label),f(U,`id`,`${n}-${_(C).value??``}-hint`),P(a,_(C).hint)}),R(e,i)});var U=S(T,2),a=w(U);p(()=>P(a,`Plan: ${_(K)??``}`)),R(e,s)},$$slots:{default:!0}})}},{title:`In a form`,description:"With a `name`, the group submits its value with a form. Put `required` on its radios to make choosing one required.",source:`<script lang="ts">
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
`,component:function(e,n){i(n,!0);let H=[`Small`,`Medium`,`Large`],a=g(void 0);var f=d(),j=r(f);B(j,{name:`size`,children:(e,n)=>{var i=h(),K=S(m(i),2);C(K,16,()=>H,e=>e,(e,n)=>{var C=V(),i=r(C);{let e=E(()=>n.toLowerCase());L(i,{get value(){return _(e)},required:!0})}var H=S(i);y(C),p(()=>P(H,` ${n??``}`)),R(e,C)}),R(e,i)},$$slots:{default:!0}});var A=S(j,2);k(A,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,r)=>{s();var n=U(`Add to cart`);R(e,n)},$$slots:{default:!0}});var t=S(A,2),u=w(t,!0);y(f),p(()=>P(u,_(a)?`Submitted size=${_(a)}`:`Not submitted yet`)),K(`submit`,f,e=>{e.preventDefault(),b(a,new FormData(e.currentTarget).get(`size`)?.toString(),!0)}),R(e,f),T()}}],accessibility:["A radio group is a `<fieldset>` with the `radiogroup` role, holding native radio buttons. Tab moves into the group once, onto the chosen radio, and the arrow keys move between radios and choose them.","Name the group with a `<legend>` as its first child, and each radio with a `<label>`. Wrap the radio and its text in the `<label>`, so clicking the text chooses it too and the target is bigger than the circle.",`Unchosen, the ring contrasts at least 3:1 with the page; chosen, it takes the group's color and gains a dot, so it doesn't rely on color alone.`,"`disabled` on the group disables every radio in it, as it does on any `<fieldset>`."],api:[{name:`RadioGroup`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen radio's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a radio.`},{name:`name`,type:`string`,description:`The name the value submits under in a form. Without it, the group has a generated name.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the chosen radio. Error and inherit color the unchosen rings too. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`Each radio, 16, 20, 22, 26 or 30 pixels across, sits inside the shared row of the same size.`},{name:`el`,type:`HTMLFieldSetElement`,description:"Bindable. The group's `<fieldset>`."},{name:`class`,type:`ClassValue`,description:"Classes for the group, a column by default. Use `flex-row` to lay the radios out in a row."}],note:"Every other attribute, event handler and attachment passes through to the `<fieldset>`, including `disabled`."},{name:`Radio`,rows:[{name:`value`,type:`T`,description:`The value the group takes when this radio is chosen.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The radio `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the radio. Your classes override the radio's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `required`, `disabled` and `aria-describedby`."}]};export{L as i,o as n,B as r,q as t};