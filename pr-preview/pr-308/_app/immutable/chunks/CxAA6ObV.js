import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as r,F as i,R as a,Tt as o,U as s,dt as c,et as l,gt as u,it as d,k as f,mt as p,nt as m,pt as h,w as g,z as _}from"./CC0BzYSy.js";import{n as v,r as y,t as b}from"./Bqal08vs.js";import{t as x}from"./Cxq9HCmC.js";import{t as S}from"./DYasadVF.js";var C=n(`<span class="ml-auto text-xs"> <span class="sr-only">unread</span></span>`),w=n(` <!>`,1),T=n(`<nav aria-label="Mail" class="flex w-64 flex-col gap-0.5"></nav>`);function E(e){let n=[{name:`Inbox`,icon:x,unread:12},{name:`Starred`,icon:y,unread:0},{name:`Sent`,icon:S,unread:0}],s=p(`Inbox`);var _=T();g(_,21,()=>n,e=>e.name,(e,n)=>{{let p=u(()=>d(n).name.toLowerCase()),g=u(()=>d(s)===d(n).name);b(e,{get href(){return`#${d(p)??``}`},get icon(){return d(n).icon},get current(){return d(g)},onclick:e=>{e.preventDefault(),h(s,d(n).name,!0)},children:(e,s)=>{o();var u=w(),p=l(u),h=m(p),g=e=>{var s=C(),l=t(s);o(),r(s),c(()=>i(l,`${d(n).unread??``} `)),a(e,s)};f(h,e=>{d(n).unread&&e(g)}),c(()=>i(p,`${d(n).name??``} `)),a(e,u)},$$slots:{default:!0}})}}),r(_),a(e,_)}var D=n(`<nav aria-label="Settings" class="flex w-56 flex-col"></nav>`);function O(e){let t=[{label:`Workspace`,items:[`Overview`,`Projects`,`Members`]},{label:`Account`,items:[`Profile`,`Billing`]}],n=p(`Projects`);var f=D();g(f,21,()=>t,e=>e.label,(e,t)=>{v(e,{get label(){return d(t).label},children:(e,r)=>{var f=_(),p=l(f);g(p,16,()=>d(t).items,e=>e,(e,t)=>{{let r=u(()=>t.toLowerCase()),l=u(()=>d(n)===t);b(e,{get href(){return`#${d(r)??``}`},get current(){return d(l)},size:`sm`,onclick:e=>{e.preventDefault(),h(n,t,!0)},children:(e,n)=>{o();var r=s();c(()=>i(r,t)),a(e,r)},$$slots:{default:!0}})}}),a(e,f)},$$slots:{default:!0}})}),r(f),a(e,f)}var k=`<script lang="ts">
  import { NavItem } from "#lib/index.js";
  import { Inbox, Send, Star } from "@lucide/svelte";

  const FOLDERS = [
    { name: "Inbox", icon: Inbox, unread: 12 },
    { name: "Starred", icon: Star, unread: 0 },
    { name: "Sent", icon: Send, unread: 0 },
  ];

  let current = $state("Inbox");
<\/script>

<nav aria-label="Mail" class="flex w-64 flex-col gap-0.5">
  {#each FOLDERS as folder (folder.name)}
    <NavItem
      href="#{folder.name.toLowerCase()}"
      icon={folder.icon}
      current={current === folder.name}
      onclick={(event) => {
        event.preventDefault();
        current = folder.name;
      }}
    >
      {folder.name}
      {#if folder.unread}
        <span class="ml-auto text-xs">
          {folder.unread}
          <span class="sr-only">unread</span>
        </span>
      {/if}
    </NavItem>
  {/each}
</nav>
`,A=`<script lang="ts">
  import { NavGroup, NavItem } from "#lib/index.js";

  const GROUPS = [
    { label: "Workspace", items: ["Overview", "Projects", "Members"] },
    { label: "Account", items: ["Profile", "Billing"] },
  ];

  let current = $state("Projects");
<\/script>

<nav aria-label="Settings" class="flex w-56 flex-col">
  {#each GROUPS as group (group.label)}
    <NavGroup label={group.label}>
      {#each group.items as item (item)}
        <NavItem
          href="#{item.toLowerCase()}"
          current={current === item}
          size="sm"
          onclick={(event) => {
            event.preventDefault();
            current = item;
          }}
        >
          {item}
        </NavItem>
      {/each}
    </NavGroup>
  {/each}
</nav>
`,j=e({docs:()=>M}),M={intro:"Nav items are the links in a navigation list, like a sidebar or a [Drawer](/drawer). The current page gets a filled indicator. `NavGroup` labels a group of them.",examples:[{title:`Groups`,description:"`NavGroup` puts a label above related items and names the group for screen readers.",source:A,component:O},{title:`Counts`,description:"Children can hold more than a label. Push a count to the end with `ml-auto`, and add visually hidden text so it reads as more than a number.",source:k,component:E}],accessibility:["Put nav items in a `<nav>` with an `aria-label`, so screen readers list it as a navigation landmark.",'The current item gets `aria-current="page"`, which screen readers announce, as well as the filled indicator.',"A `NavGroup` is a `group` named by its label. Icons are decorative."],api:[{name:`NavItem`,rows:[{name:`href`,type:`string`,description:`Where the item links.`},{name:`current`,type:`boolean`,default:`false`,description:`Whether the item is the current page. In SvelteKit, compare href with page.url.pathname.`},{name:`icon`,type:`LucideIcon`,description:`An icon before the label.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:`The item's height, from the shared size scale.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`The corner radius of the indicator.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<a>`."},{name:`children`,type:`Snippet`,description:`The label, and anything after it.`}],note:"Other attributes pass through to the `<a>`."},{name:`NavGroup`,rows:[{name:`label`,type:`string`,description:`The group's label.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The group's `<div>`."},{name:`children`,type:`Snippet`,description:`The group's nav items.`}]}]};export{j as n,M as t};