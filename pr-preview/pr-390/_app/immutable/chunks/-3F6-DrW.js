import{n as e}from"./BLXQ4ufn.js";import{$ as t,Dt as s,G,H,L,O,P,Q as c,R,T as u,U,V,W,_t as m,bt as h,dt as g,et as _,j,mt as y,n,nt as x,p,pt as C,r,rt as T,t as E,tt as D,ut as I,w,wt as A,xt as v,z}from"./Cbzvd-rd.js";import{t as N}from"./mus9VTd0.js";import{b,d,o}from"./BggvQJ47.js";var a=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`options`,`getOptionLabel`,`option`,`onSelect`]),l=z(`<div role="option" tabindex="-1" class="m3-menu-item cursor-pointer aria-selected:bg-current/10"><!></div>`),M=z(`<!> <!>`,1);function B(e,G){let U=V();v(G,!0);let _=E(G,`value`,15,``),x=E(G,`el`,15),A=E(G,`getOptionLabel`,3,String),z=n(G,a),B=y(!1),f=y(-1),i=m(()=>T(B)&&G.options.length>0),F=m(()=>T(i)&&T(f)<G.options.length?T(f):-1);function S(e){_(A()(e)),C(B,!1),C(f,-1),G.onSelect?.(e)}function k(e){let t=G.options.length;T(i)?T(F)===-1?C(f,e===1?0:t-1,!0):C(f,(T(F)+e+t)%t):(C(B,!0),C(f,e===1?0:t-1,!0))}function K(e){if(d.ARROW_DOWN.matches(e))k(1);else if(d.ARROW_UP.matches(e))k(-1);else if(d.ENTER.matches(e)&&T(F)!==-1)S(G.options[T(F)]);else if(d.ESCAPE.matches(e)&&T(i))C(B,!1),e.stopPropagation();else{e.key===`Tab`&&C(B,!1);return}e.preventDefault()}g(()=>{T(F)!==-1&&document.getElementById(`${U}-${T(F)}`)?.scrollIntoView({block:`nearest`})});var q=M(),J=t(q);{let e=m(()=>T(i)?`${U}-listbox`:void 0),t=m(()=>T(F)===-1?void 0:`${U}-${T(F)}`),s=m(()=>b(N,{oninput:()=>{C(B,!0),C(f,-1)},onkeydown:K,onblur:()=>C(B,!1)},z));N(J,r({role:`combobox`,autocomplete:`off`,"aria-autocomplete":`list`,get"aria-expanded"(){return T(i)},get"aria-controls"(){return T(e)},get"aria-activedescendant"(){return T(t)}},()=>T(s),{get value(){return _()},set value(e){_(e)},get el(){return x()},set el(e){x(e)}}))}var Y=D(J,2),X=e=>{e||C(B,!1)};o(Y,{get open(){return T(i)},set open(e){X(e)},get anchorEl(){return x()},placement:`bottom-start`,get id(){return`${U}-listbox`},role:`listbox`,class:`m3-menu min-w-[var(--anchor-width,anchor-size(width))]`,children:(e,V)=>{var m=R(),h=t(m);w(h,17,()=>G.options,u,(e,u,V)=>{var m=l(),h=c(m),g=e=>{var s=R(),H=t(s);j(H,()=>G.option,()=>T(u)),L(e,s)},_=e=>{var t=H();I(e=>P(t,e),[()=>A()(T(u))]),L(e,t)};O(h,e=>{G.option?e(g):e(_,-1)}),s(m),I(()=>{p(m,`id`,`${U}-${V}`),p(m,`aria-selected`,V===T(F))}),W(`mousedown`,m,e=>e.preventDefault()),W(`pointermove`,m,()=>C(f,V,!0)),W(`click`,m,()=>S(T(u))),L(e,m)}),L(e,m)},$$slots:{default:!0}}),L(e,q),h()}U([`mousedown`,`pointermove`,`click`]);var f=z(`<span class="flex flex-col"> <span class="text-xs text-m3-on-surface-variant"> </span></span>`),i=z(`<div class="flex w-full max-w-sm flex-col gap-2"><label class="flex flex-col gap-1 text-sm">Assignee <!></label> <p class="text-sm"> </p></div>`),F=`Argentina.Australia.Austria.Belgium.Brazil.Canada.Chile.China.Colombia.Denmark.Egypt.Finland.France.Germany.Greece.India.Indonesia.Ireland.Italy.Japan.Kenya.Mexico.Netherlands.New Zealand.Nigeria.Norway.Peru.Poland.Portugal.South Africa.South Korea.Spain.Sweden.Switzerland.Thailand.Turkey.United Kingdom.United States.Vietnam`.split(`.`),S=z(`<form class="flex w-full max-w-sm flex-col gap-2"><!> <p class="text-sm"> </p></form>`),k=e({docs:()=>K}),K={intro:"Autocomplete suggests values as someone types into a text field. Pass the suggestions that match what's typed as `options`; the list opens while typing and closes when there are none.",examples:[{title:`Objects and custom options`,description:"Options can be any type. `getOptionLabel` turns one into the text that fills the field, and the `option` snippet renders it in the list. `onSelect` receives the chosen option.",source:`<script lang="ts">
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
`,component:function(e,t){v(t,!0);let G=[{name:`Ada Lovelace`,email:`ada@example.com`},{name:`Alan Turing`,email:`alan@example.com`},{name:`Grace Hopper`,email:`grace@example.com`},{name:`Katherine Johnson`,email:`katherine@example.com`},{name:`Margaret Hamilton`,email:`margaret@example.com`}],H=y(``),O=y(void 0),R=m(()=>G.filter(({name:e,email:t})=>`${e} ${t}`.toLowerCase().includes(T(H).trim().toLowerCase())));var u=i(),U=c(u);B(D(c(U)),{get options(){return T(R)},getOptionLabel:e=>e.name,onSelect:e=>C(O,e,!0),get value(){return T(H)},set value(e){C(H,e,!0)},option:(e,t=A)=>{var G=f(),H=c(G),O=D(H),R=_(O,!0);s(G),I(()=>{P(H,`${t().name??``} `),P(R,t().email)}),L(e,G)},$$slots:{option:!0}}),s(U);var V=D(U,2),W=_(V);s(u),I(()=>P(W,`Assigned to ${T(O)?.email??`nobody`}`)),L(e,u),h()}},{title:`Search as you type`,description:`Options can come from a server. The list opens when results arrive, and Enter submits the form unless a suggestion is highlighted.`,source:`<script lang="ts">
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
`,component:function(e,t){v(t,!0);let H=y(``),O=y(x([])),R=y(``);async function u(e){await new Promise(e=>setTimeout(e,300));let t=e.trim().toLowerCase();return t?F.filter(e=>e.toLowerCase().includes(t)):[]}g(()=>{let e=T(H),t=!0;return u(e).then(e=>{t&&C(O,e,!0)}),()=>t=!1});var U=S(),V=c(U);B(V,{get options(){return T(O)},type:`search`,"aria-label":`Search countries`,placeholder:`Search countries`,get value(){return T(H)},set value(e){C(H,e,!0)}});var W=D(V,2),m=_(W);s(U),I(()=>P(m,`Searched for: ${(T(R)||`nothing yet`)??``}`)),G(`submit`,U,e=>{e.preventDefault(),C(R,T(H),!0)}),L(e,U),h()}}],accessibility:["The field is a `combobox` with `aria-expanded` and `aria-controls` pointing at a `listbox` of options, as in the ARIA combobox pattern. Label it with a `<label>` or `aria-label`.","Focus stays in the field. Down and Up Arrow highlight options, and `aria-activedescendant` tells screen readers which one is highlighted.",`Enter or a click chooses the highlighted option, fills the field with its label and closes the list. With nothing highlighted, Enter submits the form.`,`Escape closes the list without changing the field, and Tab or leaving the field closes it too.`],api:[{rows:[{name:`options`,type:`T[]`,description:`The suggestions to show, already filtered by what's typed. The list closes when it's empty.`},{name:`value`,type:`string`,default:`""`,description:`Bindable. The field's text, set to an option's label when it's chosen.`},{name:`getOptionLabel`,type:`(option: T) => string`,default:`String`,description:`The text for an option.`},{name:`option`,type:`Snippet<[T]>`,description:`Renders an option in the list. Defaults to its label.`},{name:`onSelect`,type:`(option: T) => void`,description:`Called when an option is chosen.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."}],note:"Autocomplete takes every Input prop, like `variant`, `size`, `shape` and `placeholder`, and passes other attributes and event handlers to the `<input>`."}]};export{B as i,k as n,F as r,K as t};