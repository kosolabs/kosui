import{n as e}from"./BLXQ4ufn.js";import{$ as t,Dt as _,Et as r,G,H,L,P,Q as c,V,_t as u,a,bt as f,d,et as m,j,mt as g,n,p,pt as y,rt as b,t as A,tt as S,ut as O,vt as T,w,xt as E,z}from"./Cbzvd-rd.js";import{C,n as k,x}from"./BggvQJ47.js";var[h,M]=T(),N={xs:`size-4`,sm:`size-5`,md:`size-5.5`,lg:`size-6.5`,xl:`size-7.5`},s={primary:`text-m3-primary`,secondary:`text-m3-secondary`,tertiary:`text-m3-tertiary`,error:`text-m3-error ring-current`,plain:`text-m3-on-surface`,inherit:`ring-current`},F=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`class`]),I=z(`<input/>`);function o(e,t){E(t,!0);let _=A(t,`el`,15),r=n(t,F),G=h();var H=I();d(H,(e,_,r)=>({type:`radio`,name:G.name,value:e,checked:G.value===t.value,class:_,...r}),[()=>String(t.value),()=>C(`relative inline-block shrink-0 cursor-pointer appearance-none rounded-full align-middle ring-2 ring-m3-on-surface-variant ring-inset before:absolute before:inset-1/4 before:scale-0 before:rounded-full before:bg-current checked:ring-current checked:before:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-38 motion-safe:checked:before:transition-transform motion-safe:checked:before:duration-300 motion-safe:checked:before:ease-out`,s[G.color],N[G.size],t.class),()=>x(r,{onchange:()=>G.select(t.value)})],void 0,void 0,void 0,!0),a(H,e=>_(e),()=>_()),L(e,H),f()}var R=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`onChange`,`name`,`children`,`el`,`class`,`color`,`size`]),D=z(`<fieldset><!></fieldset>`);function B(e,t){let r=V();E(t,!0);let G=A(t,`value`,15),H=A(t,`el`,15),P=A(t,`color`,3,`primary`),u=A(t,`size`,3,`sm`),m=n(t,R);M({get value(){return G()},get name(){return t.name??r},get color(){return P()},get size(){return u()},select(e){G(e),t.onChange?.(e)}});var g=D();d(g,e=>({role:`radiogroup`,class:e,...m}),[()=>C(`flex flex-col gap-3`,t.class)]);var p=c(g);j(p,()=>t.children),_(g),a(g,e=>H(e),()=>H()),L(e,g),f()}var l=z(`<label class="flex items-center gap-3 text-sm"><!> </label>`),v=z(`<legend class="mb-3 text-sm font-medium">Size (required)</legend> <!>`,1),U=z(`<form class="flex w-full max-w-sm flex-col gap-3"><!> <!> <p class="text-sm" aria-live="polite"> </p></form>`),W=z(`<div class="flex items-start gap-3"><!> <div><label class="block text-sm font-medium"> </label> <p class="text-xs text-m3-on-surface-variant"> </p></div></div>`),i=z(`<legend class="mb-3 text-sm font-medium">Plan</legend> <!> <p class="text-sm" aria-live="polite"> </p>`,1),K=e({docs:()=>q}),q={intro:`Radio groups pick one option from a list, usually in a form, where options can have longer labels and explanations. For a few short options that take effect right away, like a view or a mode, use a [Button Group](/button-group).`,examples:[{title:`Options with explanations`,description:"Name each radio with a `<label>` and connect its explanation with `aria-describedby`.",source:`<script lang="ts">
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
`,component:function(e){let r=V(),G=[{value:`free`,label:`Free`,hint:`Up to three projects.`},{value:`pro`,label:`Pro`,hint:`Unlimited projects and history, $8 a month.`},{value:`team`,label:`Team`,hint:`Everything in Pro, plus shared billing, $20 a month.`}],H=g(`free`);B(e,{class:`w-full max-w-sm`,get value(){return b(H)},set value(e){y(H,e,!0)},children:(e,V)=>{var u=i(),a=S(t(u),2);w(a,17,()=>G,e=>e.value,(e,t)=>{var G=W(),H=c(G);o(H,{get value(){return b(t).value},get id(){return`${r}-${b(t).value??``}`},get"aria-describedby"(){return`${r}-${b(t).value??``}-hint`}});var V=S(H,2),u=c(V),a=m(u,!0),f=S(u,2),d=m(f,!0);_(V),_(G),O(()=>{p(u,`for`,`${r}-${b(t).value??``}`),P(a,b(t).label),p(f,`id`,`${r}-${b(t).value??``}-hint`),P(d,b(t).hint)}),L(e,G)});var f=S(a,2),d=m(f);O(()=>P(d,`Plan: ${b(H)??``}`)),L(e,u)},$$slots:{default:!0}})}},{title:`In a form`,description:"With a `name`, the group submits its value with a form. Put `required` on its radios to make choosing one required.",source:`<script lang="ts">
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
`,component:function(e,V){E(V,!0);let a=[`Small`,`Medium`,`Large`],d=g(void 0);var j=U(),n=c(j);B(n,{name:`size`,children:(e,r)=>{var G=v(),H=S(t(G),2);w(H,16,()=>a,e=>e,(e,t)=>{var r=l(),G=c(r);{let e=u(()=>t.toLowerCase());o(G,{get value(){return b(e)},required:!0})}var H=S(G);_(r),O(()=>P(H,` ${t??``}`)),L(e,r)}),L(e,G)},$$slots:{default:!0}});var p=S(n,2);k(p,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,t)=>{r();var _=H(`Add to cart`);L(e,_)},$$slots:{default:!0}});var A=S(p,2),T=m(A,!0);_(j),O(()=>P(T,b(d)?`Submitted size=${b(d)}`:`Not submitted yet`)),G(`submit`,j,e=>{e.preventDefault(),y(d,new FormData(e.currentTarget).get(`size`)?.toString(),!0)}),L(e,j),f()}}],accessibility:["A radio group is a `<fieldset>` with the `radiogroup` role, holding native radio buttons. Tab moves into the group once, onto the chosen radio, and the arrow keys move between radios and choose them.","Name the group with a `<legend>` as its first child, and each radio with a `<label>`. Wrap the radio and its text in the `<label>`, so clicking the text chooses it too and the target is bigger than the circle.",`Unchosen, the ring contrasts at least 3:1 with the page; chosen, it takes the group's color and gains a dot, so it doesn't rely on color alone.`,"`disabled` on the group disables every radio in it, as it does on any `<fieldset>`."],api:[{name:`RadioGroup`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen radio's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a radio.`},{name:`name`,type:`string`,description:`The name the value submits under in a form. Without it, the group has a generated name.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the chosen radio. Error and inherit color the unchosen rings too. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`Each radio, 16, 20, 22, 26 or 30 pixels across, sits inside the shared row of the same size.`},{name:`el`,type:`HTMLFieldSetElement`,description:"Bindable. The group's `<fieldset>`."},{name:`class`,type:`ClassValue`,description:"Classes for the group, a column by default. Use `flex-row` to lay the radios out in a row."}],note:"Every other attribute, event handler and attachment passes through to the `<fieldset>`, including `disabled`."},{name:`Radio`,rows:[{name:`value`,type:`T`,description:`The value the group takes when this radio is chosen.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The radio `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the radio. Your classes override the radio's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `required`, `disabled` and `aria-describedby`."}]};export{o as i,K as n,B as r,q as t};