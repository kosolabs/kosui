import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,F as i,G as a,H as o,K as s,M as c,R as l,T as u,U as d,W as f,_t as p,bt as m,dt as h,et as g,ft as _,ht as v,it as y,k as b,mt as x,n as S,nt as C,p as w,r as T,rt as E,t as D,tt as O,w as k,wt as A,xt as j,z as M}from"./DaaopOMg.js";import{t as N}from"./Dfc5kBs3.js";import{a as P,u as F,y as I}from"./Dtu5FW1l.js";var L=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`options`,`getOptionLabel`,`option`,`onSelect`]),R=n(`<div role="option" tabindex="-1" class="m3-menu-item cursor-pointer aria-selected:bg-current/10"><!></div>`),z=n(`<!> <!>`,1);function B(e,n){let s=o();j(n,!0);let f=D(n,`value`,15,``),E=D(n,`el`,15),O=D(n,`getOptionLabel`,3,String),A=S(n,L),B=v(!1),V=v(-1),H=p(()=>y(B)&&n.options.length>0),U=p(()=>y(H)&&y(V)<n.options.length?y(V):-1);function W(e){f(O()(e)),x(B,!1),x(V,-1),n.onSelect?.(e)}function G(e){let t=n.options.length;y(H)?y(U)===-1?x(V,e===1?0:t-1,!0):x(V,(y(U)+e+t)%t):(x(B,!0),x(V,e===1?0:t-1,!0))}function K(e){if(F.ARROW_DOWN.matches(e))G(1);else if(F.ARROW_UP.matches(e))G(-1);else if(F.ENTER.matches(e)&&y(U)!==-1)W(n.options[y(U)]);else if(F.ESCAPE.matches(e)&&y(H))x(B,!1),e.stopPropagation();else{e.key===`Tab`&&x(B,!1);return}e.preventDefault()}_(()=>{y(U)!==-1&&document.getElementById(`${s}-${y(U)}`)?.scrollIntoView({block:`nearest`})});var q=z(),J=g(q);{let e=p(()=>y(H)?`${s}-listbox`:void 0),t=p(()=>y(U)===-1?void 0:`${s}-${y(U)}`),n=p(()=>I(N,{oninput:()=>{x(B,!0),x(V,-1)},onkeydown:K,onblur:()=>x(B,!1)},A));N(J,T({role:`combobox`,autocomplete:`off`,"aria-autocomplete":`list`,get"aria-expanded"(){return y(H)},get"aria-controls"(){return y(e)},get"aria-activedescendant"(){return y(t)}},()=>y(n),{get value(){return f()},set value(e){f(e)},get el(){return E()},set el(e){E(e)}}))}var Y=C(J,2),X=()=>y(H),Z=e=>{e||x(B,!1)};P(Y,{get open(){return X()},set open(e){Z(e)},get anchorEl(){return E()},placement:`bottom-start`,get id(){return`${s}-listbox`},role:`listbox`,class:`m3-menu min-w-[anchor-size(width)]`,children:(e,o)=>{var f=M(),p=g(f);k(p,17,()=>n.options,u,(e,o,u)=>{var f=R(),p=t(f),m=e=>{var t=M(),r=g(t);c(r,()=>n.option,()=>y(o)),l(e,t)},_=e=>{var t=d();h(e=>i(t,e),[()=>O()(y(o))]),l(e,t)};b(p,e=>{n.option?e(m):e(_,-1)}),r(f),h(()=>{w(f,`id`,`${s}-${u}`),w(f,`aria-selected`,u===y(U))}),a(`mousedown`,f,e=>e.preventDefault()),a(`pointermove`,f,()=>x(V,u,!0)),a(`click`,f,()=>W(y(o))),l(e,f)}),l(e,f)},$$slots:{default:!0}}),l(e,q),m()}f([`mousedown`,`pointermove`,`click`]);var V=n(`<span class="flex flex-col"> <span class="text-xs text-m3-on-surface-variant"> </span></span>`),H=n(`<div class="flex w-full max-w-sm flex-col gap-2"><label class="flex flex-col gap-1 text-sm">Assignee <!></label> <p class="text-sm"> </p></div>`);function U(e,n){j(n,!0);let a=[{name:`Ada Lovelace`,email:`ada@example.com`},{name:`Alan Turing`,email:`alan@example.com`},{name:`Grace Hopper`,email:`grace@example.com`},{name:`Katherine Johnson`,email:`katherine@example.com`},{name:`Margaret Hamilton`,email:`margaret@example.com`}],o=v(``),s=v(void 0),c=p(()=>a.filter(({name:e,email:t})=>`${e} ${t}`.toLowerCase().includes(y(o).trim().toLowerCase())));var u=H(),d=t(u);B(C(t(d)),{get options(){return y(c)},getOptionLabel:e=>e.name,onSelect:e=>x(s,e,!0),get value(){return y(o)},set value(e){x(o,e,!0)},option:(e,n=A)=>{var a=V(),o=t(a),s=C(o),c=O(s,!0);r(a),h(()=>{i(o,`${n().name??``} `),i(c,n().email)}),l(e,a)},$$slots:{option:!0}}),r(d);var f=C(d,2),g=O(f);r(u),h(()=>i(g,`Assigned to ${y(s)?.email??`nobody`??``}`)),l(e,u),m()}var W=`Argentina.Australia.Austria.Belgium.Brazil.Canada.Chile.China.Colombia.Denmark.Egypt.Finland.France.Germany.Greece.India.Indonesia.Ireland.Italy.Japan.Kenya.Mexico.Netherlands.New Zealand.Nigeria.Norway.Peru.Poland.Portugal.South Africa.South Korea.Spain.Sweden.Switzerland.Thailand.Turkey.United Kingdom.United States.Vietnam`.split(`.`),G=n(`<form class="flex w-full max-w-sm flex-col gap-2"><!> <p class="text-sm"> </p></form>`);function K(e,n){j(n,!0);let a=v(``),o=v(E([])),c=v(``);async function u(e){await new Promise(e=>setTimeout(e,300));let t=e.trim().toLowerCase();return t?W.filter(e=>e.toLowerCase().includes(t)):[]}_(()=>{let e=y(a),t=!0;return u(e).then(e=>{t&&x(o,e,!0)}),()=>t=!1});var d=G(),f=t(d);B(f,{get options(){return y(o)},type:`search`,"aria-label":`Search countries`,placeholder:`Search countries`,get value(){return y(a)},set value(e){x(a,e,!0)}});var p=C(f,2),g=O(p);r(d),h(()=>i(g,`Searched for: ${(y(c)||`nothing yet`)??``}`)),s(`submit`,d,e=>{e.preventDefault(),x(c,y(a),!0)}),l(e,d),m()}var q=`<script lang="ts">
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