import{n as e}from"./BLXQ4ufn.js";import{Dt as x,Et as b,G as r,H as i,L as a,P as o,Q as s,_t as c,bt as l,et as u,mt as d,nt as f,pt as p,rt as m,tt as h,ut as g,w,xt as v,z as y}from"./Cbzvd-rd.js";import{n}from"./B8bGonwP.js";import{t}from"./94IO1VWj.js";var S=y(`<form class="flex w-full max-w-sm flex-col gap-3"><label class="flex items-center gap-3 text-sm"><!> Send me the newsletter</label> <label class="flex items-center gap-3 text-sm"><!> I agree to the terms (required)</label> <!> <p class="text-sm" aria-live="polite"> </p></form>`),C=y(`<label class="ms-7 flex items-center gap-3 text-sm"><!> </label>`),_=y(`<fieldset class="flex w-full max-w-sm flex-col gap-3"><legend class="mb-3 text-sm font-medium">Toppings</legend> <label class="flex items-center gap-3 text-sm"><!> All toppings</label> <!> <p class="text-sm" aria-live="polite"> </p></fieldset>`),T=e({docs:()=>E}),E={intro:`Checkboxes pick any number of options from a set, or agree to one thing, like terms. Unlike a [Switch](/switch), the choice usually takes effect when a form is submitted.`,examples:[{title:`Select all`,description:"Group related checkboxes in a `<fieldset>` with a `<legend>`. A checkbox that controls the rest is `indeterminate` while only some are checked; clicking it then checks them all.",source:`<script lang="ts">
  import { Checkbox } from "#lib/index.js";

  let toppings: Record<string, boolean> = $state({
    Cheese: true,
    Mushrooms: false,
    Olives: false,
    Peppers: false,
  });
  let chosen = $derived(
    Object.keys(toppings).filter((topping) => toppings[topping]),
  );
  let all = $derived(chosen.length === Object.keys(toppings).length);
<\/script>

<fieldset class="flex w-full max-w-sm flex-col gap-3">
  <legend class="mb-3 text-sm font-medium">Toppings</legend>
  <label class="flex items-center gap-3 text-sm">
    <Checkbox
      checked={all}
      indeterminate={chosen.length > 0 && !all}
      onchange={(event) => {
        for (const topping in toppings) {
          toppings[topping] = event.currentTarget.checked;
        }
      }}
    />
    All toppings
  </label>
  {#each Object.keys(toppings) as topping (topping)}
    <label class="ms-7 flex items-center gap-3 text-sm">
      <Checkbox bind:checked={toppings[topping]} />
      {topping}
    </label>
  {/each}
  <p class="text-sm" aria-live="polite">
    {chosen.length > 0 ? \`Chosen: \${chosen.join(", ")}\` : "No toppings"}
  </p>
</fieldset>
`,component:function(e,r){v(r,!0);let i=f({Cheese:!0,Mushrooms:!1,Olives:!1,Peppers:!1}),d=c(()=>Object.keys(i).filter(e=>i[e])),p=c(()=>m(d).length===Object.keys(i).length);var y=_(),n=h(s(y),2),S=s(n);{let e=c(()=>m(d).length>0&&!m(p));t(S,{get checked(){return m(p)},get indeterminate(){return m(e)},onchange:e=>{for(let x in i)i[x]=e.currentTarget.checked}})}b(),x(n);var T=h(n,2);w(T,16,()=>Object.keys(i),e=>e,(e,b)=>{var r=C(),c=s(r);t(c,{get checked(){return i[b]},set checked(e){i[b]=e}});var l=h(c);x(r),g(()=>o(l,` ${b??``}`)),a(e,r)});var E=h(T,2),D=u(E,!0);x(y),g(e=>o(D,e),[()=>m(d).length>0?`Chosen: ${m(d).join(`, `)}`:`No toppings`]),a(e,y),l()}},{title:`In a form`,description:"Checkbox is a native checkbox, so it submits its `name` and `value` with a form when it's checked, and `required` works too.",source:`<script lang="ts">
  import { Button, Checkbox } from "#lib/index.js";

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
    <Checkbox name="newsletter" />
    Send me the newsletter
  </label>
  <label class="flex items-center gap-3 text-sm">
    <Checkbox name="terms" required />
    I agree to the terms (required)
  </label>
  <Button type="submit" variant="filled" class="self-start">Sign up</Button>
  <p class="text-sm" aria-live="polite">
    {submitted ? \`Submitted: \${submitted}\` : "Not submitted yet"}
  </p>
</form>
`,component:function(e,c){v(c,!0);let f=d(void 0);var w=S(),y=s(w),C=s(y);t(C,{name:`newsletter`}),b(),x(y);var _=h(y,2),T=s(_);t(T,{name:`terms`,required:!0}),b(),x(_);var E=h(_,2);n(E,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,x)=>{b();var r=i(`Sign up`);a(e,r)},$$slots:{default:!0}});var D=h(E,2),O=u(D,!0);x(w),g(()=>o(O,m(f)?`Submitted: ${m(f)}`:`Not submitted yet`)),r(`submit`,w,e=>{e.preventDefault();let x=new FormData(e.currentTarget);p(f,[...x.keys()].join(`, `)||`nothing`,!0)}),a(e,w),l()}}],accessibility:['Checkbox renders `<input type="checkbox">`, so screen readers announce it as checked, not checked or mixed, and Space toggles it.',"Give it a name with a `<label>` or `aria-label`. Wrap the checkbox and its text in the `<label>`, so clicking the text toggles it too and the target is bigger than the box.",`Unchecked, the edge contrasts at least 3:1 with the page; checked, the box fills with its color. The check mark and the dash show the state too, so it doesn't rely on color alone.`],api:[{rows:[{name:`checked`,type:`boolean`,default:`false`,description:`Bindable. Whether the checkbox is checked.`},{name:`indeterminate`,type:`boolean`,default:`false`,description:`Bindable. Shows a dash instead of a check, for a checkbox whose options are only partly checked. Clicking the checkbox clears it.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the box when checked. Error and inherit color the unchecked edge too. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The box, 14, 18, 20, 24 or 28 pixels square, sits inside the shared row of the same size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding of the box.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the checkbox. Your classes override the checkbox's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `name`, `value`, `required`, `disabled` and `onchange`."}]};export{T as n,E as t};