import{n as e}from"./BLXQ4ufn.js";import{C,Dt as b,Et as r,G as i,H as a,L as o,P as s,Q as c,_t as l,bt as u,et as d,mt as f,nt as p,pt as m,rt as h,tt as g,ut as _,xt as v,z as y}from"./BfAz6tnD.js";import{n}from"./gkDgEVcP.js";import{t}from"./CH2aHFYL.js";var S=y(`<form class="flex w-full max-w-sm flex-col gap-3"><label class="flex items-center gap-3 text-sm"><!> Send me the newsletter</label> <label class="flex items-center gap-3 text-sm"><!> I agree to the terms (required)</label> <!> <p class="text-sm" aria-live="polite"> </p></form>`),x=y(`<label class="ms-7 flex items-center gap-3 text-sm"><!> </label>`),w=y(`<fieldset class="flex w-full max-w-sm flex-col gap-3"><legend class="mb-3 text-sm font-medium">Toppings</legend> <label class="flex items-center gap-3 text-sm"><!> All toppings</label> <!> <p class="text-sm" aria-live="polite"> </p></fieldset>`),T=e({docs:()=>E}),E={intro:`Checkboxes pick any number of options from a set, or agree to one thing, like terms. Unlike a [Switch](/switch), the choice usually takes effect when a form is submitted.`,examples:[{title:`Select all`,description:"Group related checkboxes in a `<fieldset>` with a `<legend>`. A checkbox that controls the rest is `indeterminate` while only some are checked; clicking it then checks them all.",source:`<script lang="ts">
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
`,component:function(e,i){v(i,!0);let a=p({Cheese:!0,Mushrooms:!1,Olives:!1,Peppers:!1}),f=l(()=>Object.keys(a).filter(e=>a[e])),m=l(()=>h(f).length===Object.keys(a).length);var y=w(),n=g(c(y),2),S=c(n);{let e=l(()=>h(f).length>0&&!h(m));t(S,{get checked(){return h(m)},get indeterminate(){return h(e)},onchange:e=>{for(let C in a)a[C]=e.currentTarget.checked}})}r(),b(n);var T=g(n,2);C(T,16,()=>Object.keys(a),e=>e,(e,C)=>{var r=x(),i=c(r);t(i,{get checked(){return a[C]},set checked(e){a[C]=e}});var l=g(i);b(r),_(()=>s(l,` ${C??``}`)),o(e,r)});var E=g(T,2),D=d(E,!0);b(y),_(e=>s(D,e),[()=>h(f).length>0?`Chosen: ${h(f).join(`, `)}`:`No toppings`]),o(e,y),u()}},{title:`In a form`,description:"Checkbox is a native checkbox, so it submits its `name` and `value` with a form when it's checked, and `required` works too.",source:`<script lang="ts">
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
`,component:function(e,C){v(C,!0);let l=f(void 0);var p=S(),y=c(p),x=c(y);t(x,{name:`newsletter`}),r(),b(y);var w=g(y,2),T=c(w);t(T,{name:`terms`,required:!0}),r(),b(w);var E=g(w,2);n(E,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,C)=>{r();var b=a(`Sign up`);o(e,b)},$$slots:{default:!0}});var D=g(E,2),O=d(D,!0);b(p),_(()=>s(O,h(l)?`Submitted: ${h(l)}`:`Not submitted yet`)),i(`submit`,p,e=>{e.preventDefault();let C=new FormData(e.currentTarget);m(l,[...C.keys()].join(`, `)||`nothing`,!0)}),o(e,p),u()}}],accessibility:['Checkbox renders `<input type="checkbox">`, so screen readers announce it as checked, not checked or mixed, and Space toggles it.',"Give it a name with a `<label>` or `aria-label`. Wrap the checkbox and its text in the `<label>`, so clicking the text toggles it too and the target is bigger than the box.",`Unchecked, the edge contrasts at least 3:1 with the page; checked, the box fills with its color. The check mark and the dash show the state too, so it doesn't rely on color alone.`],api:[{rows:[{name:`checked`,type:`boolean`,default:`false`,description:`Bindable. Whether the checkbox is checked.`},{name:`indeterminate`,type:`boolean`,default:`false`,description:`Bindable. Shows a dash instead of a check, for a checkbox whose options are only partly checked. Clicking the checkbox clears it.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the box when checked. Error and inherit color the unchecked edge too. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The box, 14, 18, 20, 24 or 28 pixels square, sits inside the shared row of the same size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding of the box.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the checkbox. Your classes override the checkbox's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `name`, `value`, `required`, `disabled` and `onchange`."}]};export{T as n,E as t};