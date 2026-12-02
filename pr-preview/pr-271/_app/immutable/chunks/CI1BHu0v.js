import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,J as i,P as a,St as o,T as s,Z as c,a as l,bt as u,ct as d,d as f,dt as p,ft as m,i as h,lt as g,mt as _,n as v,nt as y,o as b,ot as x,t as S,ut as C,xt as w,yt as T}from"./D64341MQ.js";import{m as E,n as D,v as O}from"./Cu2MsOBp.js";var k={xs:`size-3.5`,sm:`size-4.5`,md:`size-5`,lg:`size-6`,xl:`size-7`},A={primary:`text-m3-primary [--mark:var(--color-m3-on-primary)]`,secondary:`text-m3-secondary [--mark:var(--color-m3-on-secondary)]`,tertiary:`text-m3-tertiary [--mark:var(--color-m3-on-tertiary)]`,error:`text-m3-error ring-current [--mark:var(--color-m3-on-error)]`,plain:`text-m3-on-surface [--mark:var(--color-m3-surface)]`,inherit:`ring-current [--mark:var(--color-m3-surface)]`},j=new Set([`$$slots`,`$$events`,`$$legacy`,`checked`,`indeterminate`,`el`,`class`,`color`,`size`,`shape`]),M=r(`<input/>`);function N(e,n){u(n,!0);let r=S(n,`checked`,15),i=S(n,`indeterminate`,15),a=S(n,`el`,15),o=S(n,`color`,3,`primary`),s=S(n,`size`,3,`sm`),c=S(n,`shape`,3,`xs`),d=v(n,j);var p=M();f(p,e=>({type:`checkbox`,class:e,...d}),[()=>O(`relative inline-block shrink-0 cursor-pointer appearance-none align-middle ring-2 ring-m3-on-surface-variant ring-inset checked:bg-current checked:ring-current indeterminate:bg-current indeterminate:ring-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-38 motion-safe:transition-colors`,A[o()],k[s()],E({shape:c()}),n.class)],void 0,void 0,`svelte-1lfgydy`,!0),l(p,e=>a(e),()=>a()),b(p,r),h(`indeterminate`,`change`,p,i,i),t(e,p),T()}var P=r(`<form class="flex w-full max-w-sm flex-col gap-3"><label class="flex items-center gap-3 text-sm"><!> Send me the newsletter</label> <label class="flex items-center gap-3 text-sm"><!> I agree to the terms (required)</label> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function F(e,r){u(r,!0);let s=m(void 0);var l=P(),f=x(l);N(x(f),{name:`newsletter`}),w(),o(f);var h=g(f,2);N(x(h),{name:`terms`,required:!0}),w(),o(h);var _=g(h,2);D(_,{type:`submit`,variant:`filled`,class:`self-start`,children:(e,r)=>{w();var i=n(`Sign up`);t(e,i)},$$slots:{default:!0}});var v=g(_,2),b=d(v,!0);o(l),y(()=>a(b,c(s)?`Submitted: ${c(s)}`:`Not submitted yet`)),i(`submit`,l,e=>{e.preventDefault();let t=new FormData(e.currentTarget);p(s,[...t.keys()].join(`, `)||`nothing`,!0)}),t(e,l),T()}var I=r(`<label class="ms-7 flex items-center gap-3 text-sm"><!> </label>`),L=r(`<fieldset class="flex w-full max-w-sm flex-col gap-3"><legend class="mb-3 text-sm font-medium">Toppings</legend> <label class="flex items-center gap-3 text-sm"><!> All toppings</label> <!> <p class="text-sm" aria-live="polite"> </p></fieldset>`);function R(e,n){u(n,!0);let r=C({Cheese:!0,Mushrooms:!1,Olives:!1,Peppers:!1}),i=_(()=>Object.keys(r).filter(e=>r[e])),l=_(()=>c(i).length===Object.keys(r).length);var f=L(),p=g(x(f),2),m=x(p);{let e=_(()=>c(i).length>0&&!c(l));N(m,{get checked(){return c(l)},get indeterminate(){return c(e)},onchange:e=>{for(let t in r)r[t]=e.currentTarget.checked}})}w(),o(p);var h=g(p,2);s(h,16,()=>Object.keys(r),e=>e,(e,n)=>{var i=I(),s=x(i);N(s,{get checked(){return r[n]},set checked(e){r[n]=e}});var c=g(s);o(i),y(()=>a(c,` ${n??``}`)),t(e,i)});var v=g(h,2),b=d(v,!0);o(f),y(e=>a(b,e),[()=>c(i).length>0?`Chosen: ${c(i).join(`, `)}`:`No toppings`]),t(e,f),T()}var z=`<script lang="ts">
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