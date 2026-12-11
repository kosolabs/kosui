import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Ct as r,Et as i,F as a,G as o,H as s,K as c,M as l,R as u,T as d,U as f,W as p,bt as m,dt as h,et as g,ft as _,gt as v,it as y,k as b,mt as x,n as S,nt as C,p as w,pt as T,r as E,rt as D,t as O,tt as k,w as A,yt as j,z as M}from"./CC0BzYSy.js";import{t as N}from"./3ZEVdJmc.js";import{_ as P,i as F,l as I}from"./Ds1yStJ7.js";var L=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`options`,`getOptionLabel`,`option`,`onSelect`]),R=n(`<div role="option" tabindex="-1" class="m3-menu-item cursor-pointer aria-selected:bg-current/10"><!></div>`),z=n(`<!> <!>`,1);function B(e,n){let r=s();m(n,!0);let c=O(n,`value`,15,``),p=O(n,`el`,15),D=O(n,`getOptionLabel`,3,String),k=S(n,L),B=x(!1),V=x(-1),H=v(()=>y(B)&&n.options.length>0),U=v(()=>y(H)&&y(V)<n.options.length?y(V):-1);function W(e){c(D()(e)),T(B,!1),T(V,-1),n.onSelect?.(e)}function G(e){let t=n.options.length;y(H)?y(U)===-1?T(V,e===1?0:t-1,!0):T(V,(y(U)+e+t)%t):(T(B,!0),T(V,e===1?0:t-1,!0))}function K(e){if(I.ARROW_DOWN.matches(e))G(1);else if(I.ARROW_UP.matches(e))G(-1);else if(I.ENTER.matches(e)&&y(U)!==-1)W(n.options[y(U)]);else if(I.ESCAPE.matches(e)&&y(H))T(B,!1),e.stopPropagation();else{e.key===`Tab`&&T(B,!1);return}e.preventDefault()}_(()=>{y(U)!==-1&&document.getElementById(`${r}-${y(U)}`)?.scrollIntoView({block:`nearest`})});var q=z(),J=g(q);{let e=v(()=>y(H)?`${r}-listbox`:void 0),t=v(()=>y(U)===-1?void 0:`${r}-${y(U)}`),n=v(()=>P(N,{oninput:()=>{T(B,!0),T(V,-1)},onkeydown:K,onblur:()=>T(B,!1)},k));N(J,E({role:`combobox`,autocomplete:`off`,"aria-autocomplete":`list`,get"aria-expanded"(){return y(H)},get"aria-controls"(){return y(e)},get"aria-activedescendant"(){return y(t)}},()=>y(n),{get value(){return c()},set value(e){c(e)},get el(){return p()},set el(e){p(e)}}))}var Y=C(J,2),X=()=>y(H),Z=e=>{e||T(B,!1)};F(Y,{get open(){return X()},set open(e){Z(e)},get anchorEl(){return p()},placement:`bottom-start`,get id(){return`${r}-listbox`},role:`listbox`,class:`m3-menu min-w-[anchor-size(width)]`,children:(e,s)=>{var c=M(),p=g(c);A(p,17,()=>n.options,d,(e,s,c)=>{var d=R(),p=t(d),m=e=>{var t=M(),r=g(t);l(r,()=>n.option,()=>y(s)),u(e,t)},_=e=>{var t=f();h(e=>a(t,e),[()=>D()(y(s))]),u(e,t)};b(p,e=>{n.option?e(m):e(_,-1)}),i(d),h(()=>{w(d,`id`,`${r}-${c}`),w(d,`aria-selected`,c===y(U))}),o(`mousedown`,d,e=>e.preventDefault()),o(`pointermove`,d,()=>T(V,c,!0)),o(`click`,d,()=>W(y(s))),u(e,d)}),u(e,c)},$$slots:{default:!0}}),u(e,q),j()}p([`mousedown`,`pointermove`,`click`]);var V=n(`<span class="flex flex-col"> <span class="text-xs text-m3-on-surface-variant"> </span></span>`),H=n(`<div class="flex w-full max-w-sm flex-col gap-2"><label class="flex flex-col gap-1 text-sm">Assignee <!></label> <p class="text-sm"> </p></div>`);function U(e,n){m(n,!0);let o=[{name:`Ada Lovelace`,email:`ada@example.com`},{name:`Alan Turing`,email:`alan@example.com`},{name:`Grace Hopper`,email:`grace@example.com`},{name:`Katherine Johnson`,email:`katherine@example.com`},{name:`Margaret Hamilton`,email:`margaret@example.com`}],s=x(``),c=x(void 0),l=v(()=>o.filter(({name:e,email:t})=>`${e} ${t}`.toLowerCase().includes(y(s).trim().toLowerCase())));var d=H(),f=t(d);B(C(t(f)),{get options(){return y(l)},getOptionLabel:e=>e.name,onSelect:e=>T(c,e,!0),get value(){return y(s)},set value(e){T(s,e,!0)},option:(e,n=r)=>{var o=V(),s=t(o),c=C(s),l=k(c,!0);i(o),h(()=>{a(s,`${n().name??``} `),a(l,n().email)}),u(e,o)},$$slots:{option:!0}}),i(f);var p=C(f,2),g=k(p);i(d),h(()=>a(g,`Assigned to ${y(c)?.email??`nobody`??``}`)),u(e,d),j()}var W=`Argentina.Australia.Austria.Belgium.Brazil.Canada.Chile.China.Colombia.Denmark.Egypt.Finland.France.Germany.Greece.India.Indonesia.Ireland.Italy.Japan.Kenya.Mexico.Netherlands.New Zealand.Nigeria.Norway.Peru.Poland.Portugal.South Africa.South Korea.Spain.Sweden.Switzerland.Thailand.Turkey.United Kingdom.United States.Vietnam`.split(`.`),G=n(`<form class="flex w-full max-w-sm flex-col gap-2"><!> <p class="text-sm"> </p></form>`);function K(e,n){m(n,!0);let r=x(``),o=x(D([])),s=x(``);async function l(e){await new Promise(e=>setTimeout(e,300));let t=e.trim().toLowerCase();return t?W.filter(e=>e.toLowerCase().includes(t)):[]}_(()=>{let e=y(r),t=!0;return l(e).then(e=>{t&&T(o,e,!0)}),()=>t=!1});var d=G(),f=t(d);B(f,{get options(){return y(o)},type:`search`,"aria-label":`Search countries`,placeholder:`Search countries`,get value(){return y(r)},set value(e){T(r,e,!0)}});var p=C(f,2),g=k(p);i(d),h(()=>a(g,`Searched for: ${(y(s)||`nothing yet`)??``}`)),c(`submit`,d,e=>{e.preventDefault(),T(s,y(r),!0)}),u(e,d),j()}var q=`<script lang="ts">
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