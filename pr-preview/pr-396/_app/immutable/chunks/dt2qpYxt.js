import{n as e}from"./BLXQ4ufn.js";import{$ as t,C as n,Et as r,G as i,H as a,L as o,P as s,Q as c,Tt as l,V as u,_t as d,a as f,bt as p,et as m,f as h,gt as g,j as _,mt as v,n as y,pt as b,rt as x,t as S,tt as C,u as w,ut as T,yt as E,z as D}from"./ItJrAwJh.js";import{C as O,n as k,x as A}from"./axD4XGDC.js";var[j,M]=d(),N={xs:`size-4`,sm:`size-5`,md:`size-5.5`,lg:`size-6.5`,xl:`size-7.5`},P={primary:`text-m3-primary`,secondary:`text-m3-secondary`,tertiary:`text-m3-tertiary`,error:`text-m3-error ring-current`,plain:`text-m3-on-surface`,inherit:`ring-current`},F=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`class`]),I=D(`<input/>`);function L(e,t){p(t,!0);let n=S(t,`el`,15),r=y(t,F),i=j();var a=I();w(a,(e,n,r)=>({type:`radio`,name:i.name,value:e,checked:i.value===t.value,class:n,...r}),[()=>String(t.value),()=>O(`relative inline-block shrink-0 cursor-pointer appearance-none rounded-full align-middle ring-2 ring-m3-on-surface-variant ring-inset before:absolute before:inset-1/4 before:scale-0 before:rounded-full before:bg-current checked:ring-current checked:before:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-38 motion-safe:checked:before:transition-transform motion-safe:checked:before:duration-300 motion-safe:checked:before:ease-out`,P[i.color],N[i.size],t.class),()=>A(r,{onchange:()=>i.select(t.value)})],void 0,void 0,void 0,!0),f(a,e=>n(e),()=>n()),o(e,a),E()}var R=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`onChange`,`name`,`children`,`el`,`class`,`color`,`size`]),z=D(`<fieldset><!></fieldset>`);function B(e,t){let n=u();p(t,!0);let i=S(t,`value`,15),a=S(t,`el`,15),s=S(t,`color`,3,`primary`),l=S(t,`size`,3,`sm`),d=y(t,R);M({get value(){return i()},get name(){return t.name??n},get color(){return s()},get size(){return l()},select(e){i(e),t.onChange?.(e)}});var m=z();w(m,e=>({role:`radiogroup`,class:e,...d}),[()=>O(`flex flex-col gap-3`,t.class)]);var h=c(m);_(h,()=>t.children),r(m),f(m,e=>a(e),()=>a()),o(e,m),E()}var V=D(`<label class="flex items-center gap-3 text-sm"><!> </label>`),H=D(`<legend class="mb-3 text-sm font-medium">Size (required)</legend> <!>`,1),U=D(`<form class="flex w-full max-w-sm flex-col gap-3"><!> <!> <p class="text-sm" aria-live="polite"> </p></form>`),W=D(`<div class="flex items-start gap-3"><!> <div><label class="block text-sm font-medium"> </label> <p class="text-xs text-m3-on-surface-variant"> </p></div></div>`),G=D(`<legend class="mb-3 text-sm font-medium">Plan</legend> <!> <p class="text-sm" aria-live="polite"> </p>`,1),K=e({docs:()=>q}),q={intro:`Radio groups pick one option from a list, usually in a form, where options can have longer labels and explanations. For a few short options that take effect right away, like a view or a mode, use a [Button Group](/button-group).`,examples:[{title:`Options with explanations`,description:"Name each radio with a `<label>` and connect its explanation with `aria-describedby`.",source:`<script lang="ts">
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
`,component:function(e){let i=u(),a=[{value:`free`,label:`Free`,hint:`Up to three projects.`},{value:`pro`,label:`Pro`,hint:`Unlimited projects and history, $8 a month.`},{value:`team`,label:`Team`,hint:`Everything in Pro, plus shared billing, $20 a month.`}],l=v(`free`);B(e,{class:`w-full max-w-sm`,get value(){return x(l)},set value(e){b(l,e,!0)},children:(e,u)=>{var d=G(),f=C(t(d),2);n(f,17,()=>a,e=>e.value,(e,t)=>{var n=W(),a=c(n);L(a,{get value(){return x(t).value},get id(){return`${i}-${x(t).value??``}`},get"aria-describedby"(){return`${i}-${x(t).value??``}-hint`}});var l=C(a,2),u=c(l),d=m(u,!0),f=C(u,2),p=m(f,!0);r(l),r(n),T(()=>{h(u,`for`,`${i}-${x(t).value??``}`),s(d,x(t).label),h(f,`id`,`${i}-${x(t).value??``}-hint`),s(p,x(t).hint)}),o(e,n)});var p=C(f,2),g=m(p);T(()=>s(g,`Plan: ${x(l)??``}`)),o(e,d)},$$slots:{default:!0}})}},{title:`In a form`,description:"With a `name`, the group submits its value with a form. Put `required` on its radios to make choosing one required.",source:`<script lang="ts">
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
`,component:function(e,u){p(u,!0);let d=[`Small`,`Medium`,`Large`],f=v(void 0);var h=U(),_=c(h);B(_,{name:`size`,children:(e,i)=>{var a=H(),l=C(t(a),2);n(l,16,()=>d,e=>e,(e,t)=>{var n=V(),i=c(n);{let e=g(()=>t.toLowerCase());L(i,{get value(){return x(e)},required:!0})}var a=C(i);r(n),T(()=>s(a,` ${t??``}`)),o(e,n)}),o(e,a)},$$slots:{default:!0}});var y=C(_,2);k(y,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,t)=>{l();var n=a(`Add to cart`);o(e,n)},$$slots:{default:!0}});var S=C(y,2),w=m(S,!0);r(h),T(()=>s(w,x(f)?`Submitted size=${x(f)}`:`Not submitted yet`)),i(`submit`,h,e=>{e.preventDefault(),b(f,new FormData(e.currentTarget).get(`size`)?.toString(),!0)}),o(e,h),E()}}],accessibility:["A radio group is a `<fieldset>` with the `radiogroup` role, holding native radio buttons. Tab moves into the group once, onto the chosen radio, and the arrow keys move between radios and choose them.","Name the group with a `<legend>` as its first child, and each radio with a `<label>`. Wrap the radio and its text in the `<label>`, so clicking the text chooses it too and the target is bigger than the circle.",`Unchosen, the ring contrasts at least 3:1 with the page; chosen, it takes the group's color and gains a dot, so it doesn't rely on color alone.`,"`disabled` on the group disables every radio in it, as it does on any `<fieldset>`."],api:[{name:`RadioGroup`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen radio's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a radio.`},{name:`name`,type:`string`,description:`The name the value submits under in a form. Without it, the group has a generated name.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the chosen radio. Error and inherit color the unchosen rings too. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`Each radio, 16, 20, 22, 26 or 30 pixels across, sits inside the shared row of the same size.`},{name:`el`,type:`HTMLFieldSetElement`,description:"Bindable. The group's `<fieldset>`."},{name:`class`,type:`ClassValue`,description:"Classes for the group, a column by default. Use `flex-row` to lay the radios out in a row."}],note:"Every other attribute, event handler and attachment passes through to the `<fieldset>`, including `disabled`."},{name:`Radio`,rows:[{name:`value`,type:`T`,description:`The value the group takes when this radio is chosen.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The radio `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the radio. Your classes override the radio's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `required`, `disabled` and `aria-describedby`."}]};export{L as i,K as n,B as r,q as t};