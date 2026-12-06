import{n as e}from"./XKyaHtl9.js";import{D as t,E as n,F as r,G as i,H as a,J as o,K as s,M as c,Q as l,St as u,Tt as d,U as f,V as p,Y as m,bt as h,ct as g,dt as _,ft as v,it as y,k as b,lt as x,mt as S,n as C,ot as w,p as T,q as E,r as D,rt as O,st as k,t as A,ut as j,yt as M}from"./DE1w6tlj.js";import{t as N}from"./DZZexI44.js";import{_ as P,i as F,l as I}from"./CRQpPrUW.js";var L=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`options`,`getOptionLabel`,`option`,`onSelect`]),R=f(`<div role="option" tabindex="-1" class="m3-menu-item cursor-pointer aria-selected:bg-current/10"><!></div>`),z=f(`<!> <!>`,1);function B(e,d){let f=i();h(d,!0);let m=A(d,`value`,15,``),g=A(d,`el`,15),E=A(d,`getOptionLabel`,3,String),j=C(d,L),B=v(!1),V=v(-1),H=S(()=>l(B)&&d.options.length>0),U=S(()=>l(H)&&l(V)<d.options.length?l(V):-1);function W(e){m(E()(e)),_(B,!1),_(V,-1),d.onSelect?.(e)}function G(e){let t=d.options.length;l(H)?l(U)===-1?_(V,e===1?0:t-1,!0):_(V,(l(U)+e+t)%t):(_(B,!0),_(V,e===1?0:t-1,!0))}function K(e){if(I.ARROW_DOWN.matches(e))G(1);else if(I.ARROW_UP.matches(e))G(-1);else if(I.ENTER.matches(e)&&l(U)!==-1)W(d.options[l(U)]);else if(I.ESCAPE.matches(e)&&l(H))_(B,!1),e.stopPropagation();else{e.key===`Tab`&&_(B,!1);return}e.preventDefault()}y(()=>{l(U)!==-1&&document.getElementById(`${f}-${l(U)}`)?.scrollIntoView({block:`nearest`})});var q=z(),J=k(q);{let e=S(()=>l(H)?`${f}-listbox`:void 0),t=S(()=>l(U)===-1?void 0:`${f}-${l(U)}`),n=S(()=>P(N,{oninput:()=>{_(B,!0),_(V,-1)},onkeydown:K,onblur:()=>_(B,!1)},j));N(J,D({role:`combobox`,autocomplete:`off`,"aria-autocomplete":`list`,get"aria-expanded"(){return l(H)},get"aria-controls"(){return l(e)},get"aria-activedescendant"(){return l(t)}},()=>l(n),{get value(){return m()},set value(e){m(e)},get el(){return g()},set el(e){g(e)}}))}var Y=x(J,2),X=()=>l(H),Z=e=>{e||_(B,!1)};F(Y,{get open(){return X()},set open(e){Z(e)},get anchorEl(){return g()},placement:`bottom-start`,get id(){return`${f}-listbox`},role:`listbox`,class:`m3-menu min-w-[anchor-size(width)]`,children:(e,i)=>{var m=a(),h=k(m);n(h,17,()=>d.options,t,(e,t,n)=>{var i=R(),m=w(i),h=e=>{var n=a(),r=k(n);c(r,()=>d.option,()=>l(t)),p(e,n)},g=e=>{var n=s();O(e=>r(n,e),[()=>E()(l(t))]),p(e,n)};b(m,e=>{d.option?e(h):e(g,-1)}),u(i),O(()=>{T(i,`id`,`${f}-${n}`),T(i,`aria-selected`,n===l(U))}),o(`mousedown`,i,e=>e.preventDefault()),o(`pointermove`,i,()=>_(V,n,!0)),o(`click`,i,()=>W(l(t))),p(e,i)}),p(e,m)},$$slots:{default:!0}}),p(e,q),M()}E([`mousedown`,`pointermove`,`click`]);var V=f(`<span class="flex flex-col"> <span class="text-xs text-m3-on-surface-variant"> </span></span>`),H=f(`<div class="flex w-full max-w-sm flex-col gap-2"><label class="flex flex-col gap-1 text-sm">Assignee <!></label> <p class="text-sm"> </p></div>`);function U(e,t){h(t,!0);let n=[{name:`Ada Lovelace`,email:`ada@example.com`},{name:`Alan Turing`,email:`alan@example.com`},{name:`Grace Hopper`,email:`grace@example.com`},{name:`Katherine Johnson`,email:`katherine@example.com`},{name:`Margaret Hamilton`,email:`margaret@example.com`}],i=v(``),a=v(void 0),o=S(()=>n.filter(({name:e,email:t})=>`${e} ${t}`.toLowerCase().includes(l(i).trim().toLowerCase())));var s=H(),c=w(s);B(x(w(c)),{get options(){return l(o)},getOptionLabel:e=>e.name,onSelect:e=>_(a,e,!0),get value(){return l(i)},set value(e){_(i,e,!0)},option:(e,t=d)=>{var n=V(),i=w(n),a=x(i),o=g(a,!0);u(n),O(()=>{r(i,`${t().name??``} `),r(o,t().email)}),p(e,n)},$$slots:{option:!0}}),u(c);var f=x(c,2),m=g(f);u(s),O(()=>r(m,`Assigned to ${l(a)?.email??`nobody`??``}`)),p(e,s),M()}var W=`Argentina.Australia.Austria.Belgium.Brazil.Canada.Chile.China.Colombia.Denmark.Egypt.Finland.France.Germany.Greece.India.Indonesia.Ireland.Italy.Japan.Kenya.Mexico.Netherlands.New Zealand.Nigeria.Norway.Peru.Poland.Portugal.South Africa.South Korea.Spain.Sweden.Switzerland.Thailand.Turkey.United Kingdom.United States.Vietnam`.split(`.`),G=f(`<form class="flex w-full max-w-sm flex-col gap-2"><!> <p class="text-sm"> </p></form>`);function K(e,t){h(t,!0);let n=v(``),i=v(j([])),a=v(``);async function o(e){await new Promise(e=>setTimeout(e,300));let t=e.trim().toLowerCase();return t?W.filter(e=>e.toLowerCase().includes(t)):[]}y(()=>{let e=l(n),t=!0;return o(e).then(e=>{t&&_(i,e,!0)}),()=>t=!1});var s=G(),c=w(s);B(c,{get options(){return l(i)},type:`search`,"aria-label":`Search countries`,placeholder:`Search countries`,get value(){return l(n)},set value(e){_(n,e,!0)}});var d=x(c,2),f=g(d);u(s),O(()=>r(f,`Searched for: ${(l(a)||`nothing yet`)??``}`)),m(`submit`,s,e=>{e.preventDefault(),_(a,l(n),!0)}),p(e,s),M()}var q=`<script lang="ts">
  import { Autocomplete } from "#lib/index.js";

  type Person = { name: string; email: string };

  const people: Person[] = [
    { name: "Ada Lovelace", email: "ada@example.com" },
    { name: "Alan Turing", email: "alan@example.com" },
    { name: "Grace Hopper", email: "grace@example.com" },
    { name: "Katherine Johnson", email: "katherine@example.com" },
    { name: "Margaret Hamilton", email: "margaret@example.com" },
  ];

  let query = $state("");
  let assignee: Person | undefined = $state();

  const matches = $derived(
    people.filter(({ name, email }) =>
      \`\${name} \${email}\`.toLowerCase().includes(query.trim().toLowerCase()),
    ),
  );
<\/script>

<div class="flex w-full max-w-sm flex-col gap-2">
  <label class="flex flex-col gap-1 text-sm">
    Assignee
    <Autocomplete
      bind:value={query}
      options={matches}
      getOptionLabel={(person) => person.name}
      onSelect={(person) => (assignee = person)}
    >
      {#snippet option(person)}
        <span class="flex flex-col">
          {person.name}
          <span class="text-xs text-m3-on-surface-variant">{person.email}</span>
        </span>
      {/snippet}
    </Autocomplete>
  </label>
  <p class="text-sm">Assigned to {assignee?.email ?? "nobody"}</p>
</div>
`,J=`<script lang="ts">
  import { Autocomplete } from "#lib/index.js";
  import { COUNTRIES } from "../countries.js";

  let query = $state("");
  let results: string[] = $state([]);
  let submitted = $state("");

  async function search(text: string): Promise<string[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const words = text.trim().toLowerCase();
    return words
      ? COUNTRIES.filter((name) => name.toLowerCase().includes(words))
      : [];
  }

  $effect(() => {
    const text = query;
    let current = true;
    search(text).then((found) => {
      if (current) results = found;
    });
    return () => (current = false);
  });
<\/script>

<form
  class="flex w-full max-w-sm flex-col gap-2"
  onsubmit={(event) => {
    event.preventDefault();
    submitted = query;
  }}
>
  <Autocomplete
    bind:value={query}
    options={results}
    type="search"
    aria-label="Search countries"
    placeholder="Search countries"
  />
  <p class="text-sm">Searched for: {submitted || "nothing yet"}</p>
</form>
`,Y=e({docs:()=>X}),X={intro:"Autocomplete suggests values as someone types into a text field. Pass the suggestions that match what's typed as `options`; the list opens while typing and closes when there are none.",examples:[{title:`Objects and custom options`,description:"Options can be any type. `getOptionLabel` turns one into the text that fills the field, and the `option` snippet renders it in the list. `onSelect` receives the chosen option.",source:q,component:U},{title:`Search as you type`,description:`Options can come from a server. The list opens when results arrive, and Enter submits the form unless a suggestion is highlighted.`,source:J,component:K}],accessibility:["The field is a `combobox` with `aria-expanded` and `aria-controls` pointing at a `listbox` of options, as in the ARIA combobox pattern. Label it with a `<label>` or `aria-label`.","Focus stays in the field. Down and Up Arrow highlight options, and `aria-activedescendant` tells screen readers which one is highlighted.",`Enter or a click chooses the highlighted option, fills the field with its label and closes the list. With nothing highlighted, Enter submits the form.`,`Escape closes the list without changing the field, and Tab or leaving the field closes it too.`],api:[{rows:[{name:`options`,type:`T[]`,description:`The suggestions to show, already filtered by what's typed. The list closes when it's empty.`},{name:`value`,type:`string`,default:`""`,description:`Bindable. The field's text, set to an option's label when it's chosen.`},{name:`getOptionLabel`,type:`(option: T) => string`,default:`String`,description:`The text for an option.`},{name:`option`,type:`Snippet<[T]>`,description:`Renders an option in the list. Defaults to its label.`},{name:`onSelect`,type:`(option: T) => void`,description:`Called when an option is chosen.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."}],note:"Autocomplete takes every Input prop, like `variant`, `size`, `shape` and `placeholder`, and passes other attributes and event handlers to the `<input>`."}]};export{B as i,Y as n,W as r,X as t};