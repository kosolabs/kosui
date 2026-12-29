import{n as e}from"./BLXQ4ufn.js";import{$ as t,C as n,Et as S,H as i,I,N,Q as s,R as c,T,U,Z as d,bt as m,et as p,f,ft as h,g,gt as _,lt as v,n as y,nt as b,pt as l,r,tt as C,w,x,yt as E}from"./5qOUCoW0.js";import{t as D}from"./B_GKqOOp.js";import{t as O}from"./BTmhJeIi.js";var k={name:`arrow-down`,size:24,node:[[`path`,{d:`M12 5v14`}],[`path`,{d:`m19 12-7 7-7-7`}]]};k.node;var A=new Set([`$$slots`,`$$events`,`$$legacy`]);function j(e,t){let n=y(t,A);O(e,r(()=>n,{get icon(){return k}}))}var M={name:`arrow-up`,size:24,node:[[`path`,{d:`m5 12 7-7 7 7`}],[`path`,{d:`M12 19V5`}]]};M.node;var o=new Set([`$$slots`,`$$events`,`$$legacy`]);function P(e,t){let n=y(t,o);O(e,r(()=>n,{get icon(){return M}}))}var F=c(`<tr><th scope="row" class="font-normal"> </th><td class="text-end tabular-nums"> </td><td class="text-end tabular-nums"> </td></tr>`),a=c(`<caption>Invoice 1042</caption> <thead><tr><th scope="col">Item</th><th scope="col" class="text-end">Hours</th><th scope="col" class="text-end">Amount</th></tr></thead> <tbody></tbody> <tfoot><tr><th scope="row" colspan="2">Total</th><td class="text-end font-medium tabular-nums"> </td></tr></tfoot>`,1),L=c(`<th scope="col"><button type="button" class="inline-flex items-center gap-1 rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"> <!></button></th>`),R=c(`<tr><td> </td><td class="text-end tabular-nums"> </td></tr>`),z=c(`<caption>Largest cities</caption> <thead><tr></tr></thead> <tbody></tbody>`,1);i([`click`]);var B=c(`<th scope="col" class="text-end"> </th>`),V=c(`<td class="text-end tabular-nums"> </td>`),H=c(`<tr><th scope="row" class="font-normal"> </th><!></tr>`),u=c(`<thead><tr><th scope="col">Team</th><!></tr></thead> <tbody></tbody>`,1),W=c(`<div role="region" aria-label="Visits by month" tabindex="0" class="max-w-full overflow-x-auto rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"><!></div>`),G=e({docs:()=>K}),K={intro:"A Table is a native `<table>` with Material's data table look: an outline, a line between rows, and a highlight on the row under the pointer. Write the rows yourself with `<thead>`, `<tbody>`, `<tr>`, `<th>` and `<td>`, so a table can hold anything a cell can.",examples:[{title:`Numbers`,description:"Line numbers up on the right with `text-end` and `tabular-nums` on their cells and headers; a cell's own classes win over the table's. A `<caption>` names the table. Make the first cell of each row a `<th scope=\"row\">` so screen readers read it with every cell in the row.",source:`<script lang="ts">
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
`,component:function(e,i){m(i,!0);let c=[{item:`Design review`,hours:6,rate:120},{item:`Implementation`,hours:32.5,rate:110},{item:`Testing`,hours:12,rate:95}],T=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}),U=c.reduce((e,t)=>e+t.hours*t.rate,0);D(e,{children:(e,i)=>{var m=a(),f=p(s(m),4);n(f,21,()=>c,e=>e.item,(e,n)=>{var i=F(),s=d(i),c=t(s,!0),U=p(s),m=t(U,!0),f=p(U),h=t(f,!0);S(i),v(e=>{N(c,b(n).item),N(m,b(n).hours),N(h,e)},[()=>T.format(b(n).hours*b(n).rate)]),I(e,i)}),S(f);var h=p(f,2),g=d(h),_=p(d(g)),y=t(_,!0);S(g),S(h),v(e=>N(y,e),[()=>T.format(U)]),I(e,m)},$$slots:{default:!0}}),E()}},{title:`Sorting`,description:"Table doesn't sort; your app does, so it can sort however its data needs. Put a button in each header that sorts, and set `aria-sort` on the header of the sorted column, so screen readers announce the order.",source:`<script lang="ts">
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
`,component:function(e){let i=[{name:`Lagos`,population:15388e3},{name:`Osaka`,population:19013e3},{name:`Lima`,population:11204e3},{name:`Cairo`,population:22183e3}],c=[{key:`name`,label:`City`},{key:`population`,label:`Population`,numeric:!0}],m=l(C({by:`name`,ascending:!0})),y=_(()=>i.toSorted((e,t)=>{let n=b(m).by===`name`?e.name.localeCompare(t.name):e.population-t.population;return b(m).ascending?n:-n}));D(e,{children:(e,i)=>{var l=z(),r=p(s(l),2),C=d(r);n(C,21,()=>c,e=>e.key,(e,t)=>{let n=_(()=>b(m).ascending?P:j);var i=L(),s=d(i),c=d(s),y=p(c);{let e=_(()=>b(m).by===b(t).key?void 0:`invisible`);x(y,()=>b(n),(t,n)=>{n(t,{size:16,get class(){return b(e)}})})}S(s),S(i),v(()=>{f(i,`aria-sort`,b(m).by===b(t).key?b(m).ascending?`ascending`:`descending`:void 0),g(i,1,T(b(t).numeric?`text-end`:void 0)),N(c,`${b(t).label??``} `)}),U(`click`,s,()=>function(e){h(m,{by:e,ascending:b(m).by!==e||!b(m).ascending},!0)}(b(t).key)),I(e,i)}),S(C),S(r);var w=p(r,2);n(w,21,()=>b(y),e=>e.name,(e,n)=>{var i=R(),s=d(i),c=t(s,!0),T=p(s),U=t(T,!0);S(i),v(e=>{N(c,b(n).name),N(U,e)},[()=>b(n).population.toLocaleString(`en-US`)]),I(e,i)}),S(w),I(e,l)},$$slots:{default:!0}})}},{title:`Wide tables`,description:'A table is as wide as its content. For one that may not fit, wrap it in an element with `overflow-x-auto`. Give the wrapper `role="region"`, a name and `tabindex="0"`, so people can scroll it with the keyboard.',source:`<script lang="ts">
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
`,component:function(e){let i=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`],c=[{name:`Design`,visits:[412,380,455,501,476,530]},{name:`Engineering`,visits:[1290,1344,1402,1388,1475,1520]},{name:`Support`,visits:[860,902,877,940,1012,990]}];var T=W(),U=d(T);D(U,{size:`md`,class:`whitespace-nowrap`,children:(e,T)=>{var U=u(),m=s(U),f=d(m),h=p(d(f));n(h,16,()=>i,e=>e,(e,n)=>{var S=B(),i=t(S);v(()=>N(i,`${n??``} visits`)),I(e,S)}),S(f),S(m);var g=p(m,2);n(g,21,()=>c,e=>e.name,(e,i)=>{var s=H(),c=d(s),T=t(c,!0),U=p(c);n(U,17,()=>b(i).visits,w,(e,n)=>{var S=V(),i=t(S,!0);v(e=>N(i,e),[()=>b(n).toLocaleString(`en-US`)]),I(e,S)}),S(s),v(()=>N(T,b(i).name)),I(e,s)}),S(g),I(e,U)},$$slots:{default:!0}}),S(T),I(e,T)}}],accessibility:["Table renders a native `<table>`, so screen readers announce its rows and columns and let people move between cells.","Name a table with a `<caption>`, or with `aria-label` when a visible heading is enough.",'Use `<th>` for headers, with `scope="col"` or `scope="row"`, so each cell is read with its headers.',`Don't use a table for layout; it tells screen readers the content is data.`],api:[{rows:[{name:`children`,type:`Snippet`,description:"The table's content: a `<caption>`, `<thead>`, `<tbody>` and `<tfoot>` with their rows."},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"lg"`,description:`The height of a row: 32, 40, 48, 56 or 64 pixels. Rows grow to fit what's in them.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<table>`."},{name:`class`,type:`ClassValue`,description:`Classes for the table. Your classes override the table's.`}],note:"Every other attribute, event handler and attachment passes through to the `<table>`."}]};export{G as n,K as t};