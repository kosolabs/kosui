import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,E as i,F as a,G as o,R as s,S as c,T as l,W as u,_ as d,_t as f,bt as p,dt as m,et as h,ht as g,it as _,mt as v,n as y,nt as b,p as x,r as S,rt as C,tt as w,w as T,xt as E}from"./DaaopOMg.js";import{t as D}from"./B2ePGgbX.js";import{t as O}from"./BQzMcDga.js";var k={name:`arrow-down`,size:24,node:[[`path`,{d:`M12 5v14`}],[`path`,{d:`m19 12-7 7-7-7`}]]};k.node;var A=new Set([`$$slots`,`$$events`,`$$legacy`]);function j(e,t){let n=y(t,A);O(e,S(()=>n,{get icon(){return k}}))}var M={name:`arrow-up`,size:24,node:[[`path`,{d:`m5 12 7-7 7 7`}],[`path`,{d:`M12 19V5`}]]};M.node;var N=new Set([`$$slots`,`$$events`,`$$legacy`]);function P(e,t){let n=y(t,N);O(e,S(()=>n,{get icon(){return M}}))}var F=n(`<tr><th scope="row" class="font-normal"> </th><td class="text-end tabular-nums"> </td><td class="text-end tabular-nums"> </td></tr>`),I=n(`<caption>Invoice 1042</caption> <thead><tr><th scope="col">Item</th><th scope="col" class="text-end">Hours</th><th scope="col" class="text-end">Amount</th></tr></thead> <tbody></tbody> <tfoot><tr><th scope="row" colspan="2">Total</th><td class="text-end font-medium tabular-nums"> </td></tr></tfoot>`,1);function L(e,n){E(n,!0);let i=[{item:`Design review`,hours:6,rate:120},{item:`Implementation`,hours:32.5,rate:110},{item:`Testing`,hours:12,rate:95}],o=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}),c=i.reduce((e,t)=>e+t.hours*t.rate,0);D(e,{children:(e,n)=>{var l=I(),u=b(h(l),4);T(u,21,()=>i,e=>e.item,(e,n)=>{var i=F(),c=t(i),l=w(c,!0),u=b(c),d=w(u,!0),f=b(u),p=w(f,!0);r(i),m(e=>{a(l,_(n).item),a(d,_(n).hours),a(p,e)},[()=>o.format(_(n).hours*_(n).rate)]),s(e,i)}),r(u);var d=b(u,2),f=t(d),p=b(t(f)),g=w(p,!0);r(f),r(d),m(e=>a(g,e),[()=>o.format(c)]),s(e,l)},$$slots:{default:!0}}),p()}var R=n(`<th scope="col"><button type="button" class="inline-flex items-center gap-1 rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"> <!></button></th>`),z=n(`<tr><td> </td><td class="text-end tabular-nums"> </td></tr>`),B=n(`<caption>Largest cities</caption> <thead><tr></tr></thead> <tbody></tbody>`,1);function V(e){let n=[{name:`Lagos`,population:15388e3},{name:`Osaka`,population:19013e3},{name:`Lima`,population:11204e3},{name:`Cairo`,population:22183e3}],l=[{key:`name`,label:`City`},{key:`population`,label:`Population`,numeric:!0}],u=g(C({by:`name`,ascending:!0})),p=f(()=>n.toSorted((e,t)=>{let n=_(u).by===`name`?e.name.localeCompare(t.name):e.population-t.population;return _(u).ascending?n:-n}));function y(e){v(u,{by:e,ascending:_(u).by!==e||!_(u).ascending},!0)}D(e,{children:(e,n)=>{var g=B(),v=b(h(g),2),S=t(v);T(S,21,()=>l,e=>e.key,(e,n)=>{let l=f(()=>_(u).ascending?P:j);var p=R(),h=t(p),g=t(h),v=b(g);{let e=f(()=>_(u).by===_(n).key?void 0:`invisible`);c(v,()=>_(l),(t,n)=>{n(t,{size:16,get class(){return _(e)}})})}r(h),r(p),m(()=>{x(p,`aria-sort`,_(u).by===_(n).key?_(u).ascending?`ascending`:`descending`:void 0),d(p,1,i(_(n).numeric?`text-end`:void 0)),a(g,`${_(n).label??``} `)}),o(`click`,h,()=>y(_(n).key)),s(e,p)}),r(S),r(v);var C=b(v,2);T(C,21,()=>_(p),e=>e.name,(e,n)=>{var i=z(),o=t(i),c=w(o,!0),l=b(o),u=w(l,!0);r(i),m(e=>{a(c,_(n).name),a(u,e)},[()=>_(n).population.toLocaleString(`en-US`)]),s(e,i)}),r(C),s(e,g)},$$slots:{default:!0}})}u([`click`]);var H=n(`<th scope="col" class="text-end"> </th>`),U=n(`<td class="text-end tabular-nums"> </td>`),W=n(`<tr><th scope="row" class="font-normal"> </th><!></tr>`),G=n(`<thead><tr><th scope="col">Team</th><!></tr></thead> <tbody></tbody>`,1),K=n(`<div role="region" aria-label="Visits by month" tabindex="0" class="max-w-full overflow-x-auto rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"><!></div>`);function q(e){let n=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`],i=[{name:`Design`,visits:[412,380,455,501,476,530]},{name:`Engineering`,visits:[1290,1344,1402,1388,1475,1520]},{name:`Support`,visits:[860,902,877,940,1012,990]}];var o=K(),c=t(o);D(c,{size:`md`,class:`whitespace-nowrap`,children:(e,o)=>{var c=G(),u=h(c),d=t(u),f=b(t(d));T(f,16,()=>n,e=>e,(e,t)=>{var n=H(),r=w(n);m(()=>a(r,`${t??``} visits`)),s(e,n)}),r(d),r(u);var p=b(u,2);T(p,21,()=>i,e=>e.name,(e,n)=>{var i=W(),o=t(i),c=w(o,!0),u=b(o);T(u,17,()=>_(n).visits,l,(e,t)=>{var n=U(),r=w(n,!0);m(e=>a(r,e),[()=>_(t).toLocaleString(`en-US`)]),s(e,n)}),r(i),m(()=>a(c,_(n).name)),s(e,i)}),r(p),s(e,c)},$$slots:{default:!0}}),r(o),s(e,o)}var J=`<script lang="ts">
  import { Table } from "#lib/index.js";

  const INVOICE = [
    { item: "Design review", hours: 6, rate: 120 },
    { item: "Implementation", hours: 32.5, rate: 110 },
    { item: "Testing", hours: 12, rate: 95 },
  ];

  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });
  const total = INVOICE.reduce((sum, line) => sum + line.hours * line.rate, 0);
