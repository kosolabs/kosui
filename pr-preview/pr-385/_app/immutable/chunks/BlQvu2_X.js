import{n as e}from"./BLXQ4ufn.js";import{$ as x,C,Et as r,I as i,N as a,R as o,Tt as s,V as c,W as l,Z as u,bt as d,et as f,ft as p,gt as m,lt as h,nt as g,pt as _,tt as v,yt as y}from"./5qOUCoW0.js";import{n}from"./CDzUtwvK.js";import{t}from"./DCEOR8Rm.js";var S=o(`<form class="flex w-full max-w-sm flex-col gap-3"><label class="flex items-center gap-3 text-sm"><!> Send me the newsletter</label> <label class="flex items-center gap-3 text-sm"><!> I agree to the terms (required)</label> <!> <p class="text-sm" aria-live="polite"> </p></form>`),b=o(`<label class="ms-7 flex items-center gap-3 text-sm"><!> </label>`),w=o(`<fieldset class="flex w-full max-w-sm flex-col gap-3"><legend class="mb-3 text-sm font-medium">Toppings</legend> <label class="flex items-center gap-3 text-sm"><!> All toppings</label> <!> <p class="text-sm" aria-live="polite"> </p></fieldset>`),T=e({docs:()=>E}),E={intro:`Checkboxes pick any number of options from a set, or agree to one thing, like terms. Unlike a [Switch](/switch), the choice usually takes effect when a form is submitted.`,examples:[{title:`Select all`,description:"Group related checkboxes in a `<fieldset>` with a `<legend>`. A checkbox that controls the rest is `indeterminate` while only some are checked; clicking it then checks them all.",source:`<script lang="ts">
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
`,component:function(e,o){d(o,!0);let c=v({Cheese:!0,Mushrooms:!1,Olives:!1,Peppers:!1}),l=m(()=>Object.keys(c).filter(e=>c[e])),p=m(()=>g(l).length===Object.keys(c).length);var _=w(),n=f(u(_),2),S=u(n);{let e=m(()=>g(l).length>0&&!g(p));t(S,{get checked(){return g(p)},get indeterminate(){return g(e)},onchange:e=>{for(let x in c)c[x]=e.currentTarget.checked}})}s(),r(n);var T=f(n,2);C(T,16,()=>Object.keys(c),e=>e,(e,x)=>{var C=b(),o=u(C);t(o,{get checked(){return c[x]},set checked(e){c[x]=e}});var s=f(o);r(C),h(()=>a(s,` ${x??``}`)),i(e,C)});var E=f(T,2),D=x(E,!0);r(_),h(e=>a(D,e),[()=>g(l).length>0?`Chosen: ${g(l).join(`, `)}`:`No toppings`]),i(e,_),y()}},{title:`In a form`,description:"Checkbox is a native checkbox, so it submits its `name` and `value` with a form when it's checked, and `required` works too.",source:`<script lang="ts">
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
`,component:function(e,C){d(C,!0);let o=_(void 0);var m=S(),v=u(m),b=u(v);t(b,{name:`newsletter`}),s(),r(v);var w=f(v,2),T=u(w);t(T,{name:`terms`,required:!0}),s(),r(w);var E=f(w,2);n(E,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,x)=>{s();var C=c(`Sign up`);i(e,C)},$$slots:{default:!0}});var D=f(E,2),O=x(D,!0);r(m),h(()=>a(O,g(o)?`Submitted: ${g(o)}`:`Not submitted yet`)),l(`submit`,m,e=>{e.preventDefault();let x=new FormData(e.currentTarget);p(o,[...x.keys()].join(`, `)||`nothing`,!0)}),i(e,m),y()}}],accessibility:['Checkbox renders `<input type="checkbox">`, so screen readers announce it as checked, not checked or mixed, and Space toggles it.',"Give it a name with a `<label>` or `aria-label`. Wrap the checkbox and its text in the `<label>`, so clicking the text toggles it too and the target is bigger than the box.",`Unchecked, the edge contrasts at least 3:1 with the page; checked, the box fills with its color. The check mark and the dash show the state too, so it doesn't rely on color alone.`],api:[{rows:[{name:`checked`,type:`boolean`,default:`false`,description:`Bindable. Whether the checkbox is checked.`},{name:`indeterminate`,type:`boolean`,default:`false`,description:`Bindable. Shows a dash instead of a check, for a checkbox whose options are only partly checked. Clicking the checkbox clears it.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the box when checked. Error and inherit color the unchecked edge too. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The box, 14, 18, 20, 24 or 28 pixels square, sits inside the shared row of the same size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding of the box.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the checkbox. Your classes override the checkbox's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `name`, `value`, `required`, `disabled` and `onchange`."}]};export{T as n,E as t};