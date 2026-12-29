import{n as e}from"./BLXQ4ufn.js";import{C as t,Et as n,G as r,H as i,L as a,P as o,Q as s,Tt as c,bt as l,et as u,gt as d,mt as f,nt as p,pt as m,rt as h,tt as g,ut as _,yt as v,z as y}from"./ItJrAwJh.js";import{n as b}from"./axD4XGDC.js";import{t as x}from"./Dn6hhwUN.js";var S=y(`<form class="flex w-full max-w-sm flex-col gap-3"><label class="flex items-center gap-3 text-sm"><!> Send me the newsletter</label> <label class="flex items-center gap-3 text-sm"><!> I agree to the terms (required)</label> <!> <p class="text-sm" aria-live="polite"> </p></form>`),C=y(`<label class="ms-7 flex items-center gap-3 text-sm"><!> </label>`),w=y(`<fieldset class="flex w-full max-w-sm flex-col gap-3"><legend class="mb-3 text-sm font-medium">Toppings</legend> <label class="flex items-center gap-3 text-sm"><!> All toppings</label> <!> <p class="text-sm" aria-live="polite"> </p></fieldset>`),T=e({docs:()=>E}),E={intro:`Checkboxes pick any number of options from a set, or agree to one thing, like terms. Unlike a [Switch](/switch), the choice usually takes effect when a form is submitted.`,examples:[{title:`Select all`,description:"Group related checkboxes in a `<fieldset>` with a `<legend>`. A checkbox that controls the rest is `indeterminate` while only some are checked; clicking it then checks them all.",source:`<script lang="ts">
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
`,component:function(e,r){l(r,!0);let i=p({Cheese:!0,Mushrooms:!1,Olives:!1,Peppers:!1}),f=d(()=>Object.keys(i).filter(e=>i[e])),m=d(()=>h(f).length===Object.keys(i).length);var y=w(),b=g(s(y),2),S=s(b);{let e=d(()=>h(f).length>0&&!h(m));x(S,{get checked(){return h(m)},get indeterminate(){return h(e)},onchange:e=>{for(let t in i)i[t]=e.currentTarget.checked}})}c(),n(b);var T=g(b,2);t(T,16,()=>Object.keys(i),e=>e,(e,t)=>{var r=C(),c=s(r);x(c,{get checked(){return i[t]},set checked(e){i[t]=e}});var l=g(c);n(r),_(()=>o(l,` ${t??``}`)),a(e,r)});var E=g(T,2),D=u(E,!0);n(y),_(e=>o(D,e),[()=>h(f).length>0?`Chosen: ${h(f).join(`, `)}`:`No toppings`]),a(e,y),v()}},{title:`In a form`,description:"Checkbox is a native checkbox, so it submits its `name` and `value` with a form when it's checked, and `required` works too.",source:`<script lang="ts">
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
`,component:function(e,t){l(t,!0);let d=f(void 0);var p=S(),y=s(p),C=s(y);x(C,{name:`newsletter`}),c(),n(y);var w=g(y,2),T=s(w);x(T,{name:`terms`,required:!0}),c(),n(w);var E=g(w,2);b(E,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,t)=>{c();var n=i(`Sign up`);a(e,n)},$$slots:{default:!0}});var D=g(E,2),O=u(D,!0);n(p),_(()=>o(O,h(d)?`Submitted: ${h(d)}`:`Not submitted yet`)),r(`submit`,p,e=>{e.preventDefault();let t=new FormData(e.currentTarget);m(d,[...t.keys()].join(`, `)||`nothing`,!0)}),a(e,p),v()}}],accessibility:['Checkbox renders `<input type="checkbox">`, so screen readers announce it as checked, not checked or mixed, and Space toggles it.',"Give it a name with a `<label>` or `aria-label`. Wrap the checkbox and its text in the `<label>`, so clicking the text toggles it too and the target is bigger than the box.",`Unchecked, the edge contrasts at least 3:1 with the page; checked, the box fills with its color. The check mark and the dash show the state too, so it doesn't rely on color alone.`],api:[{rows:[{name:`checked`,type:`boolean`,default:`false`,description:`Bindable. Whether the checkbox is checked.`},{name:`indeterminate`,type:`boolean`,default:`false`,description:`Bindable. Shows a dash instead of a check, for a checkbox whose options are only partly checked. Clicking the checkbox clears it.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the box when checked. Error and inherit color the unchecked edge too. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The box, 14, 18, 20, 24 or 28 pixels square, sits inside the shared row of the same size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding of the box.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the checkbox. Your classes override the checkbox's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `name`, `value`, `required`, `disabled` and `onchange`."}]};export{T as n,E as t};