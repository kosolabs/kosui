import{n as e}from"./XKyaHtl9.js";import{B as t,E as n,G as r,H as i,J as a,K as o,O as s,P as c,St as l,T as u,Tt as d,V as f,W as p,Z as m,bt as h,ct as g,dt as _,ft as v,j as y,lt as b,mt as x,n as S,nt as C,ot as w,p as T,q as E,r as D,rt as O,st as k,t as A,ut as j,yt as M}from"./D64341MQ.js";import{t as N}from"./CgFdlMH6.js";import{c as P,h as F,i as I}from"./Cu2MsOBp.js";var L=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`options`,`getOptionLabel`,`option`,`onSelect`]),R=i(`<div role="option" tabindex="-1" class="m3-menu-item cursor-pointer aria-selected:bg-current/10"><!></div>`),z=i(`<!> <!>`,1);function B(e,i){let a=p();h(i,!0);let o=A(i,`value`,15,``),d=A(i,`el`,15),g=A(i,`getOptionLabel`,3,String),j=S(i,L),B=v(!1),V=v(-1),H=x(()=>m(B)&&i.options.length>0),U=x(()=>m(H)&&m(V)<i.options.length?m(V):-1);function W(e){o(g()(e)),_(B,!1),_(V,-1),i.onSelect?.(e)}function G(e){let t=i.options.length;m(H)?m(U)===-1?_(V,e===1?0:t-1,!0):_(V,(m(U)+e+t)%t):(_(B,!0),_(V,e===1?0:t-1,!0))}function K(e){if(P.ARROW_DOWN.matches(e))G(1);else if(P.ARROW_UP.matches(e))G(-1);else if(P.ENTER.matches(e)&&m(U)!==-1)W(i.options[m(U)]);else if(P.ESCAPE.matches(e)&&m(H))_(B,!1),e.stopPropagation();else{e.key===`Tab`&&_(B,!1);return}e.preventDefault()}O(()=>{m(U)!==-1&&document.getElementById(`${a}-${m(U)}`)?.scrollIntoView({block:`nearest`})});var q=z(),J=k(q);{let e=x(()=>m(H)?`${a}-listbox`:void 0),t=x(()=>m(U)===-1?void 0:`${a}-${m(U)}`),n=x(()=>F(N,{oninput:()=>{_(B,!0),_(V,-1)},onkeydown:K,onblur:()=>_(B,!1)},j));N(J,D({role:`combobox`,autocomplete:`off`,"aria-autocomplete":`list`,get"aria-expanded"(){return m(H)},get"aria-controls"(){return m(e)},get"aria-activedescendant"(){return m(t)}},()=>m(n),{get value(){return o()},set value(e){o(e)},get el(){return d()},set el(e){d(e)}}))}var Y=b(J,2),X=()=>m(H),Z=e=>{e||_(B,!1)};I(Y,{get open(){return X()},set open(e){Z(e)},get anchorEl(){return d()},placement:`bottom-start`,get id(){return`${a}-listbox`},role:`listbox`,class:`m3-menu min-w-[anchor-size(width)]`,children:(e,o)=>{var d=f(),p=k(d);u(p,17,()=>i.options,n,(e,n,o)=>{var u=R(),d=w(u),p=e=>{var r=f(),a=k(r);y(a,()=>i.option,()=>m(n)),t(e,r)},h=e=>{var i=r();C(e=>c(i,e),[()=>g()(m(n))]),t(e,i)};s(d,e=>{i.option?e(p):e(h,-1)}),l(u),C(()=>{T(u,`id`,`${a}-${o}`),T(u,`aria-selected`,o===m(U))}),E(`mousedown`,u,e=>e.preventDefault()),E(`pointermove`,u,()=>_(V,o,!0)),E(`click`,u,()=>W(m(n))),t(e,u)}),t(e,d)},$$slots:{default:!0}}),t(e,q),M()}o([`mousedown`,`pointermove`,`click`]);var V=i(`<span class="flex flex-col"> <span class="text-xs text-m3-on-surface-variant"> </span></span>`),H=i(`<div class="flex w-full max-w-sm flex-col gap-2"><label class="flex flex-col gap-1 text-sm">Assignee <!></label> <p class="text-sm"> </p></div>`);function U(e,n){h(n,!0);let r=[{name:`Ada Lovelace`,email:`ada@example.com`},{name:`Alan Turing`,email:`alan@example.com`},{name:`Grace Hopper`,email:`grace@example.com`},{name:`Katherine Johnson`,email:`katherine@example.com`},{name:`Margaret Hamilton`,email:`margaret@example.com`}],i=v(``),a=v(void 0),o=x(()=>r.filter(({name:e,email:t})=>`${e} ${t}`.toLowerCase().includes(m(i).trim().toLowerCase())));var s=H(),u=w(s);B(b(w(u)),{get options(){return m(o)},getOptionLabel:e=>e.name,onSelect:e=>_(a,e,!0),get value(){return m(i)},set value(e){_(i,e,!0)},option:(e,n=d)=>{var r=V(),i=w(r),a=b(i),o=g(a,!0);l(r),C(()=>{c(i,`${n().name??``} `),c(o,n().email)}),t(e,r)},$$slots:{option:!0}}),l(u);var f=b(u,2),p=g(f);l(s),C(()=>c(p,`Assigned to ${m(a)?.email??`nobody`??``}`)),t(e,s),M()}var W=`Argentina.Australia.Austria.Belgium.Brazil.Canada.Chile.China.Colombia.Denmark.Egypt.Finland.France.Germany.Greece.India.Indonesia.Ireland.Italy.Japan.Kenya.Mexico.Netherlands.New Zealand.Nigeria.Norway.Peru.Poland.Portugal.South Africa.South Korea.Spain.Sweden.Switzerland.Thailand.Turkey.United Kingdom.United States.Vietnam`.split(`.`),G=i(`<form class="flex w-full max-w-sm flex-col gap-2"><!> <p class="text-sm"> </p></form>`);function K(e,n){h(n,!0);let r=v(``),i=v(j([])),o=v(``);async function s(e){await new Promise(e=>setTimeout(e,300));let t=e.trim().toLowerCase();return t?W.filter(e=>e.toLowerCase().includes(t)):[]}O(()=>{let e=m(r),t=!0;return s(e).then(e=>{t&&_(i,e,!0)}),()=>t=!1});var u=G(),d=w(u);B(d,{get options(){return m(i)},type:`search`,"aria-label":`Search countries`,placeholder:`Search countries`,get value(){return m(r)},set value(e){_(r,e,!0)}});var f=b(d,2),p=g(f);l(u),C(()=>c(p,`Searched for: ${(m(o)||`nothing yet`)??``}`)),a(`submit`,u,e=>{e.preventDefault(),_(o,m(r),!0)}),t(e,u),M()}var q=`<script lang="ts">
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