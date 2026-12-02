import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,J as i,P as a,T as o,Z as s,a as c,at as l,bt as u,ct as d,d as f,dt as p,i as m,lt as h,n as g,nt as _,o as v,pt as y,st as b,t as x,ut as S,vt as C,xt as w,yt as T}from"./CLlS_O9K.js";import{h as E,n as D,y as O}from"./C5FeLgoE.js";var k={xs:`size-3.5`,sm:`size-4.5`,md:`size-5`,lg:`size-6`,xl:`size-7`},A={primary:`text-m3-primary [--mark:var(--color-m3-on-primary)]`,secondary:`text-m3-secondary [--mark:var(--color-m3-on-secondary)]`,tertiary:`text-m3-tertiary [--mark:var(--color-m3-on-tertiary)]`,error:`text-m3-error ring-current [--mark:var(--color-m3-on-error)]`,plain:`text-m3-on-surface [--mark:var(--color-m3-surface)]`,inherit:`ring-current [--mark:var(--color-m3-surface)]`},j=new Set([`$$slots`,`$$events`,`$$legacy`,`checked`,`indeterminate`,`el`,`class`,`color`,`size`,`shape`]),M=r(`<input/>`);function N(e,n){T(n,!0);let r=x(n,`checked`,15),i=x(n,`indeterminate`,15),a=x(n,`el`,15),o=x(n,`color`,3,`primary`),s=x(n,`size`,3,`sm`),l=x(n,`shape`,3,`xs`),u=g(n,j);var d=M();f(d,e=>({type:`checkbox`,class:e,...u}),[()=>O(`relative inline-block shrink-0 cursor-pointer appearance-none align-middle ring-2 ring-m3-on-surface-variant ring-inset checked:bg-current checked:ring-current indeterminate:bg-current indeterminate:ring-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-38 motion-safe:transition-colors`,A[o()],k[s()],E({shape:l()}),n.class)],void 0,void 0,`svelte-1lfgydy`,!0),c(d,e=>a(e),()=>a()),v(d,r),m(`indeterminate`,`change`,d,i,i),t(e,d),C()}var P=r(`<form class="flex w-full max-w-sm flex-col gap-3"><label class="flex items-center gap-3 text-sm"><!> Send me the newsletter</label> <label class="flex items-center gap-3 text-sm"><!> I agree to the terms (required)</label> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function F(e,r){T(r,!0);let o=p(void 0);var c=P(),f=l(c);N(l(f),{name:`newsletter`}),u(),w(f);var m=d(f,2);N(l(m),{name:`terms`,required:!0}),u(),w(m);var h=d(m,2);D(h,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,r)=>{u();var i=n(`Sign up`);t(e,i)},$$slots:{default:!0}});var g=d(h,2),v=b(g,!0);w(c),_(()=>a(v,s(o)?`Submitted: ${s(o)}`:`Not submitted yet`)),i(`submit`,c,e=>{e.preventDefault();let t=new FormData(e.currentTarget);S(o,[...t.keys()].join(`, `)||`nothing`,!0)}),t(e,c),C()}var I=r(`<label class="ms-7 flex items-center gap-3 text-sm"><!> </label>`),L=r(`<fieldset class="flex w-full max-w-sm flex-col gap-3"><legend class="mb-3 text-sm font-medium">Toppings</legend> <label class="flex items-center gap-3 text-sm"><!> All toppings</label> <!> <p class="text-sm" aria-live="polite"> </p></fieldset>`);function R(e,n){T(n,!0);let r=h({Cheese:!0,Mushrooms:!1,Olives:!1,Peppers:!1}),i=y(()=>Object.keys(r).filter(e=>r[e])),c=y(()=>s(i).length===Object.keys(r).length);var f=L(),p=d(l(f),2),m=l(p);{let e=y(()=>s(i).length>0&&!s(c));N(m,{get checked(){return s(c)},get indeterminate(){return s(e)},onchange:e=>{for(let t in r)r[t]=e.currentTarget.checked}})}u(),w(p);var g=d(p,2);o(g,16,()=>Object.keys(r),e=>e,(e,n)=>{var i=I(),o=l(i);N(o,{get checked(){return r[n]},set checked(e){r[n]=e}});var s=d(o);w(i),_(()=>a(s,` ${n??``}`)),t(e,i)});var v=d(g,2),x=b(v,!0);w(f),_(e=>a(x,e),[()=>s(i).length>0?`Chosen: ${s(i).join(`, `)}`:`No toppings`]),t(e,f),C()}var z=`<script lang="ts">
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