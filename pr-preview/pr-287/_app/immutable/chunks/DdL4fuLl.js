import{n as e}from"./XKyaHtl9.js";import{D as t,E as n,F as r,J as i,M as a,Q as o,St as s,U as c,V as l,_ as u,a as d,bt as f,ct as p,d as m,dt as h,ft as g,lt as _,mt as v,n as y,ot as b,p as x,q as S,r as C,rt as w,st as T,t as E,ut as D,v as O,w as k,yt as A}from"./DE1w6tlj.js";import{b as ee}from"./CRQpPrUW.js";import{n as j}from"./CPVBTvBZ.js";var M={name:`arrow-down`,size:24,node:[[`path`,{d:`M12 5v14`}],[`path`,{d:`m19 12-7 7-7-7`}]]};M.node;var N=new Set([`$$slots`,`$$events`,`$$legacy`]);function P(e,t){let n=y(t,N);j(e,C(()=>n,{get icon(){return M}}))}var F={name:`arrow-up`,size:24,node:[[`path`,{d:`m5 12 7-7 7 7`}],[`path`,{d:`M12 19V5`}]]};F.node;var I=new Set([`$$slots`,`$$events`,`$$legacy`]);function L(e,t){let n=y(t,I);j(e,C(()=>n,{get icon(){return F}}))}var R={xs:`text-xs [:where(&)_:is(td,th)]:h-7 [:where(&)_:is(td,th)]:px-2`,sm:`text-sm [:where(&)_:is(td,th)]:h-9 [:where(&)_:is(td,th)]:px-3`,md:`text-sm [:where(&)_:is(td,th)]:h-11 [:where(&)_:is(td,th)]:px-4`,lg:`text-sm [:where(&)_:is(td,th)]:h-13 [:where(&)_:is(td,th)]:px-4`,xl:`text-base [:where(&)_:is(td,th)]:h-15 [:where(&)_:is(td,th)]:px-4`},z=new Set([`$$slots`,`$$events`,`$$legacy`,`size`,`el`,`class`,`children`]),B=c(`<table><!></table>`);function V(e,t){f(t,!0);let n=E(t,`size`,3,`lg`),r=E(t,`el`,15),i=y(t,z);var o=B();m(o,e=>({class:e,...i}),[()=>ee(`border-separate border-spacing-0 overflow-hidden rounded-sm border text-start text-m3-on-surface`,`[:where(&)_:is(td,th)]:border-b [:where(&)_:is(td,th)]:text-start [:where(&)>:last-child>tr:last-child>*]:border-b-0`,`[:where(&)_th]:font-medium [:where(&)_thead_th]:text-m3-on-surface-variant`,`[:where(&)_tbody_tr:hover]:bg-m3-on-surface/8`,`[:where(&)_caption]:pb-2 [:where(&)_caption]:text-start [:where(&)_caption]:font-medium`,R[n()],t.class)]);var c=b(o);a(c,()=>t.children),s(o),d(o,e=>r(e),()=>r()),l(e,o),A()}var H=c(`<tr><th scope="row" class="font-normal"> </th><td class="text-end tabular-nums"> </td><td class="text-end tabular-nums"> </td></tr>`),U=c(`<caption>Invoice 1042</caption> <thead><tr><th scope="col">Item</th><th scope="col" class="text-end">Hours</th><th scope="col" class="text-end">Amount</th></tr></thead> <tbody></tbody> <tfoot><tr><th scope="row" colspan="2">Total</th><td class="text-end font-medium tabular-nums"> </td></tr></tfoot>`,1);function W(e,t){f(t,!0);let i=[{item:`Design review`,hours:6,rate:120},{item:`Implementation`,hours:32.5,rate:110},{item:`Testing`,hours:12,rate:95}],a=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}),c=i.reduce((e,t)=>e+t.hours*t.rate,0);V(e,{children:(e,t)=>{var u=U(),d=_(T(u),4);n(d,21,()=>i,e=>e.item,(e,t)=>{var n=H(),i=b(n),c=p(i,!0),u=_(i),d=p(u,!0),f=_(u),m=p(f,!0);s(n),w(e=>{r(c,o(t).item),r(d,o(t).hours),r(m,e)},[()=>a.format(o(t).hours*o(t).rate)]),l(e,n)}),s(d);var f=_(d,2),m=b(f),h=_(b(m)),g=p(h,!0);s(m),s(f),w(e=>r(g,e),[()=>a.format(c)]),l(e,u)},$$slots:{default:!0}}),A()}var G=c(`<th scope="col"><button type="button" class="inline-flex items-center gap-1 rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"> <!></button></th>`),K=c(`<tr><td> </td><td class="text-end tabular-nums"> </td></tr>`),q=c(`<caption>Largest cities</caption> <thead><tr></tr></thead> <tbody></tbody>`,1);function J(e){let t=[{name:`Lagos`,population:15388e3},{name:`Osaka`,population:19013e3},{name:`Lima`,population:11204e3},{name:`Cairo`,population:22183e3}],a=[{key:`name`,label:`City`},{key:`population`,label:`Population`,numeric:!0}],c=g(D({by:`name`,ascending:!0})),d=v(()=>t.toSorted((e,t)=>{let n=o(c).by===`name`?e.name.localeCompare(t.name):e.population-t.population;return o(c).ascending?n:-n}));function f(e){h(c,{by:e,ascending:o(c).by!==e||!o(c).ascending},!0)}V(e,{children:(e,t)=>{var m=q(),h=_(T(m),2),g=b(h);n(g,21,()=>a,e=>e.key,(e,t)=>{let n=v(()=>o(c).ascending?L:P);var a=G(),d=b(a),p=b(d),m=_(p);{let e=v(()=>o(c).by===o(t).key?void 0:`invisible`);k(m,()=>o(n),(t,n)=>{n(t,{size:16,get class(){return o(e)}})})}s(d),s(a),w(()=>{x(a,`aria-sort`,o(c).by===o(t).key?o(c).ascending?`ascending`:`descending`:void 0),u(a,1,O(o(t).numeric?`text-end`:void 0)),r(p,`${o(t).label??``} `)}),i(`click`,d,()=>f(o(t).key)),l(e,a)}),s(g),s(h);var y=_(h,2);n(y,21,()=>o(d),e=>e.name,(e,t)=>{var n=K(),i=b(n),a=p(i,!0),c=_(i),u=p(c,!0);s(n),w(e=>{r(a,o(t).name),r(u,e)},[()=>o(t).population.toLocaleString(`en-US`)]),l(e,n)}),s(y),l(e,m)},$$slots:{default:!0}})}S([`click`]);var Y=c(`<th scope="col" class="text-end"> </th>`),X=c(`<td class="text-end tabular-nums"> </td>`),Z=c(`<tr><th scope="row" class="font-normal"> </th><!></tr>`),Q=c(`<thead><tr><th scope="col">Team</th><!></tr></thead> <tbody></tbody>`,1),te=c(`<div role="region" aria-label="Visits by month" tabindex="0" class="max-w-full overflow-x-auto rounded-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"><!></div>`);function ne(e){let i=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`],a=[{name:`Design`,visits:[412,380,455,501,476,530]},{name:`Engineering`,visits:[1290,1344,1402,1388,1475,1520]},{name:`Support`,visits:[860,902,877,940,1012,990]}];var c=te();V(b(c),{size:`md`,class:`whitespace-nowrap`,children:(e,c)=>{var u=Q(),d=T(u),f=b(d),m=_(b(f));n(m,16,()=>i,e=>e,(e,t)=>{var n=Y(),i=p(n);w(()=>r(i,`${t??``} visits`)),l(e,n)}),s(f),s(d);var h=_(d,2);n(h,21,()=>a,e=>e.name,(e,i)=>{var a=Z(),c=b(a),u=p(c,!0),d=_(c);n(d,17,()=>o(i).visits,t,(e,t)=>{var n=X(),i=p(n,!0);w(e=>r(i,e),[()=>o(t).toLocaleString(`en-US`)]),l(e,n)}),s(a),w(()=>r(u,o(i).name)),l(e,a)}),s(h),l(e,u)},$$slots:{default:!0}}),s(c),l(e,c)}var re=`<script lang="ts">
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