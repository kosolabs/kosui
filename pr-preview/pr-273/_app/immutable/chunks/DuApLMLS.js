import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,O as i,P as a,T as o,V as s,Z as c,at as l,bt as u,ct as d,dt as f,nt as p,ot as m,pt as h,ut as g,xt as _}from"./CLlS_O9K.js";import{n as v,r as y,t as b}from"./BdO-_Bjc.js";import{t as x}from"./Bw7r22Tb.js";import{t as S}from"./Bl5WtqL2.js";var C=r(`<span class="ml-auto text-xs"> <span class="sr-only">unread</span></span>`),w=r(` <!>`,1),T=r(`<nav aria-label="Mail" class="flex w-64 flex-col gap-0.5"></nav>`);function E(e){let n=[{name:`Inbox`,icon:x,unread:12},{name:`Starred`,icon:y,unread:0},{name:`Sent`,icon:S,unread:0}],r=f(`Inbox`);var s=T();o(s,21,()=>n,e=>e.name,(e,n)=>{{let o=h(()=>c(n).name.toLowerCase()),s=h(()=>c(r)===c(n).name);b(e,{get href(){return`#${c(o)??``}`},get icon(){return c(n).icon},get current(){return c(s)},onclick:e=>{e.preventDefault(),g(r,c(n).name,!0)},children:(e,r)=>{u();var o=w(),s=m(o),f=d(s),h=e=>{var r=C(),i=l(r);u(),_(r),p(()=>a(i,`${c(n).unread??``} `)),t(e,r)};i(f,e=>{c(n).unread&&e(h)}),p(()=>a(s,`${c(n).name??``} `)),t(e,o)},$$slots:{default:!0}})}}),_(s),t(e,s)}var D=r(`<nav aria-label="Settings" class="flex w-56 flex-col"></nav>`);function O(e){let r=[{label:`Workspace`,items:[`Overview`,`Projects`,`Members`]},{label:`Account`,items:[`Profile`,`Billing`]}],i=f(`Projects`);var l=D();o(l,21,()=>r,e=>e.label,(e,r)=>{v(e,{get label(){return c(r).label},children:(e,l)=>{var d=s(),f=m(d);o(f,16,()=>c(r).items,e=>e,(e,r)=>{{let o=h(()=>r.toLowerCase()),s=h(()=>c(i)===r);b(e,{get href(){return`#${c(o)??``}`},get current(){return c(s)},size:`sm`,onclick:e=>{e.preventDefault(),g(i,r,!0)},children:(e,i)=>{u();var o=n();p(()=>a(o,r)),t(e,o)},$$slots:{default:!0}})}}),t(e,d)},$$slots:{default:!0}})}),_(l),t(e,l)}var k=`<script lang="ts">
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