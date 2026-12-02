import{n as e}from"./XKyaHtl9.js";import{B as t,E as n,G as r,H as i,J as a,K as o,O as s,P as c,T as l,V as u,W as d,Z as f,at as p,ct as m,dt as h,j as g,lt as _,n as v,nt as y,ot as b,p as x,pt as S,q as C,r as w,rt as T,st as E,t as D,ut as O,vt as k,wt as A,xt as j,yt as M}from"./CLlS_O9K.js";import{t as N}from"./DwtTJXhA.js";import{g as P,i as F,l as I}from"./C5FeLgoE.js";var L=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`options`,`getOptionLabel`,`option`,`onSelect`]),R=i(`<div role="option" tabindex="-1" class="m3-menu-item cursor-pointer aria-selected:bg-current/10"><!></div>`),z=i(`<!> <!>`,1);function B(e,i){let a=d();M(i,!0);let o=D(i,`value`,15,``),_=D(i,`el`,15),E=D(i,`getOptionLabel`,3,String),A=v(i,L),B=h(!1),V=h(-1),H=S(()=>f(B)&&i.options.length>0),U=S(()=>f(H)&&f(V)<i.options.length?f(V):-1);function W(e){o(E()(e)),O(B,!1),O(V,-1),i.onSelect?.(e)}function G(e){let t=i.options.length;f(H)?f(U)===-1?O(V,e===1?0:t-1,!0):O(V,(f(U)+e+t)%t):(O(B,!0),O(V,e===1?0:t-1,!0))}function K(e){if(I.ARROW_DOWN.matches(e))G(1);else if(I.ARROW_UP.matches(e))G(-1);else if(I.ENTER.matches(e)&&f(U)!==-1)W(i.options[f(U)]);else if(I.ESCAPE.matches(e)&&f(H))O(B,!1),e.stopPropagation();else{e.key===`Tab`&&O(B,!1);return}e.preventDefault()}T(()=>{f(U)!==-1&&document.getElementById(`${a}-${f(U)}`)?.scrollIntoView({block:`nearest`})});var q=z(),J=b(q);{let e=S(()=>f(H)?`${a}-listbox`:void 0),t=S(()=>f(U)===-1?void 0:`${a}-${f(U)}`),n=S(()=>P(N,{oninput:()=>{O(B,!0),O(V,-1)},onkeydown:K,onblur:()=>O(B,!1)},A));N(J,w({role:`combobox`,autocomplete:`off`,"aria-autocomplete":`list`,get"aria-expanded"(){return f(H)},get"aria-controls"(){return f(e)},get"aria-activedescendant"(){return f(t)}},()=>f(n),{get value(){return o()},set value(e){o(e)},get el(){return _()},set el(e){_(e)}}))}var Y=m(J,2),X=()=>f(H),Z=e=>{e||O(B,!1)};F(Y,{get open(){return X()},set open(e){Z(e)},get anchorEl(){return _()},placement:`bottom-start`,get id(){return`${a}-listbox`},role:`listbox`,class:`m3-menu min-w-[anchor-size(width)]`,children:(e,o)=>{var d=u(),m=b(d);l(m,17,()=>i.options,n,(e,n,o)=>{var l=R(),d=p(l),m=e=>{var r=u(),a=b(r);g(a,()=>i.option,()=>f(n)),t(e,r)},h=e=>{var i=r();y(e=>c(i,e),[()=>E()(f(n))]),t(e,i)};s(d,e=>{i.option?e(m):e(h,-1)}),j(l),y(()=>{x(l,`id`,`${a}-${o}`),x(l,`aria-selected`,o===f(U))}),C(`mousedown`,l,e=>e.preventDefault()),C(`pointermove`,l,()=>O(V,o,!0)),C(`click`,l,()=>W(f(n))),t(e,l)}),t(e,d)},$$slots:{default:!0}}),t(e,q),k()}o([`mousedown`,`pointermove`,`click`]);var V=i(`<span class="flex flex-col"> <span class="text-xs text-m3-on-surface-variant"> </span></span>`),H=i(`<div class="flex w-full max-w-sm flex-col gap-2"><label class="flex flex-col gap-1 text-sm">Assignee <!></label> <p class="text-sm"> </p></div>`);function U(e,n){M(n,!0);let r=[{name:`Ada Lovelace`,email:`ada@example.com`},{name:`Alan Turing`,email:`alan@example.com`},{name:`Grace Hopper`,email:`grace@example.com`},{name:`Katherine Johnson`,email:`katherine@example.com`},{name:`Margaret Hamilton`,email:`margaret@example.com`}],i=h(``),a=h(void 0),o=S(()=>r.filter(({name:e,email:t})=>`${e} ${t}`.toLowerCase().includes(f(i).trim().toLowerCase())));var s=H(),l=p(s);B(m(p(l)),{get options(){return f(o)},getOptionLabel:e=>e.name,onSelect:e=>O(a,e,!0),get value(){return f(i)},set value(e){O(i,e,!0)},option:(e,n=A)=>{var r=V(),i=p(r),a=m(i),o=E(a,!0);j(r),y(()=>{c(i,`${n().name??``} `),c(o,n().email)}),t(e,r)},$$slots:{option:!0}}),j(l);var u=m(l,2),d=E(u);j(s),y(()=>c(d,`Assigned to ${f(a)?.email??`nobody`??``}`)),t(e,s),k()}var W=`Argentina.Australia.Austria.Belgium.Brazil.Canada.Chile.China.Colombia.Denmark.Egypt.Finland.France.Germany.Greece.India.Indonesia.Ireland.Italy.Japan.Kenya.Mexico.Netherlands.New Zealand.Nigeria.Norway.Peru.Poland.Portugal.South Africa.South Korea.Spain.Sweden.Switzerland.Thailand.Turkey.United Kingdom.United States.Vietnam`.split(`.`),G=i(`<form class="flex w-full max-w-sm flex-col gap-2"><!> <p class="text-sm"> </p></form>`);function K(e,n){M(n,!0);let r=h(``),i=h(_([])),o=h(``);async function s(e){await new Promise(e=>setTimeout(e,300));let t=e.trim().toLowerCase();return t?W.filter(e=>e.toLowerCase().includes(t)):[]}T(()=>{let e=f(r),t=!0;return s(e).then(e=>{t&&O(i,e,!0)}),()=>t=!1});var l=G(),u=p(l);B(u,{get options(){return f(i)},type:`search`,"aria-label":`Search countries`,placeholder:`Search countries`,get value(){return f(r)},set value(e){O(r,e,!0)}});var d=m(u,2),g=E(d);j(l),y(()=>c(g,`Searched for: ${(f(o)||`nothing yet`)??``}`)),a(`submit`,l,e=>{e.preventDefault(),O(o,f(r),!0)}),t(e,l),k()}var q=`<script lang="ts">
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