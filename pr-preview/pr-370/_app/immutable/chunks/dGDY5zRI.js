import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as r,F as i,H as a,K as o,M as s,R as c,Tt as l,U as u,_t as d,a as f,bt as p,d as m,dt as h,et as g,gt as _,it as v,mt as y,n as b,nt as x,p as S,pt as C,t as w,tt as T,w as E,yt as D}from"./nvnO7XxV.js";import{S as O,b as k,n as A}from"./a1xfvnRv.js";var[j,M]=d(),N={xs:`size-4`,sm:`size-5`,md:`size-5.5`,lg:`size-6.5`,xl:`size-7.5`},P={primary:`text-m3-primary`,secondary:`text-m3-secondary`,tertiary:`text-m3-tertiary`,error:`text-m3-error ring-current`,plain:`text-m3-on-surface`,inherit:`ring-current`},F=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`class`]),I=n(`<input/>`);function L(e,t){p(t,!0);let n=w(t,`el`,15),r=b(t,F),i=j();var a=I();m(a,(e,n,r)=>({type:`radio`,name:i.name,value:e,checked:i.value===t.value,class:n,...r}),[()=>String(t.value),()=>O(`relative inline-block shrink-0 cursor-pointer appearance-none rounded-full align-middle ring-2 ring-m3-on-surface-variant ring-inset before:absolute before:inset-1/4 before:scale-0 before:rounded-full before:bg-current checked:ring-current checked:before:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-38 motion-safe:checked:before:transition-transform motion-safe:checked:before:duration-300 motion-safe:checked:before:ease-out`,P[i.color],N[i.size],t.class),()=>k(r,{onchange:()=>i.select(t.value)})],void 0,void 0,void 0,!0),f(a,e=>n(e),()=>n()),c(e,a),D()}var R=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`onChange`,`name`,`children`,`el`,`class`,`color`,`size`]),z=n(`<fieldset><!></fieldset>`);function B(e,n){let i=a();p(n,!0);let o=w(n,`value`,15),l=w(n,`el`,15),u=w(n,`color`,3,`primary`),d=w(n,`size`,3,`sm`),h=b(n,R);M({get value(){return o()},get name(){return n.name??i},get color(){return u()},get size(){return d()},select(e){o(e),n.onChange?.(e)}});var g=z();m(g,e=>({role:`radiogroup`,class:e,...h}),[()=>O(`flex flex-col gap-3`,n.class)]);var _=t(g);s(_,()=>n.children),r(g),f(g,e=>l(e),()=>l()),c(e,g),D()}var V=n(`<label class="flex items-center gap-3 text-sm"><!> </label>`),H=n(`<legend class="mb-3 text-sm font-medium">Size (required)</legend> <!>`,1),U=n(`<form class="flex w-full max-w-sm flex-col gap-3"><!> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function W(e,n){p(n,!0);let a=[`Small`,`Medium`,`Large`],s=y(void 0);var d=U(),f=t(d);B(f,{name:`size`,children:(e,n)=>{var o=H(),s=x(g(o),2);E(s,16,()=>a,e=>e,(e,n)=>{var a=V(),o=t(a);{let e=_(()=>n.toLowerCase());L(o,{get value(){return v(e)},required:!0})}var s=x(o);r(a),h(()=>i(s,` ${n??``}`)),c(e,a)}),c(e,o)},$$slots:{default:!0}});var m=x(f,2);A(m,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,t)=>{l();var n=u(`Add to cart`);c(e,n)},$$slots:{default:!0}});var b=x(m,2),S=T(b,!0);r(d),h(()=>i(S,v(s)?`Submitted size=${v(s)}`:`Not submitted yet`)),o(`submit`,d,e=>{e.preventDefault(),C(s,new FormData(e.currentTarget).get(`size`)?.toString(),!0)}),c(e,d),D()}var G=n(`<div class="flex items-start gap-3"><!> <div><label class="block text-sm font-medium"> </label> <p class="text-xs text-m3-on-surface-variant"> </p></div></div>`),K=n(`<legend class="mb-3 text-sm font-medium">Plan</legend> <!> <p class="text-sm" aria-live="polite"> </p>`,1);function q(e){let n=a(),o=[{value:`free`,label:`Free`,hint:`Up to three projects.`},{value:`pro`,label:`Pro`,hint:`Unlimited projects and history, $8 a month.`},{value:`team`,label:`Team`,hint:`Everything in Pro, plus shared billing, $20 a month.`}],s=y(`free`);B(e,{class:`w-full max-w-sm`,get value(){return v(s)},set value(e){C(s,e,!0)},children:(e,a)=>{var l=K(),u=x(g(l),2);E(u,17,()=>o,e=>e.value,(e,a)=>{var o=G(),s=t(o);L(s,{get value(){return v(a).value},get id(){return`${n}-${v(a).value??``}`},get"aria-describedby"(){return`${n}-${v(a).value??``}-hint`}});var l=x(s,2),u=t(l),d=T(u,!0),f=x(u,2),p=T(f,!0);r(l),r(o),h(()=>{S(u,`for`,`${n}-${v(a).value??``}`),i(d,v(a).label),S(f,`id`,`${n}-${v(a).value??``}-hint`),i(p,v(a).hint)}),c(e,o)});var d=x(u,2),f=T(d);h(()=>i(f,`Plan: ${v(s)??``}`)),c(e,l)},$$slots:{default:!0}})}var J=`<script lang="ts">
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
`,X=e({docs:()=>Z}),Z={intro:`Radio groups pick one option from a list, usually in a form, where options can have longer labels and explanations. For a few short options that take effect right away, like a view or a mode, use a [Button Group](/button-group).`,examples:[{title:`Options with explanations`,description:"Name each radio with a `<label>` and connect its explanation with `aria-describedby`.",source:Y,component:q},{title:`In a form`,description:"With a `name`, the group submits its value with a form. Put `required` on its radios to make choosing one required.",source:J,component:W}],accessibility:["A radio group is a `<fieldset>` with the `radiogroup` role, holding native radio buttons. Tab moves into the group once, onto the chosen radio, and the arrow keys move between radios and choose them.","Name the group with a `<legend>` as its first child, and each radio with a `<label>`. Wrap the radio and its text in the `<label>`, so clicking the text chooses it too and the target is bigger than the circle.",`Unchosen, the ring contrasts at least 3:1 with the page; chosen, it takes the group's color and gains a dot, so it doesn't rely on color alone.`,"`disabled` on the group disables every radio in it, as it does on any `<fieldset>`."],api:[{name:`RadioGroup`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen radio's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a radio.`},{name:`name`,type:`string`,description:`The name the value submits under in a form. Without it, the group has a generated name.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the chosen radio. Error and inherit color the unchosen rings too. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`Each radio, 16, 20, 22, 26 or 30 pixels across, sits inside the shared row of the same size.`},{name:`el`,type:`HTMLFieldSetElement`,description:"Bindable. The group's `<fieldset>`."},{name:`class`,type:`ClassValue`,description:"Classes for the group, a column by default. Use `flex-row` to lay the radios out in a row."}],note:"Every other attribute, event handler and attachment passes through to the `<fieldset>`, including `disabled`."},{name:`Radio`,rows:[{name:`value`,type:`T`,description:`The value the group takes when this radio is chosen.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The radio `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the radio. Your classes override the radio's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `required`, `disabled` and `aria-describedby`."}]};export{L as i,X as n,B as r,Z as t};