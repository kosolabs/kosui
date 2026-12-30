import{n as e}from"./BLXQ4ufn.js";import{$ as t,C,D,Dt as i,G,H,L,P,Q as l,R,U,V,W,_t as m,bt as h,dt as g,et as _,f,j,mt as c,n,nt as S,pt as x,r,rt as T,t as E,tt as k,ut as O,w,wt as A,xt as y,z}from"./BfAz6tnD.js";import{t as N}from"./UkrMudID.js";import{b,d,o}from"./gkDgEVcP.js";var s=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`options`,`getOptionLabel`,`option`,`onSelect`]),u=z(`<div role="option" tabindex="-1" class="m3-menu-item cursor-pointer aria-selected:bg-current/10"><!></div>`),M=z(`<!> <!>`,1);function B(e,G){let U=V();y(G,!0);let _=E(G,`value`,15,``),S=E(G,`el`,15),A=E(G,`getOptionLabel`,3,String),z=n(G,s),B=c(!1),v=c(-1),I=m(()=>T(B)&&G.options.length>0),F=m(()=>T(I)&&T(v)<G.options.length?T(v):-1);function p(e){_(A()(e)),x(B,!1),x(v,-1),G.onSelect?.(e)}function a(e){let t=G.options.length;T(I)?T(F)===-1?x(v,e===1?0:t-1,!0):x(v,(T(F)+e+t)%t):(x(B,!0),x(v,e===1?0:t-1,!0))}function K(e){if(d.ARROW_DOWN.matches(e))a(1);else if(d.ARROW_UP.matches(e))a(-1);else if(d.ENTER.matches(e)&&T(F)!==-1)p(G.options[T(F)]);else if(d.ESCAPE.matches(e)&&T(I))x(B,!1),e.stopPropagation();else{e.key===`Tab`&&x(B,!1);return}e.preventDefault()}g(()=>{T(F)!==-1&&document.getElementById(`${U}-${T(F)}`)?.scrollIntoView({block:`nearest`})});var q=M(),J=t(q);{let e=m(()=>T(I)?`${U}-listbox`:void 0),t=m(()=>T(F)===-1?void 0:`${U}-${T(F)}`),C=m(()=>b(N,{oninput:()=>{x(B,!0),x(v,-1)},onkeydown:K,onblur:()=>x(B,!1)},z));N(J,r({role:`combobox`,autocomplete:`off`,"aria-autocomplete":`list`,get"aria-expanded"(){return T(I)},get"aria-controls"(){return T(e)},get"aria-activedescendant"(){return T(t)}},()=>T(C),{get value(){return _()},set value(e){_(e)},get el(){return S()},set el(e){S(e)}}))}var Y=k(J,2),X=e=>{e||x(B,!1)};o(Y,{get open(){return T(I)},set open(e){X(e)},get anchorEl(){return S()},placement:`bottom-start`,get id(){return`${U}-listbox`},role:`listbox`,class:`m3-menu min-w-[var(--anchor-width,anchor-size(width))]`,children:(e,V)=>{var m=R(),h=t(m);C(h,17,()=>G.options,w,(e,C,V)=>{var m=u(),h=l(m),g=e=>{var D=R(),i=t(D);j(i,()=>G.option,()=>T(C)),L(e,D)},_=e=>{var t=H();O(e=>P(t,e),[()=>A()(T(C))]),L(e,t)};D(h,e=>{G.option?e(g):e(_,-1)}),i(m),O(()=>{f(m,`id`,`${U}-${V}`),f(m,`aria-selected`,V===T(F))}),W(`mousedown`,m,e=>e.preventDefault()),W(`pointermove`,m,()=>x(v,V,!0)),W(`click`,m,()=>p(T(C))),L(e,m)}),L(e,m)},$$slots:{default:!0}}),L(e,q),h()}U([`mousedown`,`pointermove`,`click`]);var v=z(`<span class="flex flex-col"> <span class="text-xs text-m3-on-surface-variant"> </span></span>`),I=z(`<div class="flex w-full max-w-sm flex-col gap-2"><label class="flex flex-col gap-1 text-sm">Assignee <!></label> <p class="text-sm"> </p></div>`),F=`Argentina.Australia.Austria.Belgium.Brazil.Canada.Chile.China.Colombia.Denmark.Egypt.Finland.France.Germany.Greece.India.Indonesia.Ireland.Italy.Japan.Kenya.Mexico.Netherlands.New Zealand.Nigeria.Norway.Peru.Poland.Portugal.South Africa.South Korea.Spain.Sweden.Switzerland.Thailand.Turkey.United Kingdom.United States.Vietnam`.split(`.`),p=z(`<form class="flex w-full max-w-sm flex-col gap-2"><!> <p class="text-sm"> </p></form>`),a=e({docs:()=>K}),K={intro:"Autocomplete suggests values as someone types into a text field. Pass the suggestions that match what's typed as `options`; the list opens while typing and closes when there are none.",examples:[{title:`Objects and custom options`,description:"Options can be any type. `getOptionLabel` turns one into the text that fills the field, and the `option` snippet renders it in the list. `onSelect` receives the chosen option.",source:`<script lang="ts">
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
`,component:function(e,t){y(t,!0);let C=[{name:`Ada Lovelace`,email:`ada@example.com`},{name:`Alan Turing`,email:`alan@example.com`},{name:`Grace Hopper`,email:`grace@example.com`},{name:`Katherine Johnson`,email:`katherine@example.com`},{name:`Margaret Hamilton`,email:`margaret@example.com`}],D=c(``),G=c(void 0),H=m(()=>C.filter(({name:e,email:t})=>`${e} ${t}`.toLowerCase().includes(T(D).trim().toLowerCase())));var R=I(),U=l(R);B(k(l(U)),{get options(){return T(H)},getOptionLabel:e=>e.name,onSelect:e=>x(G,e,!0),get value(){return T(D)},set value(e){x(D,e,!0)},option:(e,t=A)=>{var C=v(),D=l(C),G=k(D),H=_(G,!0);i(C),O(()=>{P(D,`${t().name??``} `),P(H,t().email)}),L(e,C)},$$slots:{option:!0}}),i(U);var V=k(U,2),W=_(V);i(R),O(()=>P(W,`Assigned to ${T(G)?.email??`nobody`}`)),L(e,R),h()}},{title:`Search as you type`,description:`Options can come from a server. The list opens when results arrive, and Enter submits the form unless a suggestion is highlighted.`,source:`<script lang="ts">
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
`,component:function(e,t){y(t,!0);let C=c(``),D=c(S([])),H=c(``);async function R(e){await new Promise(e=>setTimeout(e,300));let t=e.trim().toLowerCase();return t?F.filter(e=>e.toLowerCase().includes(t)):[]}g(()=>{let e=T(C),t=!0;return R(e).then(e=>{t&&x(D,e,!0)}),()=>t=!1});var U=p(),V=l(U);B(V,{get options(){return T(D)},type:`search`,"aria-label":`Search countries`,placeholder:`Search countries`,get value(){return T(C)},set value(e){x(C,e,!0)}});var W=k(V,2),m=_(W);i(U),O(()=>P(m,`Searched for: ${(T(H)||`nothing yet`)??``}`)),G(`submit`,U,e=>{e.preventDefault(),x(H,T(C),!0)}),L(e,U),h()}}],accessibility:["The field is a `combobox` with `aria-expanded` and `aria-controls` pointing at a `listbox` of options, as in the ARIA combobox pattern. Label it with a `<label>` or `aria-label`.","Focus stays in the field. Down and Up Arrow highlight options, and `aria-activedescendant` tells screen readers which one is highlighted.",`Enter or a click chooses the highlighted option, fills the field with its label and closes the list. With nothing highlighted, Enter submits the form.`,`Escape closes the list without changing the field, and Tab or leaving the field closes it too.`],api:[{rows:[{name:`options`,type:`T[]`,description:`The suggestions to show, already filtered by what's typed. The list closes when it's empty.`},{name:`value`,type:`string`,default:`""`,description:`Bindable. The field's text, set to an option's label when it's chosen.`},{name:`getOptionLabel`,type:`(option: T) => string`,default:`String`,description:`The text for an option.`},{name:`option`,type:`Snippet<[T]>`,description:`Renders an option in the list. Defaults to its label.`},{name:`onSelect`,type:`(option: T) => void`,description:`Called when an option is chosen.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."}],note:"Autocomplete takes every Input prop, like `variant`, `size`, `shape` and `placeholder`, and passes other attributes and event handlers to the `<input>`."}]};export{B as i,a as n,F as r,K as t};