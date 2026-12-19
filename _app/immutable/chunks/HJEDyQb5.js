import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,Et as i,F as a,R as o,U as s,_t as c,dt as l,et as u,ht as d,it as f,k as p,mt as m,nt as h,w as g,z as _}from"./DaaopOMg.js";import{n as v,r as y,t as b}from"./BU2Eik9C.js";import{t as x}from"./BmeD-7t6.js";import{t as S}from"./Dx28_J0F.js";var C=n(`<span class="ml-auto text-xs"> <span class="sr-only">unread</span></span>`),w=n(` <!>`,1),T=n(`<nav aria-label="Mail" class="flex w-64 flex-col gap-0.5"></nav>`);function E(e){let n=[{name:`Inbox`,icon:x,unread:12},{name:`Starred`,icon:y,unread:0},{name:`Sent`,icon:S,unread:0}],s=d(`Inbox`);var _=T();g(_,21,()=>n,e=>e.name,(e,n)=>{{let d=c(()=>f(n).name.toLowerCase()),g=c(()=>f(s)===f(n).name);b(e,{get href(){return`#${f(d)??``}`},get icon(){return f(n).icon},get current(){return f(g)},onclick:e=>{e.preventDefault(),m(s,f(n).name,!0)},children:(e,s)=>{i();var c=w(),d=u(c),m=h(d),g=e=>{var s=C(),c=t(s);i(),r(s),l(()=>a(c,`${f(n).unread??``} `)),o(e,s)};p(m,e=>{f(n).unread&&e(g)}),l(()=>a(d,`${f(n).name??``} `)),o(e,c)},$$slots:{default:!0}})}}),r(_),o(e,_)}var D=n(`<nav aria-label="Settings" class="flex w-56 flex-col"></nav>`);function O(e){let t=[{label:`Workspace`,items:[`Overview`,`Projects`,`Members`]},{label:`Account`,items:[`Profile`,`Billing`]}],n=d(`Projects`);var p=D();g(p,21,()=>t,e=>e.label,(e,t)=>{v(e,{get label(){return f(t).label},children:(e,r)=>{var d=_(),p=u(d);g(p,16,()=>f(t).items,e=>e,(e,t)=>{{let r=c(()=>t.toLowerCase()),u=c(()=>f(n)===t);b(e,{get href(){return`#${f(r)??``}`},get current(){return f(u)},size:`sm`,onclick:e=>{e.preventDefault(),m(n,t,!0)},children:(e,n)=>{i();var r=s();l(()=>a(r,t)),o(e,r)},$$slots:{default:!0}})}}),o(e,d)},$$slots:{default:!0}})}),r(p),o(e,p)}var k=`<script lang="ts">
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
`,j=e({docs:()=>M}),M={intro:"Nav items are the links in a navigation list, like a sidebar or a [Drawer](/drawer). The current page gets a filled indicator. `NavGroup` labels a group of them.",examples:[{title:`Groups`,description:"`NavGroup` puts a label above related items and names the group for screen readers.",source:A,component:O},{title:`Counts`,description:"Children can hold more than a label. Push a count to the end with `ml-auto`, and add visually hidden text so it reads as more than a number.",source:k,component:E}],accessibility:["Put nav items in a `<nav>` with an `aria-label`, so screen readers list it as a navigation landmark.",'The current item gets `aria-current="page"`, which screen readers announce, as well as the filled indicator.',"A `NavGroup` is a `group` named by its label. Icons are decorative."],api:[{name:`NavItem`,rows:[{name:`href`,type:`string`,description:`Where the item links.`},{name:`current`,type:`boolean`,default:`false`,description:`Whether the item is the current page. In SvelteKit, compare href with page.url.pathname.`},{name:`icon`,type:`LucideIcon`,description:`An icon before the label.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"lg"`,description:`The item's height, from the shared size scale.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`The corner radius of the indicator.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<a>`."},{name:`children`,type:`Snippet`,description:`The label, and anything after it.`}],note:"Other attributes pass through to the `<a>`."},{name:`NavGroup`,rows:[{name:`label`,type:`string`,description:`The group's label.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The group's `<div>`."},{name:`children`,type:`Snippet`,description:`The group's nav items.`}]}]};export{j as n,M as t};