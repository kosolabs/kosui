import{n as e}from"./BLXQ4ufn.js";import{$ as t,A,B,C,Ct as a,D,Et as s,H as c,I,L,N,Q as P,R,U,V,W,Z as _,bt as v,et as y,f,ft as x,gt as S,lt as i,n,nt as T,pt as E,r,t as O,tt as k,ut as j,w,yt as M}from"./5qOUCoW0.js";import{t as F}from"./CAZSoQnN.js";import{b,d,o}from"./CDzUtwvK.js";var u=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`options`,`getOptionLabel`,`option`,`onSelect`]),p=R(`<div role="option" tabindex="-1" class="m3-menu-item cursor-pointer aria-selected:bg-current/10"><!></div>`),z=R(`<!> <!>`,1);function l(e,t){let a=B();v(t,!0);let c=O(t,`value`,15,``),R=O(t,`el`,15),W=O(t,`getOptionLabel`,3,String),k=n(t,u),l=E(!1),h=E(-1),H=S(()=>T(l)&&t.options.length>0),m=S(()=>T(H)&&T(h)<t.options.length?T(h):-1);function g(e){c(W()(e)),x(l,!1),x(h,-1),t.onSelect?.(e)}function G(e){let A=t.options.length;T(H)?T(m)===-1?x(h,e===1?0:A-1,!0):x(h,(T(m)+e+A)%A):(x(l,!0),x(h,e===1?0:A-1,!0))}function K(e){if(d.ARROW_DOWN.matches(e))G(1);else if(d.ARROW_UP.matches(e))G(-1);else if(d.ENTER.matches(e)&&T(m)!==-1)g(t.options[T(m)]);else if(d.ESCAPE.matches(e)&&T(H))x(l,!1),e.stopPropagation();else{e.key===`Tab`&&x(l,!1);return}e.preventDefault()}j(()=>{T(m)!==-1&&document.getElementById(`${a}-${T(m)}`)?.scrollIntoView({block:`nearest`})});var q=z(),J=P(q);{let e=S(()=>T(H)?`${a}-listbox`:void 0),t=S(()=>T(m)===-1?void 0:`${a}-${T(m)}`),A=S(()=>b(F,{oninput:()=>{x(l,!0),x(h,-1)},onkeydown:K,onblur:()=>x(l,!1)},k));F(J,r({role:`combobox`,autocomplete:`off`,"aria-autocomplete":`list`,get"aria-expanded"(){return T(H)},get"aria-controls"(){return T(e)},get"aria-activedescendant"(){return T(t)}},()=>T(A),{get value(){return c()},set value(e){c(e)},get el(){return R()},set el(e){R(e)}}))}var Y=y(J,2),X=e=>{e||x(l,!1)};o(Y,{get open(){return T(H)},set open(e){X(e)},get anchorEl(){return R()},placement:`bottom-start`,get id(){return`${a}-listbox`},role:`listbox`,class:`m3-menu min-w-[var(--anchor-width,anchor-size(width))]`,children:(e,B)=>{var c=L(),R=P(c);C(R,17,()=>t.options,w,(e,B,C)=>{var c=p(),R=_(c),v=e=>{var C=L(),a=P(C);A(a,()=>t.option,()=>T(B)),I(e,C)},y=e=>{var t=V();i(e=>N(t,e),[()=>W()(T(B))]),I(e,t)};D(R,e=>{t.option?e(v):e(y,-1)}),s(c),i(()=>{f(c,`id`,`${a}-${C}`),f(c,`aria-selected`,C===T(m))}),U(`mousedown`,c,e=>e.preventDefault()),U(`pointermove`,c,()=>x(h,C,!0)),U(`click`,c,()=>g(T(B))),I(e,c)}),I(e,c)},$$slots:{default:!0}}),I(e,q),M()}c([`mousedown`,`pointermove`,`click`]);var h=R(`<span class="flex flex-col"> <span class="text-xs text-m3-on-surface-variant"> </span></span>`),H=R(`<div class="flex w-full max-w-sm flex-col gap-2"><label class="flex flex-col gap-1 text-sm">Assignee <!></label> <p class="text-sm"> </p></div>`),m=`Argentina.Australia.Austria.Belgium.Brazil.Canada.Chile.China.Colombia.Denmark.Egypt.Finland.France.Germany.Greece.India.Indonesia.Ireland.Italy.Japan.Kenya.Mexico.Netherlands.New Zealand.Nigeria.Norway.Peru.Poland.Portugal.South Africa.South Korea.Spain.Sweden.Switzerland.Thailand.Turkey.United Kingdom.United States.Vietnam`.split(`.`),g=R(`<form class="flex w-full max-w-sm flex-col gap-2"><!> <p class="text-sm"> </p></form>`),G=e({docs:()=>K}),K={intro:"Autocomplete suggests values as someone types into a text field. Pass the suggestions that match what's typed as `options`; the list opens while typing and closes when there are none.",examples:[{title:`Objects and custom options`,description:"Options can be any type. `getOptionLabel` turns one into the text that fills the field, and the `option` snippet renders it in the list. `onSelect` receives the chosen option.",source:`<script lang="ts">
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
`,component:function(e,A){v(A,!0);let B=[{name:`Ada Lovelace`,email:`ada@example.com`},{name:`Alan Turing`,email:`alan@example.com`},{name:`Grace Hopper`,email:`grace@example.com`},{name:`Katherine Johnson`,email:`katherine@example.com`},{name:`Margaret Hamilton`,email:`margaret@example.com`}],C=E(``),D=E(void 0),c=S(()=>B.filter(({name:e,email:t})=>`${e} ${t}`.toLowerCase().includes(T(C).trim().toLowerCase())));var L=H(),P=_(L);l(y(_(P)),{get options(){return T(c)},getOptionLabel:e=>e.name,onSelect:e=>x(D,e,!0),get value(){return T(C)},set value(e){x(C,e,!0)},option:(e,A=a)=>{var B=h(),C=_(B),D=y(C),c=t(D,!0);s(B),i(()=>{N(C,`${A().name??``} `),N(c,A().email)}),I(e,B)},$$slots:{option:!0}}),s(P);var R=y(P,2),U=t(R);s(L),i(()=>N(U,`Assigned to ${T(D)?.email??`nobody`}`)),I(e,L),M()}},{title:`Search as you type`,description:`Options can come from a server. The list opens when results arrive, and Enter submits the form unless a suggestion is highlighted.`,source:`<script lang="ts">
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
`,component:function(e,A){v(A,!0);let B=E(``),C=E(k([])),a=E(``);async function D(e){await new Promise(e=>setTimeout(e,300));let t=e.trim().toLowerCase();return t?m.filter(e=>e.toLowerCase().includes(t)):[]}j(()=>{let e=T(B),t=!0;return D(e).then(e=>{t&&x(C,e,!0)}),()=>t=!1});var c=g(),L=_(c);l(L,{get options(){return T(C)},type:`search`,"aria-label":`Search countries`,placeholder:`Search countries`,get value(){return T(B)},set value(e){x(B,e,!0)}});var P=y(L,2),R=t(P);s(c),i(()=>N(R,`Searched for: ${(T(a)||`nothing yet`)??``}`)),W(`submit`,c,e=>{e.preventDefault(),x(a,T(B),!0)}),I(e,c),M()}}],accessibility:["The field is a `combobox` with `aria-expanded` and `aria-controls` pointing at a `listbox` of options, as in the ARIA combobox pattern. Label it with a `<label>` or `aria-label`.","Focus stays in the field. Down and Up Arrow highlight options, and `aria-activedescendant` tells screen readers which one is highlighted.",`Enter or a click chooses the highlighted option, fills the field with its label and closes the list. With nothing highlighted, Enter submits the form.`,`Escape closes the list without changing the field, and Tab or leaving the field closes it too.`],api:[{rows:[{name:`options`,type:`T[]`,description:`The suggestions to show, already filtered by what's typed. The list closes when it's empty.`},{name:`value`,type:`string`,default:`""`,description:`Bindable. The field's text, set to an option's label when it's chosen.`},{name:`getOptionLabel`,type:`(option: T) => string`,default:`String`,description:`The text for an option.`},{name:`option`,type:`Snippet<[T]>`,description:`Renders an option in the list. Defaults to its label.`},{name:`onSelect`,type:`(option: T) => void`,description:`Called when an option is chosen.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."}],note:"Autocomplete takes every Input prop, like `variant`, `size`, `shape` and `placeholder`, and passes other attributes and event handlers to the `<input>`."}]};export{l as i,G as n,m as r,K as t};