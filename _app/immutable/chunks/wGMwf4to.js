import{n as e}from"./BLXQ4ufn.js";import{$ as t,C as n,Ct as r,Et as i,G as a,H as o,L as s,O as c,P as l,Q as u,R as d,U as f,V as p,W as m,bt as h,dt as g,et as _,f as v,gt as y,j as b,mt as x,n as S,nt as C,pt as w,r as T,rt as E,t as D,tt as O,ut as k,w as A,yt as j,z as M}from"./ItJrAwJh.js";import{t as N}from"./BuCmo8Tb.js";import{b as P,d as F,o as I}from"./axD4XGDC.js";var L=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`options`,`getOptionLabel`,`option`,`onSelect`]),R=M(`<div role="option" tabindex="-1" class="m3-menu-item cursor-pointer aria-selected:bg-current/10"><!></div>`),z=M(`<!> <!>`,1);function B(e,r){let a=p();h(r,!0);let f=D(r,`value`,15,``),_=D(r,`el`,15),C=D(r,`getOptionLabel`,3,String),M=S(r,L),B=x(!1),V=x(-1),H=y(()=>E(B)&&r.options.length>0),U=y(()=>E(H)&&E(V)<r.options.length?E(V):-1);function W(e){f(C()(e)),w(B,!1),w(V,-1),r.onSelect?.(e)}function G(e){let t=r.options.length;E(H)?E(U)===-1?w(V,e===1?0:t-1,!0):w(V,(E(U)+e+t)%t):(w(B,!0),w(V,e===1?0:t-1,!0))}function K(e){if(F.ARROW_DOWN.matches(e))G(1);else if(F.ARROW_UP.matches(e))G(-1);else if(F.ENTER.matches(e)&&E(U)!==-1)W(r.options[E(U)]);else if(F.ESCAPE.matches(e)&&E(H))w(B,!1),e.stopPropagation();else{e.key===`Tab`&&w(B,!1);return}e.preventDefault()}g(()=>{E(U)!==-1&&document.getElementById(`${a}-${E(U)}`)?.scrollIntoView({block:`nearest`})});var q=z(),J=t(q);{let e=y(()=>E(H)?`${a}-listbox`:void 0),t=y(()=>E(U)===-1?void 0:`${a}-${E(U)}`),n=y(()=>P(N,{oninput:()=>{w(B,!0),w(V,-1)},onkeydown:K,onblur:()=>w(B,!1)},M));N(J,T({role:`combobox`,autocomplete:`off`,"aria-autocomplete":`list`,get"aria-expanded"(){return E(H)},get"aria-controls"(){return E(e)},get"aria-activedescendant"(){return E(t)}},()=>E(n),{get value(){return f()},set value(e){f(e)},get el(){return _()},set el(e){_(e)}}))}var Y=O(J,2),X=()=>E(H),Z=e=>{e||w(B,!1)};I(Y,{get open(){return X()},set open(e){Z(e)},get anchorEl(){return _()},placement:`bottom-start`,get id(){return`${a}-listbox`},role:`listbox`,class:`m3-menu min-w-[var(--anchor-width,anchor-size(width))]`,children:(e,f)=>{var p=d(),h=t(p);n(h,17,()=>r.options,A,(e,n,f)=>{var p=R(),h=u(p),g=e=>{var i=d(),a=t(i);b(a,()=>r.option,()=>E(n)),s(e,i)},_=e=>{var t=o();k(e=>l(t,e),[()=>C()(E(n))]),s(e,t)};c(h,e=>{r.option?e(g):e(_,-1)}),i(p),k(()=>{v(p,`id`,`${a}-${f}`),v(p,`aria-selected`,f===E(U))}),m(`mousedown`,p,e=>e.preventDefault()),m(`pointermove`,p,()=>w(V,f,!0)),m(`click`,p,()=>W(E(n))),s(e,p)}),s(e,p)},$$slots:{default:!0}}),s(e,q),j()}f([`mousedown`,`pointermove`,`click`]);var V=M(`<span class="flex flex-col"> <span class="text-xs text-m3-on-surface-variant"> </span></span>`),H=M(`<div class="flex w-full max-w-sm flex-col gap-2"><label class="flex flex-col gap-1 text-sm">Assignee <!></label> <p class="text-sm"> </p></div>`),U=`Argentina.Australia.Austria.Belgium.Brazil.Canada.Chile.China.Colombia.Denmark.Egypt.Finland.France.Germany.Greece.India.Indonesia.Ireland.Italy.Japan.Kenya.Mexico.Netherlands.New Zealand.Nigeria.Norway.Peru.Poland.Portugal.South Africa.South Korea.Spain.Sweden.Switzerland.Thailand.Turkey.United Kingdom.United States.Vietnam`.split(`.`),W=M(`<form class="flex w-full max-w-sm flex-col gap-2"><!> <p class="text-sm"> </p></form>`),G=e({docs:()=>K}),K={intro:"Autocomplete suggests values as someone types into a text field. Pass the suggestions that match what's typed as `options`; the list opens while typing and closes when there are none.",examples:[{title:`Objects and custom options`,description:"Options can be any type. `getOptionLabel` turns one into the text that fills the field, and the `option` snippet renders it in the list. `onSelect` receives the chosen option.",source:`<script lang="ts">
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
`,component:function(e,t){h(t,!0);let n=[{name:`Ada Lovelace`,email:`ada@example.com`},{name:`Alan Turing`,email:`alan@example.com`},{name:`Grace Hopper`,email:`grace@example.com`},{name:`Katherine Johnson`,email:`katherine@example.com`},{name:`Margaret Hamilton`,email:`margaret@example.com`}],a=x(``),o=x(void 0),c=y(()=>n.filter(({name:e,email:t})=>`${e} ${t}`.toLowerCase().includes(E(a).trim().toLowerCase())));var d=H(),f=u(d);B(O(u(f)),{get options(){return E(c)},getOptionLabel:e=>e.name,onSelect:e=>w(o,e,!0),get value(){return E(a)},set value(e){w(a,e,!0)},option:(e,t=r)=>{var n=V(),a=u(n),o=O(a),c=_(o,!0);i(n),k(()=>{l(a,`${t().name??``} `),l(c,t().email)}),s(e,n)},$$slots:{option:!0}}),i(f);var p=O(f,2),m=_(p);i(d),k(()=>l(m,`Assigned to ${E(o)?.email??`nobody`??``}`)),s(e,d),j()}},{title:`Search as you type`,description:`Options can come from a server. The list opens when results arrive, and Enter submits the form unless a suggestion is highlighted.`,source:`<script lang="ts">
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
`,component:function(e,t){h(t,!0);let n=x(``),r=x(C([])),o=x(``);async function c(e){await new Promise(e=>setTimeout(e,300));let t=e.trim().toLowerCase();return t?U.filter(e=>e.toLowerCase().includes(t)):[]}g(()=>{let e=E(n),t=!0;return c(e).then(e=>{t&&w(r,e,!0)}),()=>t=!1});var d=W(),f=u(d);B(f,{get options(){return E(r)},type:`search`,"aria-label":`Search countries`,placeholder:`Search countries`,get value(){return E(n)},set value(e){w(n,e,!0)}});var p=O(f,2),m=_(p);i(d),k(()=>l(m,`Searched for: ${(E(o)||`nothing yet`)??``}`)),a(`submit`,d,e=>{e.preventDefault(),w(o,E(n),!0)}),s(e,d),j()}}],accessibility:["The field is a `combobox` with `aria-expanded` and `aria-controls` pointing at a `listbox` of options, as in the ARIA combobox pattern. Label it with a `<label>` or `aria-label`.","Focus stays in the field. Down and Up Arrow highlight options, and `aria-activedescendant` tells screen readers which one is highlighted.",`Enter or a click chooses the highlighted option, fills the field with its label and closes the list. With nothing highlighted, Enter submits the form.`,`Escape closes the list without changing the field, and Tab or leaving the field closes it too.`],api:[{rows:[{name:`options`,type:`T[]`,description:`The suggestions to show, already filtered by what's typed. The list closes when it's empty.`},{name:`value`,type:`string`,default:`""`,description:`Bindable. The field's text, set to an option's label when it's chosen.`},{name:`getOptionLabel`,type:`(option: T) => string`,default:`String`,description:`The text for an option.`},{name:`option`,type:`Snippet<[T]>`,description:`Renders an option in the list. Defaults to its label.`},{name:`onSelect`,type:`(option: T) => void`,description:`Called when an option is chosen.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."}],note:"Autocomplete takes every Input prop, like `variant`, `size`, `shape` and `placeholder`, and passes other attributes and event handlers to the `<input>`."}]};export{B as i,G as n,U as r,K as t};