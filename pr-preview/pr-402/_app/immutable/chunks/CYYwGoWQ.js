import{n as e}from"./BLXQ4ufn.js";import{$ as t,A,B,C,Et as h,I,N,Q as c,R,Tt as E,V,W,Z as p,_t as m,a,bt as g,et as _,f,ft as y,gt as b,lt as S,n,nt as i,pt as w,t as T,u,yt as D}from"./5qOUCoW0.js";import{C as O,n as k,x}from"./CDzUtwvK.js";var[j,M]=m(),s={xs:`size-4`,sm:`size-5`,md:`size-5.5`,lg:`size-6.5`,xl:`size-7.5`},P={primary:`text-m3-primary`,secondary:`text-m3-secondary`,tertiary:`text-m3-tertiary`,error:`text-m3-error ring-current`,plain:`text-m3-on-surface`,inherit:`ring-current`},F=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`class`]),o=R(`<input/>`);function L(e,t){g(t,!0);let A=T(t,`el`,15),B=n(t,F),C=j();var h=o();u(h,(e,A,B)=>({type:`radio`,name:C.name,value:e,checked:C.value===t.value,class:A,...B}),[()=>String(t.value),()=>O(`relative inline-block shrink-0 cursor-pointer appearance-none rounded-full align-middle ring-2 ring-m3-on-surface-variant ring-inset before:absolute before:inset-1/4 before:scale-0 before:rounded-full before:bg-current checked:ring-current checked:before:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-38 motion-safe:checked:before:transition-transform motion-safe:checked:before:duration-300 motion-safe:checked:before:ease-out`,P[C.color],s[C.size],t.class),()=>x(B,{onchange:()=>C.select(t.value)})],void 0,void 0,void 0,!0),a(h,e=>A(e),()=>A()),I(e,h),D()}var l=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`onChange`,`name`,`children`,`el`,`class`,`color`,`size`]),z=R(`<fieldset><!></fieldset>`);function r(e,t){let C=B();g(t,!0);let N=T(t,`value`,15),c=T(t,`el`,15),R=T(t,`color`,3,`primary`),E=T(t,`size`,3,`sm`),V=n(t,l);M({get value(){return N()},get name(){return t.name??C},get color(){return R()},get size(){return E()},select(e){N(e),t.onChange?.(e)}});var W=z();u(W,e=>({role:`radiogroup`,class:e,...V}),[()=>O(`flex flex-col gap-3`,t.class)]);var m=p(W);A(m,()=>t.children),h(W),a(W,e=>c(e),()=>c()),I(e,W),D()}var d=R(`<label class="flex items-center gap-3 text-sm"><!> </label>`),H=R(`<legend class="mb-3 text-sm font-medium">Size (required)</legend> <!>`,1),U=R(`<form class="flex w-full max-w-sm flex-col gap-3"><!> <!> <p class="text-sm" aria-live="polite"> </p></form>`),v=R(`<div class="flex items-start gap-3"><!> <div><label class="block text-sm font-medium"> </label> <p class="text-xs text-m3-on-surface-variant"> </p></div></div>`),G=R(`<legend class="mb-3 text-sm font-medium">Plan</legend> <!> <p class="text-sm" aria-live="polite"> </p>`,1),K=e({docs:()=>q}),q={intro:`Radio groups pick one option from a list, usually in a form, where options can have longer labels and explanations. For a few short options that take effect right away, like a view or a mode, use a [Button Group](/button-group).`,examples:[{title:`Options with explanations`,description:"Name each radio with a `<label>` and connect its explanation with `aria-describedby`.",source:`<script lang="ts">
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
`,component:function(e){let A=B(),R=[{value:`free`,label:`Free`,hint:`Up to three projects.`},{value:`pro`,label:`Pro`,hint:`Unlimited projects and history, $8 a month.`},{value:`team`,label:`Team`,hint:`Everything in Pro, plus shared billing, $20 a month.`}],E=w(`free`);r(e,{class:`w-full max-w-sm`,get value(){return i(E)},set value(e){y(E,e,!0)},children:(e,B)=>{var V=G(),W=_(c(V),2);C(W,17,()=>R,e=>e.value,(e,B)=>{var C=v(),c=p(C);L(c,{get value(){return i(B).value},get id(){return`${A}-${i(B).value??``}`},get"aria-describedby"(){return`${A}-${i(B).value??``}-hint`}});var R=_(c,2),E=p(R),V=t(E,!0),W=_(E,2),m=t(W,!0);h(R),h(C),S(()=>{f(E,`for`,`${A}-${i(B).value??``}`),N(V,i(B).label),f(W,`id`,`${A}-${i(B).value??``}-hint`),N(m,i(B).hint)}),I(e,C)});var m=_(W,2),a=t(m);S(()=>N(a,`Plan: ${i(E)??``}`)),I(e,V)},$$slots:{default:!0}})}},{title:`In a form`,description:"With a `name`, the group submits its value with a form. Put `required` on its radios to make choosing one required.",source:`<script lang="ts">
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
`,component:function(e,A){g(A,!0);let B=[`Small`,`Medium`,`Large`],R=w(void 0);var m=U(),a=p(m);r(a,{name:`size`,children:(e,t)=>{var A=H(),R=_(c(A),2);C(R,16,()=>B,e=>e,(e,t)=>{var A=d(),B=p(A);{let e=b(()=>t.toLowerCase());L(B,{get value(){return i(e)},required:!0})}var C=_(B);h(A),S(()=>N(C,` ${t??``}`)),I(e,A)}),I(e,A)},$$slots:{default:!0}});var f=_(a,2);k(f,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,t)=>{E();var A=V(`Add to cart`);I(e,A)},$$slots:{default:!0}});var n=_(f,2),T=t(n,!0);h(m),S(()=>N(T,i(R)?`Submitted size=${i(R)}`:`Not submitted yet`)),W(`submit`,m,e=>{e.preventDefault(),y(R,new FormData(e.currentTarget).get(`size`)?.toString(),!0)}),I(e,m),D()}}],accessibility:["A radio group is a `<fieldset>` with the `radiogroup` role, holding native radio buttons. Tab moves into the group once, onto the chosen radio, and the arrow keys move between radios and choose them.","Name the group with a `<legend>` as its first child, and each radio with a `<label>`. Wrap the radio and its text in the `<label>`, so clicking the text chooses it too and the target is bigger than the circle.",`Unchosen, the ring contrasts at least 3:1 with the page; chosen, it takes the group's color and gains a dot, so it doesn't rely on color alone.`,"`disabled` on the group disables every radio in it, as it does on any `<fieldset>`."],api:[{name:`RadioGroup`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen radio's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a radio.`},{name:`name`,type:`string`,description:`The name the value submits under in a form. Without it, the group has a generated name.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the chosen radio. Error and inherit color the unchosen rings too. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`Each radio, 16, 20, 22, 26 or 30 pixels across, sits inside the shared row of the same size.`},{name:`el`,type:`HTMLFieldSetElement`,description:"Bindable. The group's `<fieldset>`."},{name:`class`,type:`ClassValue`,description:"Classes for the group, a column by default. Use `flex-row` to lay the radios out in a row."}],note:"Every other attribute, event handler and attachment passes through to the `<fieldset>`, including `disabled`."},{name:`Radio`,rows:[{name:`value`,type:`T`,description:`The value the group takes when this radio is chosen.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The radio `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the radio. Your classes override the radio's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `required`, `disabled` and `aria-describedby`."}]};export{L as i,K as n,r,q as t};