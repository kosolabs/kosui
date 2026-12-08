import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,E as r,Et as i,F as a,G as o,M as s,R as c,S as l,T as u,W as d,_ as f,a as p,bt as m,d as h,dt as g,et as _,gt as v,it as y,mt as b,n as x,nt as S,p as C,pt as w,r as T,rt as ee,t as E,tt as D,w as O,yt as k}from"./CC0BzYSy.js";import{b as A}from"./4pSatGAh.js";import{t as j}from"./GrGiChdR.js";var M={name:`arrow-down`,size:24,node:[[`path`,{d:`M12 5v14`}],[`path`,{d:`m19 12-7 7-7-7`}]]};M.node;var N=new Set([`$$slots`,`$$events`,`$$legacy`]);function P(e,t){let n=x(t,N);j(e,T(()=>n,{get icon(){return M}}))}var F={name:`arrow-up`,size:24,node:[[`path`,{d:`m5 12 7-7 7 7`}],[`path`,{d:`M12 19V5`}]]};F.node;var I=new Set([`$$slots`,`$$events`,`$$legacy`]);function L(e,t){let n=x(t,I);j(e,T(()=>n,{get icon(){return F}}))}var R={xs:`text-xs [:where(&)_:is(td,th)]:h-7 [:where(&)_:is(td,th)]:px-2`,sm:`text-sm [:where(&)_:is(td,th)]:h-9 [:where(&)_:is(td,th)]:px-3`,md:`text-sm [:where(&)_:is(td,th)]:h-11 [:where(&)_:is(td,th)]:px-4`,lg:`text-sm [:where(&)_:is(td,th)]:h-13 [:where(&)_:is(td,th)]:px-4`,xl:`text-base [:where(&)_:is(td,th)]:h-15 [:where(&)_:is(td,th)]:px-4`},z=new Set([`$$slots`,`$$events`,`$$legacy`,`size`,`el`,`class`,`children`]),B=n(`<table><!></table>`);function V(e,n){m(n,!0);let r=E(n,`size`,3,`lg`),a=E(n,`el`,15),o=x(n,z);var l=B();h(l,e=>({class:e,...o}),[()=>A(`border-separate border-spacing-0 overflow-hidden rounded-sm border text-start text-m3-on-surface`,`[:where(&)_:is(td,th)]:border-b [:where(&)_:is(td,th)]:text-start [:where(&)>:last-child>tr:last-child>*]:border-b-0`,`[:where(&)_th]:font-medium [:where(&)_thead_th]:text-m3-on-surface-variant`,`[:where(&)_tbody_tr:hover]:bg-m3-on-surface/8`,`[:where(&)_caption]:pb-2 [:where(&)_caption]:text-start [:where(&)_caption]:font-medium`,R[r()],n.class)]);var u=t(l);s(u,()=>n.children),i(l),p(l,e=>a(e),()=>a()),c(e,l),k()}var H=n(`<tr><th scope="row" class="font-normal"> </th><td class="text-end tabular-nums"> </td><td class="text-end tabular-nums"> </td></tr>`),U=n(`<caption>Invoice 1042</caption> <thead><tr><th scope="col">Item</th><th scope="col" class="text-end">Hours</th><th scope="col" class="text-end">Amount</th></tr></thead> <tbody></tbody> <tfoot><tr><th scope="row" colspan="2">Total</th><td class="text-end font-medium tabular-nums"> </td></tr></tfoot>`,1);function W(e,n){m(n,!0);let r=[{item:`Design review`,hours:6,rate:120},{item:`Implementation`,hours:32.5,rate:110},{item:`Testing`,hours:12,rate:95}],o=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}),s=r.reduce((e,t)=>e+t.hours*t.rate,0);V(e,{children:(e,n)=>{var l=U(),u=S(_(l),4);O(u,21,()=>r,e=>e.item,(e,n)=>{var r=H(),s=t(r),l=D(s,!0),u=S(s),d=D(u,!0),f=S(u),p=D(f,!0);i(r),g(e=>{a(l,y(n).item),a(d,y(n).hours),a(p,e)},[()=>o.format(y(n).hours*y(n).rate)]),c(e,r)}),i(u);var d=S(u,2),f=t(d),p=S(t(f)),m=D(p,!0);i(f),i(d),g(e=>a(m,e),[()=>o.format(s)]),c(e,l)},$$slots:{default:!0}}),k()}var G=n(`<th scope="col"><button type="button" class="inline-flex items-center gap-1 rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"> <!></button></th>`),K=n(`<tr><td> </td><td class="text-end tabular-nums"> </td></tr>`),q=n(`<caption>Largest cities</caption> <thead><tr></tr></thead> <tbody></tbody>`,1);function J(e){let n=[{name:`Lagos`,population:15388e3},{name:`Osaka`,population:19013e3},{name:`Lima`,population:11204e3},{name:`Cairo`,population:22183e3}],s=[{key:`name`,label:`City`},{key:`population`,label:`Population`,numeric:!0}],u=b(ee({by:`name`,ascending:!0})),d=v(()=>n.toSorted((e,t)=>{let n=y(u).by===`name`?e.name.localeCompare(t.name):e.population-t.population;return y(u).ascending?n:-n}));function p(e){w(u,{by:e,ascending:y(u).by!==e||!y(u).ascending},!0)}V(e,{children:(e,n)=>{var m=q(),h=S(_(m),2),b=t(h);O(b,21,()=>s,e=>e.key,(e,n)=>{let s=v(()=>y(u).ascending?L:P);var d=G(),m=t(d),h=t(m),_=S(h);{let e=v(()=>y(u).by===y(n).key?void 0:`invisible`);l(_,()=>y(s),(t,n)=>{n(t,{size:16,get class(){return y(e)}})})}i(m),i(d),g(()=>{C(d,`aria-sort`,y(u).by===y(n).key?y(u).ascending?`ascending`:`descending`:void 0),f(d,1,r(y(n).numeric?`text-end`:void 0)),a(h,`${y(n).label??``} `)}),o(`click`,m,()=>p(y(n).key)),c(e,d)}),i(b),i(h);var x=S(h,2);O(x,21,()=>y(d),e=>e.name,(e,n)=>{var r=K(),o=t(r),s=D(o,!0),l=S(o),u=D(l,!0);i(r),g(e=>{a(s,y(n).name),a(u,e)},[()=>y(n).population.toLocaleString(`en-US`)]),c(e,r)}),i(x),c(e,m)},$$slots:{default:!0}})}d([`click`]);var Y=n(`<th scope="col" class="text-end"> </th>`),X=n(`<td class="text-end tabular-nums"> </td>`),Z=n(`<tr><th scope="row" class="font-normal"> </th><!></tr>`),Q=n(`<thead><tr><th scope="col">Team</th><!></tr></thead> <tbody></tbody>`,1),te=n(`<div role="region" aria-label="Visits by month" tabindex="0" class="max-w-full overflow-x-auto rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"><!></div>`);function ne(e){let n=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`],r=[{name:`Design`,visits:[412,380,455,501,476,530]},{name:`Engineering`,visits:[1290,1344,1402,1388,1475,1520]},{name:`Support`,visits:[860,902,877,940,1012,990]}];var o=te();V(t(o),{size:`md`,class:`whitespace-nowrap`,children:(e,o)=>{var s=Q(),l=_(s),d=t(l),f=S(t(d));O(f,16,()=>n,e=>e,(e,t)=>{var n=Y(),r=D(n);g(()=>a(r,`${t??``} visits`)),c(e,n)}),i(d),i(l);var p=S(l,2);O(p,21,()=>r,e=>e.name,(e,n)=>{var r=Z(),o=t(r),s=D(o,!0),l=S(o);O(l,17,()=>y(n).visits,u,(e,t)=>{var n=X(),r=D(n,!0);g(e=>a(r,e),[()=>y(t).toLocaleString(`en-US`)]),c(e,n)}),i(r),g(()=>a(s,y(n).name)),c(e,r)}),i(p),c(e,s)},$$slots:{default:!0}}),i(o),c(e,o)}var re=`<script lang="ts">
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
`,ie=`<script lang="ts">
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
`,ae=`<script lang="ts">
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
`,oe=e({docs:()=>$}),$={intro:"A Table is a native `<table>` with Material's data table look: an outline, a line between rows, and a highlight on the row under the pointer. Write the rows yourself with `<thead>`, `<tbody>`, `<tr>`, `<th>` and `<td>`, so a table can hold anything a cell can.",examples:[{title:`Numbers`,description:"Line numbers up on the right with `text-end` and `tabular-nums` on their cells and headers; a cell's own classes win over the table's. A `<caption>` names the table. Make the first cell of each row a `<th scope=\"row\">` so screen readers read it with every cell in the row.",source:re,component:W},{title:`Sorting`,description:"Table doesn't sort; your app does, so it can sort however its data needs. Put a button in each header that sorts, and set `aria-sort` on the header of the sorted column, so screen readers announce the order.",source:ie,component:J},{title:`Wide tables`,description:'A table is as wide as its content. For one that may not fit, wrap it in an element with `overflow-x-auto`. Give the wrapper `role="region"`, a name and `tabindex="0"`, so people can scroll it with the keyboard.',source:ae,component:ne}],accessibility:["Table renders a native `<table>`, so screen readers announce its rows and columns and let people move between cells.","Name a table with a `<caption>`, or with `aria-label` when a visible heading is enough.",'Use `<th>` for headers, with `scope="col"` or `scope="row"`, so each cell is read with its headers.',`Don't use a table for layout; it tells screen readers the content is data.`],api:[{rows:[{name:`children`,type:`Snippet`,description:"The table's content: a `<caption>`, `<thead>`, `<tbody>` and `<tfoot>` with their rows."},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"lg"`,description:`The height of a row: 28, 36, 44, 52 or 60 pixels. Rows grow to fit what's in them.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<table>`."},{name:`class`,type:`ClassValue`,description:`Classes for the table. Your classes override the table's.`}],note:"Every other attribute, event handler and attachment passes through to the `<table>`."}]};export{oe as n,V as r,$ as t};