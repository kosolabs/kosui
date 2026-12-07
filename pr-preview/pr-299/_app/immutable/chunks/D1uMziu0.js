import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as r,F as i,K as a,R as o,Tt as s,U as c,a as l,bt as u,d,dt as f,gt as p,i as m,it as h,mt as g,n as _,nt as v,o as y,pt as b,rt as x,t as S,tt as C,w,yt as T}from"./CC0BzYSy.js";import{b as E,g as D,n as O}from"./4pSatGAh.js";var k={xs:`size-3.5`,sm:`size-4.5`,md:`size-5`,lg:`size-6`,xl:`size-7`},A={primary:`text-m3-primary [--mark:var(--color-m3-on-primary)]`,secondary:`text-m3-secondary [--mark:var(--color-m3-on-secondary)]`,tertiary:`text-m3-tertiary [--mark:var(--color-m3-on-tertiary)]`,error:`text-m3-error ring-current [--mark:var(--color-m3-on-error)]`,plain:`text-m3-on-surface [--mark:var(--color-m3-surface)]`,inherit:`ring-current [--mark:var(--color-m3-surface)]`},j=new Set([`$$slots`,`$$events`,`$$legacy`,`checked`,`indeterminate`,`el`,`class`,`color`,`size`,`shape`]),M=n(`<input/>`);function N(e,t){u(t,!0);let n=S(t,`checked`,15),r=S(t,`indeterminate`,15),i=S(t,`el`,15),a=S(t,`color`,3,`primary`),s=S(t,`size`,3,`sm`),c=S(t,`shape`,3,`xs`),f=_(t,j);var p=M();d(p,e=>({type:`checkbox`,class:e,...f}),[()=>E(`relative inline-block shrink-0 cursor-pointer appearance-none align-middle ring-2 ring-m3-on-surface-variant ring-inset checked:bg-current checked:ring-current indeterminate:bg-current indeterminate:ring-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-38 motion-safe:transition-colors`,A[a()],k[s()],D({shape:c()}),t.class)],void 0,void 0,`svelte-1lfgydy`,!0),l(p,e=>i(e),()=>i()),y(p,n),m(`indeterminate`,`change`,p,r,r),o(e,p),T()}var P=n(`<form class="flex w-full max-w-sm flex-col gap-3"><label class="flex items-center gap-3 text-sm"><!> Send me the newsletter</label> <label class="flex items-center gap-3 text-sm"><!> I agree to the terms (required)</label> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function F(e,n){u(n,!0);let l=g(void 0);var d=P(),p=t(d);N(t(p),{name:`newsletter`}),s(),r(p);var m=v(p,2);N(t(m),{name:`terms`,required:!0}),s(),r(m);var _=v(m,2);O(_,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,t)=>{s();var n=c(`Sign up`);o(e,n)},$$slots:{default:!0}});var y=v(_,2),x=C(y,!0);r(d),f(()=>i(x,h(l)?`Submitted: ${h(l)}`:`Not submitted yet`)),a(`submit`,d,e=>{e.preventDefault();let t=new FormData(e.currentTarget);b(l,[...t.keys()].join(`, `)||`nothing`,!0)}),o(e,d),T()}var I=n(`<label class="ms-7 flex items-center gap-3 text-sm"><!> </label>`),L=n(`<fieldset class="flex w-full max-w-sm flex-col gap-3"><legend class="mb-3 text-sm font-medium">Toppings</legend> <label class="flex items-center gap-3 text-sm"><!> All toppings</label> <!> <p class="text-sm" aria-live="polite"> </p></fieldset>`);function R(e,n){u(n,!0);let a=x({Cheese:!0,Mushrooms:!1,Olives:!1,Peppers:!1}),c=p(()=>Object.keys(a).filter(e=>a[e])),l=p(()=>h(c).length===Object.keys(a).length);var d=L(),m=v(t(d),2),g=t(m);{let e=p(()=>h(c).length>0&&!h(l));N(g,{get checked(){return h(l)},get indeterminate(){return h(e)},onchange:e=>{for(let t in a)a[t]=e.currentTarget.checked}})}s(),r(m);var _=v(m,2);w(_,16,()=>Object.keys(a),e=>e,(e,n)=>{var s=I(),c=t(s);N(c,{get checked(){return a[n]},set checked(e){a[n]=e}});var l=v(c);r(s),f(()=>i(l,` ${n??``}`)),o(e,s)});var y=v(_,2),b=C(y,!0);r(d),f(e=>i(b,e),[()=>h(c).length>0?`Chosen: ${h(c).join(`, `)}`:`No toppings`]),o(e,d),T()}var z=`<script lang="ts">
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
`,B=`<script lang="ts">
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
`,V=e({docs:()=>H}),H={intro:`Checkboxes pick any number of options from a set, or agree to one thing, like terms. Unlike a [Switch](/switch), the choice usually takes effect when a form is submitted.`,examples:[{title:`Select all`,description:"Group related checkboxes in a `<fieldset>` with a `<legend>`. A checkbox that controls the rest is `indeterminate` while only some are checked; clicking it then checks them all.",source:B,component:R},{title:`In a form`,description:"Checkbox is a native checkbox, so it submits its `name` and `value` with a form when it's checked, and `required` works too.",source:z,component:F}],accessibility:['Checkbox renders `<input type="checkbox">`, so screen readers announce it as checked, not checked or mixed, and Space toggles it.',"Give it a name with a `<label>` or `aria-label`. Wrap the checkbox and its text in the `<label>`, so clicking the text toggles it too and the target is bigger than the box.",`Unchecked, the edge contrasts at least 3:1 with the page; checked, the box fills with its color. The check mark and the dash show the state too, so it doesn't rely on color alone.`],api:[{rows:[{name:`checked`,type:`boolean`,default:`false`,description:`Bindable. Whether the checkbox is checked.`},{name:`indeterminate`,type:`boolean`,default:`false`,description:`Bindable. Shows a dash instead of a check, for a checkbox whose options are only partly checked. Clicking the checkbox clears it.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the box when checked. Error and inherit color the unchecked edge too. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The box, 14, 18, 20, 24 or 28 pixels square, sits inside the shared row of the same size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding of the box.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the checkbox. Your classes override the checkbox's.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `name`, `value`, `required`, `disabled` and `onchange`."}]};export{V as n,N as r,H as t};