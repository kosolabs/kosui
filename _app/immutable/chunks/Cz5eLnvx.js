import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as r,F as i,K as a,R as o,Tt as s,U as c,bt as l,dt as u,gt as d,it as f,mt as p,nt as m,pt as h,rt as g,tt as _,w as v,yt as y}from"./CC0BzYSy.js";import{n as b}from"./CDQAB5om.js";import{t as x}from"./BzIQe3Ip.js";var S=n(`<form class="flex w-full max-w-sm flex-col gap-3"><label class="flex items-center gap-3 text-sm"><!> Send me the newsletter</label> <label class="flex items-center gap-3 text-sm"><!> I agree to the terms (required)</label> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function C(e,n){l(n,!0);let d=p(void 0);var g=S(),v=t(g),C=t(v);x(C,{name:`newsletter`}),s(),r(v);var w=m(v,2),T=t(w);x(T,{name:`terms`,required:!0}),s(),r(w);var E=m(w,2);b(E,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,t)=>{s();var n=c(`Sign up`);o(e,n)},$$slots:{default:!0}});var D=m(E,2),O=_(D,!0);r(g),u(()=>i(O,f(d)?`Submitted: ${f(d)}`:`Not submitted yet`)),a(`submit`,g,e=>{e.preventDefault();let t=new FormData(e.currentTarget);h(d,[...t.keys()].join(`, `)||`nothing`,!0)}),o(e,g),y()}var w=n(`<label class="ms-7 flex items-center gap-3 text-sm"><!> </label>`),T=n(`<fieldset class="flex w-full max-w-sm flex-col gap-3"><legend class="mb-3 text-sm font-medium">Toppings</legend> <label class="flex items-center gap-3 text-sm"><!> All toppings</label> <!> <p class="text-sm" aria-live="polite"> </p></fieldset>`);function E(e,n){l(n,!0);let a=g({Cheese:!0,Mushrooms:!1,Olives:!1,Peppers:!1}),c=d(()=>Object.keys(a).filter(e=>a[e])),p=d(()=>f(c).length===Object.keys(a).length);var h=T(),b=m(t(h),2),S=t(b);{let e=d(()=>f(c).length>0&&!f(p));x(S,{get checked(){return f(p)},get indeterminate(){return f(e)},onchange:e=>{for(let t in a)a[t]=e.currentTarget.checked}})}s(),r(b);var C=m(b,2);v(C,16,()=>Object.keys(a),e=>e,(e,n)=>{var s=w(),c=t(s);x(c,{get checked(){return a[n]},set checked(e){a[n]=e}});var l=m(c);r(s),u(()=>i(l,` ${n??``}`)),o(e,s)});var E=m(C,2),D=_(E,!0);r(h),u(e=>i(D,e),[()=>f(c).length>0?`Chosen: ${f(c).join(`, `)}`:`No toppings`]),o(e,h),y()}var D=`<script lang="ts">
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
`,O=`<script lang="ts">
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
`,k=e({docs:()=>A}),A={intro:`Checkboxes pick any number of options from a set, or agree to one thing, like terms. Unlike a [Switch](/switch), the choice usually takes effect when a form is submitted.`,examples:[{title:`Select all`,description:"Group related checkboxes in a `<fieldset>` with a `<legend>`. A checkbox that controls the rest is `indeterminate` while only some are checked; clicking it then checks them all.",source:O,component:E},{title:`In a form`,description:"Checkbox is a native checkbox, so it submits its `name` and `value` with a form when it's checked, and `required` works too.",source:D,component:C}],accessibility:['Checkbox renders `<input type="checkbox">`, so screen readers announce it as checked, not checked or mixed, and Space toggles it.',"Give it a name with a `<label>` or `aria-label`. Wrap the checkbox and its text in the `<label>`, so clicking the text toggles it too and the target is bigger than the box.",`Unchecked, the edge contrasts at least 3:1 with the page; checked, the box fills with its color. The check mark and the dash show the state too, so it doesn't rely on color alone.`],api:[{rows:[{name:`checked`,type:`boolean`,default:`false`,description:`Bindable. Whether the checkbox is checked.`},{name:`indeterminate`,type:`boolean`,default:`false`,description:`Bindable. Shows a dash instead of a check, for a checkbox whose options are only partly checked. Clicking the checkbox clears it.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the box when checked. Error and inherit color the unchecked edge too. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The box, 14, 18, 20, 24 or 28 pixels square, sits inside the shared row of the same size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding of the box.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the checkbox. Your classes override the checkbox's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `name`, `value`, `required`, `disabled` and `onchange`."}]};export{k as n,A as t};