import{n as e}from"./BLXQ4ufn.js";import{$ as t,C,Dt as r,Et as i,G,H,L,P,Q as l,V,_t as d,a,bt as p,et as m,f,j,mt as _,n,pt as y,rt as b,t as A,tt as S,u,ut as w,vt as T,xt as E,z}from"./BfAz6tnD.js";import{C as O,n as k,x}from"./gkDgEVcP.js";var[g,M]=T(),N={xs:`size-4`,sm:`size-5`,md:`size-5.5`,lg:`size-6.5`,xl:`size-7.5`},c={primary:`text-m3-primary`,secondary:`text-m3-secondary`,tertiary:`text-m3-tertiary`,error:`text-m3-error ring-current`,plain:`text-m3-on-surface`,inherit:`ring-current`},F=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`class`]),I=z(`<input/>`);function s(e,t){E(t,!0);let C=A(t,`el`,15),r=n(t,F),i=g();var G=I();u(G,(e,C,r)=>({type:`radio`,name:i.name,value:e,checked:i.value===t.value,class:C,...r}),[()=>String(t.value),()=>O(`relative inline-block shrink-0 cursor-pointer appearance-none rounded-full align-middle ring-2 ring-m3-on-surface-variant ring-inset before:absolute before:inset-1/4 before:scale-0 before:rounded-full before:bg-current checked:ring-current checked:before:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-38 motion-safe:checked:before:transition-transform motion-safe:checked:before:duration-300 motion-safe:checked:before:ease-out`,c[i.color],N[i.size],t.class),()=>x(r,{onchange:()=>i.select(t.value)})],void 0,void 0,void 0,!0),a(G,e=>C(e),()=>C()),L(e,G),p()}var R=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`onChange`,`name`,`children`,`el`,`class`,`color`,`size`]),D=z(`<fieldset><!></fieldset>`);function B(e,t){let C=V();E(t,!0);let i=A(t,`value`,15),G=A(t,`el`,15),H=A(t,`color`,3,`primary`),P=A(t,`size`,3,`sm`),d=n(t,R);M({get value(){return i()},get name(){return t.name??C},get color(){return H()},get size(){return P()},select(e){i(e),t.onChange?.(e)}});var m=D();u(m,e=>({role:`radiogroup`,class:e,...d}),[()=>O(`flex flex-col gap-3`,t.class)]);var f=l(m);j(f,()=>t.children),r(m),a(m,e=>G(e),()=>G()),L(e,m),p()}var v=z(`<label class="flex items-center gap-3 text-sm"><!> </label>`),o=z(`<legend class="mb-3 text-sm font-medium">Size (required)</legend> <!>`,1),U=z(`<form class="flex w-full max-w-sm flex-col gap-3"><!> <!> <p class="text-sm" aria-live="polite"> </p></form>`),W=z(`<div class="flex items-start gap-3"><!> <div><label class="block text-sm font-medium"> </label> <p class="text-xs text-m3-on-surface-variant"> </p></div></div>`),h=z(`<legend class="mb-3 text-sm font-medium">Plan</legend> <!> <p class="text-sm" aria-live="polite"> </p>`,1),K=e({docs:()=>q}),q={intro:`Radio groups pick one option from a list, usually in a form, where options can have longer labels and explanations. For a few short options that take effect right away, like a view or a mode, use a [Button Group](/button-group).`,examples:[{title:`Options with explanations`,description:"Name each radio with a `<label>` and connect its explanation with `aria-describedby`.",source:`<script lang="ts">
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
`,component:function(e){let i=V(),G=[{value:`free`,label:`Free`,hint:`Up to three projects.`},{value:`pro`,label:`Pro`,hint:`Unlimited projects and history, $8 a month.`},{value:`team`,label:`Team`,hint:`Everything in Pro, plus shared billing, $20 a month.`}],H=_(`free`);B(e,{class:`w-full max-w-sm`,get value(){return b(H)},set value(e){y(H,e,!0)},children:(e,V)=>{var d=h(),a=S(t(d),2);C(a,17,()=>G,e=>e.value,(e,t)=>{var C=W(),G=l(C);s(G,{get value(){return b(t).value},get id(){return`${i}-${b(t).value??``}`},get"aria-describedby"(){return`${i}-${b(t).value??``}-hint`}});var H=S(G,2),V=l(H),d=m(V,!0),a=S(V,2),p=m(a,!0);r(H),r(C),w(()=>{f(V,`for`,`${i}-${b(t).value??``}`),P(d,b(t).label),f(a,`id`,`${i}-${b(t).value??``}-hint`),P(p,b(t).hint)}),L(e,C)});var p=S(a,2),j=m(p);w(()=>P(j,`Plan: ${b(H)??``}`)),L(e,d)},$$slots:{default:!0}})}},{title:`In a form`,description:"With a `name`, the group submits its value with a form. Put `required` on its radios to make choosing one required.",source:`<script lang="ts">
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
`,component:function(e,V){E(V,!0);let a=[`Small`,`Medium`,`Large`],f=_(void 0);var j=U(),n=l(j);B(n,{name:`size`,children:(e,i)=>{var G=o(),H=S(t(G),2);C(H,16,()=>a,e=>e,(e,t)=>{var C=v(),i=l(C);{let e=d(()=>t.toLowerCase());s(i,{get value(){return b(e)},required:!0})}var G=S(i);r(C),w(()=>P(G,` ${t??``}`)),L(e,C)}),L(e,G)},$$slots:{default:!0}});var A=S(n,2);k(A,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,t)=>{i();var C=H(`Add to cart`);L(e,C)},$$slots:{default:!0}});var u=S(A,2),T=m(u,!0);r(j),w(()=>P(T,b(f)?`Submitted size=${b(f)}`:`Not submitted yet`)),G(`submit`,j,e=>{e.preventDefault(),y(f,new FormData(e.currentTarget).get(`size`)?.toString(),!0)}),L(e,j),p()}}],accessibility:["A radio group is a `<fieldset>` with the `radiogroup` role, holding native radio buttons. Tab moves into the group once, onto the chosen radio, and the arrow keys move between radios and choose them.","Name the group with a `<legend>` as its first child, and each radio with a `<label>`. Wrap the radio and its text in the `<label>`, so clicking the text chooses it too and the target is bigger than the circle.",`Unchosen, the ring contrasts at least 3:1 with the page; chosen, it takes the group's color and gains a dot, so it doesn't rely on color alone.`,"`disabled` on the group disables every radio in it, as it does on any `<fieldset>`."],api:[{name:`RadioGroup`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen radio's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a radio.`},{name:`name`,type:`string`,description:`The name the value submits under in a form. Without it, the group has a generated name.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the chosen radio. Error and inherit color the unchosen rings too. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`Each radio, 16, 20, 22, 26 or 30 pixels across, sits inside the shared row of the same size.`},{name:`el`,type:`HTMLFieldSetElement`,description:"Bindable. The group's `<fieldset>`."},{name:`class`,type:`ClassValue`,description:"Classes for the group, a column by default. Use `flex-row` to lay the radios out in a row."}],note:"Every other attribute, event handler and attachment passes through to the `<fieldset>`, including `disabled`."},{name:`Radio`,rows:[{name:`value`,type:`T`,description:`The value the group takes when this radio is chosen.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The radio `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the radio. Your classes override the radio's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `required`, `disabled` and `aria-describedby`."}]};export{s as i,K as n,B as r,q as t};