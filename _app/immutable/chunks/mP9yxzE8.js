import{n as e}from"./BLXQ4ufn.js";import{$ as x,B as b,C,Ct as i,K as a,Ot as o,P as s,R as c,St as l,U as u,dt as d,ht as f,it as p,kt as m,mt as h,nt as g,rt as _,tt as v,vt as y}from"./DJf6i8BK.js";import{n}from"./_iRIJbyT.js";import{t}from"./DTBnxCxH.js";var S=b(`<form class="flex w-full max-w-sm flex-col gap-3"><label class="flex items-center gap-3 text-sm"><!> Send me the newsletter</label> <label class="flex items-center gap-3 text-sm"><!> I agree to the terms (required)</label> <!> <p class="text-sm" aria-live="polite"> </p></form>`),r=b(`<label class="ms-7 flex items-center gap-3 text-sm"><!> </label>`),w=b(`<fieldset class="flex w-full max-w-sm flex-col gap-3"><legend class="mb-3 text-sm font-medium">Toppings</legend> <label class="flex items-center gap-3 text-sm"><!> All toppings</label> <!> <p class="text-sm" aria-live="polite"> </p></fieldset>`),T=e({docs:()=>E}),E={intro:`Checkboxes pick any number of options from a set, or agree to one thing, like terms. Unlike a [Switch](/switch), the choice usually takes effect when a form is submitted.`,examples:[{title:`Select all`,description:"Group related checkboxes in a `<fieldset>` with a `<legend>`. A checkbox that controls the rest is `indeterminate` while only some are checked; clicking it then checks them all.",source:`<script lang="ts">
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
`,component:function(e,b){i(b,!0);let a=_({Cheese:!0,Mushrooms:!1,Olives:!1,Peppers:!1}),u=y(()=>Object.keys(a).filter(e=>a[e])),f=y(()=>p(u).length===Object.keys(a).length);var h=w(),n=g(x(h),2),S=x(n);{let e=y(()=>p(u).length>0&&!p(f));t(S,{get checked(){return p(f)},get indeterminate(){return p(e)},onchange:e=>{for(let x in a)a[x]=e.currentTarget.checked}})}o(),m(n);var T=g(n,2);C(T,16,()=>Object.keys(a),e=>e,(e,b)=>{var C=r(),i=x(C);t(i,{get checked(){return a[b]},set checked(e){a[b]=e}});var o=g(i);m(C),d(()=>s(o,` ${b??``}`)),c(e,C)});var E=g(T,2),D=v(E,!0);m(h),d(e=>s(D,e),[()=>p(u).length>0?`Chosen: ${p(u).join(`, `)}`:`No toppings`]),c(e,h),l()}},{title:`In a form`,description:"Checkbox is a native checkbox, so it submits its `name` and `value` with a form when it's checked, and `required` works too.",source:`<script lang="ts">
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
`,component:function(e,b){i(b,!0);let C=f(void 0);var _=S(),y=x(_),r=x(y);t(r,{name:`newsletter`}),o(),m(y);var w=g(y,2),T=x(w);t(T,{name:`terms`,required:!0}),o(),m(w);var E=g(w,2);n(E,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,x)=>{o();var b=u(`Sign up`);c(e,b)},$$slots:{default:!0}});var D=g(E,2),O=v(D,!0);m(_),d(()=>s(O,p(C)?`Submitted: ${p(C)}`:`Not submitted yet`)),a(`submit`,_,e=>{e.preventDefault();let x=new FormData(e.currentTarget);h(C,[...x.keys()].join(`, `)||`nothing`,!0)}),c(e,_),l()}}],accessibility:['Checkbox renders `<input type="checkbox">`, so screen readers announce it as checked, not checked or mixed, and Space toggles it.',"Give it a name with a `<label>` or `aria-label`. Wrap the checkbox and its text in the `<label>`, so clicking the text toggles it too and the target is bigger than the box.",`Unchecked, the edge contrasts at least 3:1 with the page; checked, the box fills with its color. The check mark and the dash show the state too, so it doesn't rely on color alone.`],api:[{rows:[{name:`checked`,type:`boolean`,default:`false`,description:`Bindable. Whether the checkbox is checked.`},{name:`indeterminate`,type:`boolean`,default:`false`,description:`Bindable. Shows a dash instead of a check, for a checkbox whose options are only partly checked. Clicking the checkbox clears it.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the box when checked. Error and inherit color the unchecked edge too. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The box, 14, 18, 20, 24 or 28 pixels square, sits inside the shared row of the same size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding of the box.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the checkbox. Your classes override the checkbox's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `name`, `value`, `required`, `disabled` and `onchange`."}]};export{T as n,E as t};