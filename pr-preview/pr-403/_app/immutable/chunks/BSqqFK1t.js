import{n as e}from"./BLXQ4ufn.js";import{$ as t,C as n,Dt as y,L,P,Q as o,T,U,W,_t as u,bt as d,et as p,f,g,mt as h,n as m,nt as _,pt as v,r,rt as b,tt as C,ut as S,w,x,xt as s,z}from"./BfAz6tnD.js";import{t as D}from"./lubKX9wk.js";import{t as O}from"./o8BwM5Yy.js";var k={name:`arrow-down`,size:24,node:[[`path`,{d:`M12 5v14`}],[`path`,{d:`m19 12-7 7-7-7`}]]};k.node;var A=new Set([`$$slots`,`$$events`,`$$legacy`]);function j(e,t){let n=m(t,A);O(e,r(()=>n,{get icon(){return k}}))}var M={name:`arrow-up`,size:24,node:[[`path`,{d:`m5 12 7-7 7 7`}],[`path`,{d:`M12 19V5`}]]};M.node;var N=new Set([`$$slots`,`$$events`,`$$legacy`]);function a(e,t){let n=m(t,N);O(e,r(()=>n,{get icon(){return M}}))}var F=z(`<tr><th scope="row" class="font-normal"> </th><td class="text-end tabular-nums"> </td><td class="text-end tabular-nums"> </td></tr>`),I=z(`<caption>Invoice 1042</caption> <thead><tr><th scope="col">Item</th><th scope="col" class="text-end">Hours</th><th scope="col" class="text-end">Amount</th></tr></thead> <tbody></tbody> <tfoot><tr><th scope="row" colspan="2">Total</th><td class="text-end font-medium tabular-nums"> </td></tr></tfoot>`,1),i=z(`<th scope="col"><button type="button" class="inline-flex items-center gap-1 rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"> <!></button></th>`),R=z(`<tr><td> </td><td class="text-end tabular-nums"> </td></tr>`),E=z(`<caption>Largest cities</caption> <thead><tr></tr></thead> <tbody></tbody>`,1);U([`click`]);var B=z(`<th scope="col" class="text-end"> </th>`),V=z(`<td class="text-end tabular-nums"> </td>`),H=z(`<tr><th scope="row" class="font-normal"> </th><!></tr>`),c=z(`<thead><tr><th scope="col">Team</th><!></tr></thead> <tbody></tbody>`,1),l=z(`<div role="region" aria-label="Visits by month" tabindex="0" class="max-w-full overflow-x-auto rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"><!></div>`),G=e({docs:()=>K}),K={intro:"A Table is a native `<table>` with Material's data table look: an outline, a line between rows, and a highlight on the row under the pointer. Write the rows yourself with `<thead>`, `<tbody>`, `<tr>`, `<th>` and `<td>`, so a table can hold anything a cell can.",examples:[{title:`Numbers`,description:"Line numbers up on the right with `text-end` and `tabular-nums` on their cells and headers; a cell's own classes win over the table's. A `<caption>` names the table. Make the first cell of each row a `<th scope=\"row\">` so screen readers read it with every cell in the row.",source:`<script lang="ts">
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
`,component:function(e,T){s(T,!0);let U=[{item:`Design review`,hours:6,rate:120},{item:`Implementation`,hours:32.5,rate:110},{item:`Testing`,hours:12,rate:95}],W=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}),u=U.reduce((e,t)=>e+t.hours*t.rate,0);D(e,{children:(e,T)=>{var d=I(),f=C(t(d),4);n(f,21,()=>U,e=>e.item,(e,t)=>{var n=F(),T=o(n),U=p(T,!0),u=C(T),d=p(u,!0),f=C(u),g=p(f,!0);y(n),S(e=>{P(U,b(t).item),P(d,b(t).hours),P(g,e)},[()=>W.format(b(t).hours*b(t).rate)]),L(e,n)}),y(f);var g=C(f,2),h=o(g),m=C(o(h)),_=p(m,!0);y(h),y(g),S(e=>P(_,e),[()=>W.format(u)]),L(e,d)},$$slots:{default:!0}}),d()}},{title:`Sorting`,description:"Table doesn't sort; your app does, so it can sort however its data needs. Put a button in each header that sorts, and set `aria-sort` on the header of the sorted column, so screen readers announce the order.",source:`<script lang="ts">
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
`,component:function(e){let U=[{name:`Lagos`,population:15388e3},{name:`Osaka`,population:19013e3},{name:`Lima`,population:11204e3},{name:`Cairo`,population:22183e3}],d=[{key:`name`,label:`City`},{key:`population`,label:`Population`,numeric:!0}],m=h(_({by:`name`,ascending:!0})),r=u(()=>U.toSorted((e,t)=>{let n=b(m).by===`name`?e.name.localeCompare(t.name):e.population-t.population;return b(m).ascending?n:-n}));D(e,{children:(e,U)=>{var h=E(),_=C(t(h),2),w=o(_);n(w,21,()=>d,e=>e.key,(e,t)=>{let n=u(()=>b(m).ascending?a:j);var U=i(),d=o(U),p=o(d),h=C(p);{let e=u(()=>b(m).by===b(t).key?void 0:`invisible`);x(h,()=>b(n),(t,n)=>{n(t,{size:16,get class(){return b(e)}})})}y(d),y(U),S(()=>{f(U,`aria-sort`,b(m).by===b(t).key?b(m).ascending?`ascending`:`descending`:void 0),g(U,1,T(b(t).numeric?`text-end`:void 0)),P(p,`${b(t).label??``} `)}),W(`click`,d,()=>function(e){v(m,{by:e,ascending:b(m).by!==e||!b(m).ascending},!0)}(b(t).key)),L(e,U)}),y(w),y(_);var s=C(_,2);n(s,21,()=>b(r),e=>e.name,(e,t)=>{var n=R(),T=o(n),U=p(T,!0),W=C(T),u=p(W,!0);y(n),S(e=>{P(U,b(t).name),P(u,e)},[()=>b(t).population.toLocaleString(`en-US`)]),L(e,n)}),y(s),L(e,h)},$$slots:{default:!0}})}},{title:`Wide tables`,description:'A table is as wide as its content. For one that may not fit, wrap it in an element with `overflow-x-auto`. Give the wrapper `role="region"`, a name and `tabindex="0"`, so people can scroll it with the keyboard.',source:`<script lang="ts">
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
`,component:function(e){let T=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`],U=[{name:`Design`,visits:[412,380,455,501,476,530]},{name:`Engineering`,visits:[1290,1344,1402,1388,1475,1520]},{name:`Support`,visits:[860,902,877,940,1012,990]}];var W=l(),u=o(W);D(u,{size:`md`,class:`whitespace-nowrap`,children:(e,W)=>{var u=c(),d=t(u),f=o(d),g=C(o(f));n(g,16,()=>T,e=>e,(e,t)=>{var n=B(),y=p(n);S(()=>P(y,`${t??``} visits`)),L(e,n)}),y(f),y(d);var h=C(d,2);n(h,21,()=>U,e=>e.name,(e,t)=>{var T=H(),U=o(T),W=p(U,!0),u=C(U);n(u,17,()=>b(t).visits,w,(e,t)=>{var n=V(),y=p(n,!0);S(e=>P(y,e),[()=>b(t).toLocaleString(`en-US`)]),L(e,n)}),y(T),S(()=>P(W,b(t).name)),L(e,T)}),y(h),L(e,u)},$$slots:{default:!0}}),y(W),L(e,W)}}],accessibility:["Table renders a native `<table>`, so screen readers announce its rows and columns and let people move between cells.","Name a table with a `<caption>`, or with `aria-label` when a visible heading is enough.",'Use `<th>` for headers, with `scope="col"` or `scope="row"`, so each cell is read with its headers.',`Don't use a table for layout; it tells screen readers the content is data.`],api:[{rows:[{name:`children`,type:`Snippet`,description:"The table's content: a `<caption>`, `<thead>`, `<tbody>` and `<tfoot>` with their rows."},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"lg"`,description:`The height of a row: 32, 40, 48, 56 or 64 pixels. Rows grow to fit what's in them.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<table>`."},{name:`class`,type:`ClassValue`,description:`Classes for the table. Your classes override the table's.`}],note:"Every other attribute, event handler and attachment passes through to the `<table>`."}]};export{G as n,K as t};