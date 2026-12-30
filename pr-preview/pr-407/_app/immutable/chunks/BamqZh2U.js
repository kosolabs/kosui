import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,C,Ct as i,D,Et as I,G,H,K,P,R,St as _,U,W,dt as h,et as g,f,ft as v,ht as y,it as u,j,kt as S,mt as E,n as x,nt as T,r,rt as a,t as O,tt as k,vt as A,w,z}from"./DJf6i8BK.js";import{t as N}from"./DZ_LKcNo.js";import{b,d,o}from"./_iRIJbyT.js";var L=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`options`,`getOptionLabel`,`option`,`onSelect`]),F=n(`<div role="option" tabindex="-1" class="m3-menu-item cursor-pointer aria-selected:bg-current/10"><!></div>`),M=n(`<!> <!>`,1);function B(e,n){let I=H();i(n,!0);let K=O(n,`value`,15,``),W=O(n,`el`,15),a=O(n,`getOptionLabel`,3,String),k=x(n,L),B=y(!1),V=y(-1),c=A(()=>u(B)&&n.options.length>0),p=A(()=>u(c)&&u(V)<n.options.length?u(V):-1);function m(e){K(a()(e)),E(B,!1),E(V,-1),n.onSelect?.(e)}function s(e){let t=n.options.length;u(c)?u(p)===-1?E(V,e===1?0:t-1,!0):E(V,(u(p)+e+t)%t):(E(B,!0),E(V,e===1?0:t-1,!0))}function l(e){if(d.ARROW_DOWN.matches(e))s(1);else if(d.ARROW_UP.matches(e))s(-1);else if(d.ENTER.matches(e)&&u(p)!==-1)m(n.options[u(p)]);else if(d.ESCAPE.matches(e)&&u(c))E(B,!1),e.stopPropagation();else{e.key===`Tab`&&E(B,!1);return}e.preventDefault()}v(()=>{u(p)!==-1&&document.getElementById(`${I}-${u(p)}`)?.scrollIntoView({block:`nearest`})});var q=M(),J=g(q);{let e=A(()=>u(c)?`${I}-listbox`:void 0),t=A(()=>u(p)===-1?void 0:`${I}-${u(p)}`),n=A(()=>b(N,{oninput:()=>{E(B,!0),E(V,-1)},onkeydown:l,onblur:()=>E(B,!1)},k));N(J,r({role:`combobox`,autocomplete:`off`,"aria-autocomplete":`list`,get"aria-expanded"(){return u(c)},get"aria-controls"(){return u(e)},get"aria-activedescendant"(){return u(t)}},()=>u(n),{get value(){return K()},set value(e){K(e)},get el(){return W()},set el(e){W(e)}}))}var Y=T(J,2),X=e=>{e||E(B,!1)};o(Y,{get open(){return u(c)},set open(e){X(e)},get anchorEl(){return W()},placement:`bottom-start`,get id(){return`${I}-listbox`},role:`listbox`,class:`m3-menu min-w-[var(--anchor-width,anchor-size(width))]`,children:(e,i)=>{var H=z(),K=g(H);C(K,17,()=>n.options,w,(e,C,i)=>{var H=F(),K=t(H),_=e=>{var t=z(),i=g(t);j(i,()=>n.option,()=>u(C)),R(e,t)},W=e=>{var t=U();h(e=>P(t,e),[()=>a()(u(C))]),R(e,t)};D(K,e=>{n.option?e(_):e(W,-1)}),S(H),h(()=>{f(H,`id`,`${I}-${i}`),f(H,`aria-selected`,i===u(p))}),G(`mousedown`,H,e=>e.preventDefault()),G(`pointermove`,H,()=>E(V,i,!0)),G(`click`,H,()=>m(u(C))),R(e,H)}),R(e,H)},$$slots:{default:!0}}),R(e,q),_()}W([`mousedown`,`pointermove`,`click`]);var V=n(`<span class="flex flex-col"> <span class="text-xs text-m3-on-surface-variant"> </span></span>`),c=n(`<div class="flex w-full max-w-sm flex-col gap-2"><label class="flex flex-col gap-1 text-sm">Assignee <!></label> <p class="text-sm"> </p></div>`),p=`Argentina.Australia.Austria.Belgium.Brazil.Canada.Chile.China.Colombia.Denmark.Egypt.Finland.France.Germany.Greece.India.Indonesia.Ireland.Italy.Japan.Kenya.Mexico.Netherlands.New Zealand.Nigeria.Norway.Peru.Poland.Portugal.South Africa.South Korea.Spain.Sweden.Switzerland.Thailand.Turkey.United Kingdom.United States.Vietnam`.split(`.`),m=n(`<form class="flex w-full max-w-sm flex-col gap-2"><!> <p class="text-sm"> </p></form>`),s=e({docs:()=>l}),l={intro:"Autocomplete suggests values as someone types into a text field. Pass the suggestions that match what's typed as `options`; the list opens while typing and closes when there are none.",examples:[{title:`Objects and custom options`,description:"Options can be any type. `getOptionLabel` turns one into the text that fills the field, and the `option` snippet renders it in the list. `onSelect` receives the chosen option.",source:`<script lang="ts">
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
`,component:function(e,n){i(n,!0);let C=[{name:`Ada Lovelace`,email:`ada@example.com`},{name:`Alan Turing`,email:`alan@example.com`},{name:`Grace Hopper`,email:`grace@example.com`},{name:`Katherine Johnson`,email:`katherine@example.com`},{name:`Margaret Hamilton`,email:`margaret@example.com`}],D=y(``),G=y(void 0),H=A(()=>C.filter(({name:e,email:t})=>`${e} ${t}`.toLowerCase().includes(u(D).trim().toLowerCase())));var K=c(),U=t(K);B(T(t(U)),{get options(){return u(H)},getOptionLabel:e=>e.name,onSelect:e=>E(G,e,!0),get value(){return u(D)},set value(e){E(D,e,!0)},option:(e,n=I)=>{var C=V(),i=t(C),D=T(i),G=k(D,!0);S(C),h(()=>{P(i,`${n().name??``} `),P(G,n().email)}),R(e,C)},$$slots:{option:!0}}),S(U);var W=T(U,2),g=k(W);S(K),h(()=>P(g,`Assigned to ${u(G)?.email??`nobody`}`)),R(e,K),_()}},{title:`Search as you type`,description:`Options can come from a server. The list opens when results arrive, and Enter submits the form unless a suggestion is highlighted.`,source:`<script lang="ts">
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
`,component:function(e,n){i(n,!0);let C=y(``),D=y(a([])),I=y(``);async function G(e){await new Promise(e=>setTimeout(e,300));let t=e.trim().toLowerCase();return t?p.filter(e=>e.toLowerCase().includes(t)):[]}v(()=>{let e=u(C),t=!0;return G(e).then(e=>{t&&E(D,e,!0)}),()=>t=!1});var H=m(),U=t(H);B(U,{get options(){return u(D)},type:`search`,"aria-label":`Search countries`,placeholder:`Search countries`,get value(){return u(C)},set value(e){E(C,e,!0)}});var W=T(U,2),g=k(W);S(H),h(()=>P(g,`Searched for: ${(u(I)||`nothing yet`)??``}`)),K(`submit`,H,e=>{e.preventDefault(),E(I,u(C),!0)}),R(e,H),_()}}],accessibility:["The field is a `combobox` with `aria-expanded` and `aria-controls` pointing at a `listbox` of options, as in the ARIA combobox pattern. Label it with a `<label>` or `aria-label`.","Focus stays in the field. Down and Up Arrow highlight options, and `aria-activedescendant` tells screen readers which one is highlighted.",`Enter or a click chooses the highlighted option, fills the field with its label and closes the list. With nothing highlighted, Enter submits the form.`,`Escape closes the list without changing the field, and Tab or leaving the field closes it too.`],api:[{rows:[{name:`options`,type:`T[]`,description:`The suggestions to show, already filtered by what's typed. The list closes when it's empty.`},{name:`value`,type:`string`,default:`""`,description:`Bindable. The field's text, set to an option's label when it's chosen.`},{name:`getOptionLabel`,type:`(option: T) => string`,default:`String`,description:`The text for an option.`},{name:`option`,type:`Snippet<[T]>`,description:`Renders an option in the list. Defaults to its label.`},{name:`onSelect`,type:`(option: T) => void`,description:`Called when an option is chosen.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."}],note:"Autocomplete takes every Input prop, like `variant`, `size`, `shape` and `placeholder`, and passes other attributes and event handlers to the `<input>`."}]};export{B as i,s as n,p as r,l as t};