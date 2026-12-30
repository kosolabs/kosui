import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,C,Ct as i,G,P,R,St as c,T,W,dt as d,et as p,f,g as m,ht as h,it as g,kt as _,mt as v,n as y,nt as b,r,rt as S,tt as E,vt as l,w,x}from"./DJf6i8BK.js";import{t as D}from"./DOugdUny.js";import{t as O}from"./DZcdsECa.js";var k={name:`arrow-down`,size:24,node:[[`path`,{d:`M12 5v14`}],[`path`,{d:`m19 12-7 7-7-7`}]]};k.node;var A=new Set([`$$slots`,`$$events`,`$$legacy`]);function j(e,t){let n=y(t,A);O(e,r(()=>n,{get icon(){return k}}))}var M={name:`arrow-up`,size:24,node:[[`path`,{d:`m5 12 7-7 7 7`}],[`path`,{d:`M12 19V5`}]]};M.node;var N=new Set([`$$slots`,`$$events`,`$$legacy`]);function o(e,t){let n=y(t,N);O(e,r(()=>n,{get icon(){return M}}))}var F=n(`<tr><th scope="row" class="font-normal"> </th><td class="text-end tabular-nums"> </td><td class="text-end tabular-nums"> </td></tr>`),I=n(`<caption>Invoice 1042</caption> <thead><tr><th scope="col">Item</th><th scope="col" class="text-end">Hours</th><th scope="col" class="text-end">Amount</th></tr></thead> <tbody></tbody> <tfoot><tr><th scope="row" colspan="2">Total</th><td class="text-end font-medium tabular-nums"> </td></tr></tfoot>`,1),L=n(`<th scope="col"><button type="button" class="inline-flex items-center gap-1 rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"> <!></button></th>`),s=n(`<tr><td> </td><td class="text-end tabular-nums"> </td></tr>`),z=n(`<caption>Largest cities</caption> <thead><tr></tr></thead> <tbody></tbody>`,1);W([`click`]);var B=n(`<th scope="col" class="text-end"> </th>`),V=n(`<td class="text-end tabular-nums"> </td>`),H=n(`<tr><th scope="row" class="font-normal"> </th><!></tr>`),U=n(`<thead><tr><th scope="col">Team</th><!></tr></thead> <tbody></tbody>`,1),u=n(`<div role="region" aria-label="Visits by month" tabindex="0" class="max-w-full overflow-x-auto rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"><!></div>`),a=e({docs:()=>K}),K={intro:"A Table is a native `<table>` with Material's data table look: an outline, a line between rows, and a highlight on the row under the pointer. Write the rows yourself with `<thead>`, `<tbody>`, `<tr>`, `<th>` and `<td>`, so a table can hold anything a cell can.",examples:[{title:`Numbers`,description:"Line numbers up on the right with `text-end` and `tabular-nums` on their cells and headers; a cell's own classes win over the table's. A `<caption>` names the table. Make the first cell of each row a `<th scope=\"row\">` so screen readers read it with every cell in the row.",source:`<script lang="ts">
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
`,component:function(e,n){i(n,!0);let G=[{item:`Design review`,hours:6,rate:120},{item:`Implementation`,hours:32.5,rate:110},{item:`Testing`,hours:12,rate:95}],T=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}),W=G.reduce((e,t)=>e+t.hours*t.rate,0);D(e,{children:(e,n)=>{var i=I(),c=b(p(i),4);C(c,21,()=>G,e=>e.item,(e,n)=>{var C=F(),i=t(C),G=E(i,!0),c=b(i),W=E(c,!0),p=b(c),f=E(p,!0);_(C),d(e=>{P(G,g(n).item),P(W,g(n).hours),P(f,e)},[()=>T.format(g(n).hours*g(n).rate)]),R(e,C)}),_(c);var f=b(c,2),m=t(f),h=b(t(m)),v=E(h,!0);_(m),_(f),d(e=>P(v,e),[()=>T.format(W)]),R(e,i)},$$slots:{default:!0}}),c()}},{title:`Sorting`,description:"Table doesn't sort; your app does, so it can sort however its data needs. Put a button in each header that sorts, and set `aria-sort` on the header of the sorted column, so screen readers announce the order.",source:`<script lang="ts">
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
        {const Arrow = $derived(sort.ascending ? ArrowUp : ArrowDown)}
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
`,component:function(e){let n=[{name:`Lagos`,population:15388e3},{name:`Osaka`,population:19013e3},{name:`Lima`,population:11204e3},{name:`Cairo`,population:22183e3}],i=[{key:`name`,label:`City`},{key:`population`,label:`Population`,numeric:!0}],c=h(S({by:`name`,ascending:!0})),W=l(()=>n.toSorted((e,t)=>{let n=g(c).by===`name`?e.name.localeCompare(t.name):e.population-t.population;return g(c).ascending?n:-n}));D(e,{children:(e,n)=>{var h=z(),y=b(p(h),2),r=t(y);C(r,21,()=>i,e=>e.key,(e,n)=>{let C=l(()=>g(c).ascending?o:j);var i=L(),W=t(i),p=t(W),h=b(p);{let e=l(()=>g(c).by===g(n).key?void 0:`invisible`);x(h,()=>g(C),(t,n)=>{n(t,{size:16,get class(){return g(e)}})})}_(W),_(i),d(()=>{f(i,`aria-sort`,g(c).by===g(n).key?g(c).ascending?`ascending`:`descending`:void 0),m(i,1,T(g(n).numeric?`text-end`:void 0)),P(p,`${g(n).label??``} `)}),G(`click`,W,()=>function(e){v(c,{by:e,ascending:g(c).by!==e||!g(c).ascending},!0)}(g(n).key)),R(e,i)}),_(r),_(y);var S=b(y,2);C(S,21,()=>g(W),e=>e.name,(e,n)=>{var C=s(),i=t(C),G=E(i,!0),c=b(i),T=E(c,!0);_(C),d(e=>{P(G,g(n).name),P(T,e)},[()=>g(n).population.toLocaleString(`en-US`)]),R(e,C)}),_(S),R(e,h)},$$slots:{default:!0}})}},{title:`Wide tables`,description:'A table is as wide as its content. For one that may not fit, wrap it in an element with `overflow-x-auto`. Give the wrapper `role="region"`, a name and `tabindex="0"`, so people can scroll it with the keyboard.',source:`<script lang="ts">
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
`,component:function(e){let n=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`],i=[{name:`Design`,visits:[412,380,455,501,476,530]},{name:`Engineering`,visits:[1290,1344,1402,1388,1475,1520]},{name:`Support`,visits:[860,902,877,940,1012,990]}];var G=u(),c=t(G);D(c,{size:`md`,class:`whitespace-nowrap`,children:(e,G)=>{var c=U(),T=p(c),W=t(T),f=b(t(W));C(f,16,()=>n,e=>e,(e,t)=>{var n=B(),C=E(n);d(()=>P(C,`${t??``} visits`)),R(e,n)}),_(W),_(T);var m=b(T,2);C(m,21,()=>i,e=>e.name,(e,n)=>{var i=H(),G=t(i),c=E(G,!0),T=b(G);C(T,17,()=>g(n).visits,w,(e,t)=>{var n=V(),C=E(n,!0);d(e=>P(C,e),[()=>g(t).toLocaleString(`en-US`)]),R(e,n)}),_(i),d(()=>P(c,g(n).name)),R(e,i)}),_(m),R(e,c)},$$slots:{default:!0}}),_(G),R(e,G)}}],accessibility:["Table renders a native `<table>`, so screen readers announce its rows and columns and let people move between cells.","Name a table with a `<caption>`, or with `aria-label` when a visible heading is enough.",'Use `<th>` for headers, with `scope="col"` or `scope="row"`, so each cell is read with its headers.',`Don't use a table for layout; it tells screen readers the content is data.`],api:[{rows:[{name:`children`,type:`Snippet`,description:"The table's content: a `<caption>`, `<thead>`, `<tbody>` and `<tfoot>` with their rows."},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"lg"`,description:`The height of a row: 32, 40, 48, 56 or 64 pixels. Rows grow to fit what's in them.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<table>`."},{name:`class`,type:`ClassValue`,description:`Classes for the table. Your classes override the table's.`}],note:"Every other attribute, event handler and attachment passes through to the `<table>`."}]};export{a as n,K as t};