<\/script>

<Table>
  <caption>Invoice 1042</caption>
  <thead>
    <tr>
      <th scope="col">Item</th>
      <th scope="col" class="text-end">Hours</th>
      <th scope="col" class="text-end">Amount</th>
    </tr>
  </thead>
  <tbody>
    {#each INVOICE as line (line.item)}
      <tr>
        <th scope="row" class="font-normal">{line.item}</th>
        <td class="text-end tabular-nums">{line.hours}</td>
        <td class="text-end tabular-nums">
          {money.format(line.hours * line.rate)}
        </td>
      </tr>
    {/each}
  </tbody>
  <tfoot>
    <tr>
      <th scope="row" colspan="2">Total</th>
      <td class="text-end font-medium tabular-nums">{money.format(total)}</td>
    </tr>
  </tfoot>
</Table>
`,Y=`<script lang="ts">
  import { Table } from "#lib/index.js";
  import { ArrowDown, ArrowUp } from "@lucide/svelte";

  type Column = "name" | "population";

  const CITIES = [
    { name: "Lagos", population: 15_388_000 },
    { name: "Osaka", population: 19_013_000 },
    { name: "Lima", population: 11_204_000 },
    { name: "Cairo", population: 22_183_000 },
  ];
  const COLUMNS: { key: Column; label: string; numeric?: boolean }[] = [
    { key: "name", label: "City" },
    { key: "population", label: "Population", numeric: true },
  ];

  let sort = $state({ by: "name" as Column, ascending: true });

  const sorted = $derived(
    CITIES.toSorted((a, b) => {
      const order =
        sort.by === "name"
          ? a.name.localeCompare(b.name)
          : a.population - b.population;
      return sort.ascending ? order : -order;
    }),
  );

  function sortBy(by: Column) {
    sort = { by, ascending: sort.by === by ? !sort.ascending : true };
  }
<\/script>

<Table>
  <caption>Largest cities</caption>
  <thead>
    <tr>
      {#each COLUMNS as column (column.key)}
        {@const Arrow = sort.ascending ? ArrowUp : ArrowDown}
        <th
          scope="col"
          aria-sort={sort.by === column.key
            ? sort.ascending
              ? "ascending"
              : "descending"
            : undefined}
          class={column.numeric ? "text-end" : undefined}
        >
          <button
            type="button"
            class="inline-flex items-center gap-1 rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"
            onclick={() => sortBy(column.key)}
          >
            {column.label}
            <Arrow
              size={16}
              class={sort.by === column.key ? undefined : "invisible"}
            />
          </button>
        </th>
      {/each}
    </tr>
  </thead>
  <tbody>
    {#each sorted as city (city.name)}
      <tr>
        <td>{city.name}</td>
        <td class="text-end tabular-nums">
          {city.population.toLocaleString("en-US")}
        </td>
      </tr>
    {/each}
  </tbody>
</Table>
`,X=`<script lang="ts">
  import { Table } from "#lib/index.js";

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const TEAMS = [
    { name: "Design", visits: [412, 380, 455, 501, 476, 530] },
    { name: "Engineering", visits: [1290, 1344, 1402, 1388, 1475, 1520] },
    { name: "Support", visits: [860, 902, 877, 940, 1012, 990] },
  ];
<\/script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
  role="region"
  aria-label="Visits by month"
  tabindex="0"
  class="max-w-full overflow-x-auto rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"
>
  <Table size="md" class="whitespace-nowrap">
    <thead>
      <tr>
        <th scope="col">Team</th>
        {#each MONTHS as month (month)}
          <th scope="col" class="text-end">{month} visits</th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each TEAMS as team (team.name)}
        <tr>
          <th scope="row" class="font-normal">{team.name}</th>
          {#each team.visits as visits, index (index)}
            <td class="text-end tabular-nums">
              {visits.toLocaleString("en-US")}
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </Table>
</div>
`,Z=e({docs:()=>Q}),Q={intro:"A Table is a native `<table>` with Material's data table look: an outline, a line between rows, and a highlight on the row under the pointer. Write the rows yourself with `<thead>`, `<tbody>`, `<tr>`, `<th>` and `<td>`, so a table can hold anything a cell can.",examples:[{title:`Numbers`,description:"Line numbers up on the right with `text-end` and `tabular-nums` on their cells and headers; a cell's own classes win over the table's. A `<caption>` names the table. Make the first cell of each row a `<th scope=\"row\">` so screen readers read it with every cell in the row.",source:J,component:L},{title:`Sorting`,description:"Table doesn't sort; your app does, so it can sort however its data needs. Put a button in each header that sorts, and set `aria-sort` on the header of the sorted column, so screen readers announce the order.",source:Y,component:V},{title:`Wide tables`,description:'A table is as wide as its content. For one that may not fit, wrap it in an element with `overflow-x-auto`. Give the wrapper `role="region"`, a name and `tabindex="0"`, so people can scroll it with the keyboard.',source:X,component:q}],accessibility:["Table renders a native `<table>`, so screen readers announce its rows and columns and let people move between cells.","Name a table with a `<caption>`, or with `aria-label` when a visible heading is enough.",'Use `<th>` for headers, with `scope="col"` or `scope="row"`, so each cell is read with its headers.',`Don't use a table for layout; it tells screen readers the content is data.`],api:[{rows:[{name:`children`,type:`Snippet`,description:"The table's content: a `<caption>`, `<thead>`, `<tbody>` and `<tfoot>` with their rows."},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"lg"`,description:`The height of a row: 32, 40, 48, 56 or 64 pixels. Rows grow to fit what's in them.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<table>`."},{name:`class`,type:`ClassValue`,description:`Classes for the table. Your classes override the table's.`}],note:"Every other attribute, event handler and attachment passes through to the `<table>`."}]};export{Z as n,Q as t};