import{n as e}from"./XKyaHtl9.js";import{E as t,F as n,K as r,Q as i,St as a,U as o,V as s,Y as c,a as l,bt as u,ct as d,d as f,dt as p,ft as m,i as h,lt as g,mt as _,n as v,o as y,ot as b,rt as x,t as S,ut as C,xt as w,yt as T}from"./DE1w6tlj.js";import{b as E,g as D,n as O}from"./CRQpPrUW.js";var k={xs:`size-3.5`,sm:`size-4.5`,md:`size-5`,lg:`size-6`,xl:`size-7`},A={primary:`text-m3-primary [--mark:var(--color-m3-on-primary)]`,secondary:`text-m3-secondary [--mark:var(--color-m3-on-secondary)]`,tertiary:`text-m3-tertiary [--mark:var(--color-m3-on-tertiary)]`,error:`text-m3-error ring-current [--mark:var(--color-m3-on-error)]`,plain:`text-m3-on-surface [--mark:var(--color-m3-surface)]`,inherit:`ring-current [--mark:var(--color-m3-surface)]`},j=new Set([`$$slots`,`$$events`,`$$legacy`,`checked`,`indeterminate`,`el`,`class`,`color`,`size`,`shape`]),M=o(`<input/>`);function N(e,t){u(t,!0);let n=S(t,`checked`,15),r=S(t,`indeterminate`,15),i=S(t,`el`,15),a=S(t,`color`,3,`primary`),o=S(t,`size`,3,`sm`),c=S(t,`shape`,3,`xs`),d=v(t,j);var p=M();f(p,e=>({type:`checkbox`,class:e,...d}),[()=>E(`relative inline-block shrink-0 cursor-pointer appearance-none align-middle ring-2 ring-m3-on-surface-variant ring-inset checked:bg-current checked:ring-current indeterminate:bg-current indeterminate:ring-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-38 motion-safe:transition-colors`,A[a()],k[o()],D({shape:c()}),t.class)],void 0,void 0,`svelte-1lfgydy`,!0),l(p,e=>i(e),()=>i()),y(p,n),h(`indeterminate`,`change`,p,r,r),s(e,p),T()}var P=o(`<form class="flex w-full max-w-sm flex-col gap-3"><label class="flex items-center gap-3 text-sm"><!> Send me the newsletter</label> <label class="flex items-center gap-3 text-sm"><!> I agree to the terms (required)</label> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function F(e,t){u(t,!0);let o=m(void 0);var l=P(),f=b(l);N(b(f),{name:`newsletter`}),w(),a(f);var h=g(f,2);N(b(h),{name:`terms`,required:!0}),w(),a(h);var _=g(h,2);O(_,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,t)=>{w();var n=r(`Sign up`);s(e,n)},$$slots:{default:!0}});var v=g(_,2),y=d(v,!0);a(l),x(()=>n(y,i(o)?`Submitted: ${i(o)}`:`Not submitted yet`)),c(`submit`,l,e=>{e.preventDefault();let t=new FormData(e.currentTarget);p(o,[...t.keys()].join(`, `)||`nothing`,!0)}),s(e,l),T()}var I=o(`<label class="ms-7 flex items-center gap-3 text-sm"><!> </label>`),L=o(`<fieldset class="flex w-full max-w-sm flex-col gap-3"><legend class="mb-3 text-sm font-medium">Toppings</legend> <label class="flex items-center gap-3 text-sm"><!> All toppings</label> <!> <p class="text-sm" aria-live="polite"> </p></fieldset>`);function R(e,r){u(r,!0);let o=C({Cheese:!0,Mushrooms:!1,Olives:!1,Peppers:!1}),c=_(()=>Object.keys(o).filter(e=>o[e])),l=_(()=>i(c).length===Object.keys(o).length);var f=L(),p=g(b(f),2),m=b(p);{let e=_(()=>i(c).length>0&&!i(l));N(m,{get checked(){return i(l)},get indeterminate(){return i(e)},onchange:e=>{for(let t in o)o[t]=e.currentTarget.checked}})}w(),a(p);var h=g(p,2);t(h,16,()=>Object.keys(o),e=>e,(e,t)=>{var r=I(),i=b(r);N(i,{get checked(){return o[t]},set checked(e){o[t]=e}});var c=g(i);a(r),x(()=>n(c,` ${t??``}`)),s(e,r)});var v=g(h,2),y=d(v,!0);a(f),x(e=>n(y,e),[()=>i(c).length>0?`Chosen: ${i(c).join(`, `)}`:`No toppings`]),s(e,f),T()}var z=`<script lang="ts">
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