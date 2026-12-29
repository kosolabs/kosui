import{n as e}from"./BLXQ4ufn.js";import{$ as t,C as n,Et as r,L as i,P as a,Q as o,T as s,U as c,W as l,bt as u,et as d,f,g as p,gt as m,mt as h,n as g,nt as _,pt as v,r as y,rt as b,tt as x,ut as S,w as C,x as w,yt as T,z as E}from"./ItJrAwJh.js";import{t as D}from"./DZUI8C0m.js";import{t as O}from"./r2QD1KzZ.js";var k={name:`arrow-down`,size:24,node:[[`path`,{d:`M12 5v14`}],[`path`,{d:`m19 12-7 7-7-7`}]]};k.node;var A=new Set([`$$slots`,`$$events`,`$$legacy`]);function j(e,t){let n=g(t,A);O(e,y(()=>n,{get icon(){return k}}))}var M={name:`arrow-up`,size:24,node:[[`path`,{d:`m5 12 7-7 7 7`}],[`path`,{d:`M12 19V5`}]]};M.node;var N=new Set([`$$slots`,`$$events`,`$$legacy`]);function P(e,t){let n=g(t,N);O(e,y(()=>n,{get icon(){return M}}))}var F=E(`<tr><th scope="row" class="font-normal"> </th><td class="text-end tabular-nums"> </td><td class="text-end tabular-nums"> </td></tr>`),I=E(`<caption>Invoice 1042</caption> <thead><tr><th scope="col">Item</th><th scope="col" class="text-end">Hours</th><th scope="col" class="text-end">Amount</th></tr></thead> <tbody></tbody> <tfoot><tr><th scope="row" colspan="2">Total</th><td class="text-end font-medium tabular-nums"> </td></tr></tfoot>`,1),L=E(`<th scope="col"><button type="button" class="inline-flex items-center gap-1 rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"> <!></button></th>`),R=E(`<tr><td> </td><td class="text-end tabular-nums"> </td></tr>`),z=E(`<caption>Largest cities</caption> <thead><tr></tr></thead> <tbody></tbody>`,1);c([`click`]);var B=E(`<th scope="col" class="text-end"> </th>`),V=E(`<td class="text-end tabular-nums"> </td>`),H=E(`<tr><th scope="row" class="font-normal"> </th><!></tr>`),U=E(`<thead><tr><th scope="col">Team</th><!></tr></thead> <tbody></tbody>`,1),W=E(`<div role="region" aria-label="Visits by month" tabindex="0" class="max-w-full overflow-x-auto rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"><!></div>`),G=e({docs:()=>K}),K={intro:"A Table is a native `<table>` with Material's data table look: an outline, a line between rows, and a highlight on the row under the pointer. Write the rows yourself with `<thead>`, `<tbody>`, `<tr>`, `<th>` and `<td>`, so a table can hold anything a cell can.",examples:[{title:`Numbers`,description:"Line numbers up on the right with `text-end` and `tabular-nums` on their cells and headers; a cell's own classes win over the table's. A `<caption>` names the table. Make the first cell of each row a `<th scope=\"row\">` so screen readers read it with every cell in the row.",source:`<script lang="ts">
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
`,component:function(e,s){u(s,!0);let c=[{item:`Design review`,hours:6,rate:120},{item:`Implementation`,hours:32.5,rate:110},{item:`Testing`,hours:12,rate:95}],l=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}),f=c.reduce((e,t)=>e+t.hours*t.rate,0);D(e,{children:(e,s)=>{var u=I(),p=x(t(u),4);n(p,21,()=>c,e=>e.item,(e,t)=>{var n=F(),s=o(n),c=d(s,!0),u=x(s),f=d(u,!0),p=x(u),m=d(p,!0);r(n),S(e=>{a(c,b(t).item),a(f,b(t).hours),a(m,e)},[()=>l.format(b(t).hours*b(t).rate)]),i(e,n)}),r(p);var m=x(p,2),h=o(m),g=x(o(h)),_=d(g,!0);r(h),r(m),S(e=>a(_,e),[()=>l.format(f)]),i(e,u)},$$slots:{default:!0}}),T()}},{title:`Sorting`,description:"Table doesn't sort; your app does, so it can sort however its data needs. Put a button in each header that sorts, and set `aria-sort` on the header of the sorted column, so screen readers announce the order.",source:`<script lang="ts">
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
`,component:function(e){let c=[{name:`Lagos`,population:15388e3},{name:`Osaka`,population:19013e3},{name:`Lima`,population:11204e3},{name:`Cairo`,population:22183e3}],u=[{key:`name`,label:`City`},{key:`population`,label:`Population`,numeric:!0}],g=h(_({by:`name`,ascending:!0})),y=m(()=>c.toSorted((e,t)=>{let n=b(g).by===`name`?e.name.localeCompare(t.name):e.population-t.population;return b(g).ascending?n:-n}));D(e,{children:(e,c)=>{var h=z(),_=x(t(h),2),C=o(_);n(C,21,()=>u,e=>e.key,(e,t)=>{let n=m(()=>b(g).ascending?P:j);var c=L(),u=o(c),d=o(u),h=x(d);{let e=m(()=>b(g).by===b(t).key?void 0:`invisible`);w(h,()=>b(n),(t,n)=>{n(t,{size:16,get class(){return b(e)}})})}r(u),r(c),S(()=>{f(c,`aria-sort`,b(g).by===b(t).key?b(g).ascending?`ascending`:`descending`:void 0),p(c,1,s(b(t).numeric?`text-end`:void 0)),a(d,`${b(t).label??``} `)}),l(`click`,u,()=>function(e){v(g,{by:e,ascending:b(g).by!==e||!b(g).ascending},!0)}(b(t).key)),i(e,c)}),r(C),r(_);var T=x(_,2);n(T,21,()=>b(y),e=>e.name,(e,t)=>{var n=R(),s=o(n),c=d(s,!0),l=x(s),u=d(l,!0);r(n),S(e=>{a(c,b(t).name),a(u,e)},[()=>b(t).population.toLocaleString(`en-US`)]),i(e,n)}),r(T),i(e,h)},$$slots:{default:!0}})}},{title:`Wide tables`,description:'A table is as wide as its content. For one that may not fit, wrap it in an element with `overflow-x-auto`. Give the wrapper `role="region"`, a name and `tabindex="0"`, so people can scroll it with the keyboard.',source:`<script lang="ts">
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
`,component:function(e){let s=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`],c=[{name:`Design`,visits:[412,380,455,501,476,530]},{name:`Engineering`,visits:[1290,1344,1402,1388,1475,1520]},{name:`Support`,visits:[860,902,877,940,1012,990]}];var l=W(),u=o(l);D(u,{size:`md`,class:`whitespace-nowrap`,children:(e,l)=>{var u=U(),f=t(u),p=o(f),m=x(o(p));n(m,16,()=>s,e=>e,(e,t)=>{var n=B(),r=d(n);S(()=>a(r,`${t??``} visits`)),i(e,n)}),r(p),r(f);var h=x(f,2);n(h,21,()=>c,e=>e.name,(e,t)=>{var s=H(),c=o(s),l=d(c,!0),u=x(c);n(u,17,()=>b(t).visits,C,(e,t)=>{var n=V(),r=d(n,!0);S(e=>a(r,e),[()=>b(t).toLocaleString(`en-US`)]),i(e,n)}),r(s),S(()=>a(l,b(t).name)),i(e,s)}),r(h),i(e,u)},$$slots:{default:!0}}),r(l),i(e,l)}}],accessibility:["Table renders a native `<table>`, so screen readers announce its rows and columns and let people move between cells.","Name a table with a `<caption>`, or with `aria-label` when a visible heading is enough.",'Use `<th>` for headers, with `scope="col"` or `scope="row"`, so each cell is read with its headers.',`Don't use a table for layout; it tells screen readers the content is data.`],api:[{rows:[{name:`children`,type:`Snippet`,description:"The table's content: a `<caption>`, `<thead>`, `<tbody>` and `<tfoot>` with their rows."},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"lg"`,description:`The height of a row: 32, 40, 48, 56 or 64 pixels. Rows grow to fit what's in them.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<table>`."},{name:`class`,type:`ClassValue`,description:`Classes for the table. Your classes override the table's.`}],note:"Every other attribute, event handler and attachment passes through to the `<table>`."}]};export{G as n,K as t};