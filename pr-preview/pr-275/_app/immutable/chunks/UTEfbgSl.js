import{n as e}from"./XKyaHtl9.js";import{E as t,F as n,H as r,K as i,Q as a,St as o,U as s,V as c,dt as l,ft as u,k as d,lt as f,mt as p,ot as m,rt as h,st as g,xt as _}from"./DE1w6tlj.js";import{n as v,r as y,t as b}from"./-iwhI2Bb.js";import{t as x}from"./kjho2_Z-.js";import{t as S}from"./Bcx2fiLJ.js";var C=s(`<span class="ml-auto text-xs"> <span class="sr-only">unread</span></span>`),w=s(` <!>`,1),T=s(`<nav aria-label="Mail" class="flex w-64 flex-col gap-0.5"></nav>`);function E(e){let r=[{name:`Inbox`,icon:x,unread:12},{name:`Starred`,icon:y,unread:0},{name:`Sent`,icon:S,unread:0}],i=u(`Inbox`);var s=T();t(s,21,()=>r,e=>e.name,(e,t)=>{{let r=p(()=>a(t).name.toLowerCase()),s=p(()=>a(i)===a(t).name);b(e,{get href(){return`#${a(r)??``}`},get icon(){return a(t).icon},get current(){return a(s)},onclick:e=>{e.preventDefault(),l(i,a(t).name,!0)},children:(e,r)=>{_();var i=w(),s=g(i),l=f(s),u=e=>{var r=C(),i=m(r);_(),o(r),h(()=>n(i,`${a(t).unread??``} `)),c(e,r)};d(l,e=>{a(t).unread&&e(u)}),h(()=>n(s,`${a(t).name??``} `)),c(e,i)},$$slots:{default:!0}})}}),o(s),c(e,s)}var D=s(`<nav aria-label="Settings" class="flex w-56 flex-col"></nav>`);function O(e){let s=[{label:`Workspace`,items:[`Overview`,`Projects`,`Members`]},{label:`Account`,items:[`Profile`,`Billing`]}],d=u(`Projects`);var f=D();t(f,21,()=>s,e=>e.label,(e,o)=>{v(e,{get label(){return a(o).label},children:(e,s)=>{var u=r(),f=g(u);t(f,16,()=>a(o).items,e=>e,(e,t)=>{{let r=p(()=>t.toLowerCase()),o=p(()=>a(d)===t);b(e,{get href(){return`#${a(r)??``}`},get current(){return a(o)},size:`sm`,onclick:e=>{e.preventDefault(),l(d,t,!0)},children:(e,r)=>{_();var a=i();h(()=>n(a,t)),c(e,a)},$$slots:{default:!0}})}}),c(e,u)},$$slots:{default:!0}})}),o(f),c(e,f)}var k=`<script lang="ts">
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