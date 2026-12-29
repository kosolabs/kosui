import{n as e}from"./BLXQ4ufn.js";import{$ as t,C as n,Et as r,H as i,L as a,O as o,P as s,Q as c,R as l,Tt as u,gt as d,mt as f,pt as p,rt as m,tt as h,ut as g,z as _}from"./ItJrAwJh.js";import{n as v,r as y,t as b}from"./DR8ubej9.js";import{t as x}from"./DUQCn3Id.js";import{t as S}from"./Dr1ipxWw.js";var C=_(`<span class="ml-auto text-xs"> <span class="sr-only">unread</span></span>`),w=_(` <!>`,1),T=_(`<nav aria-label="Mail" class="flex w-64 flex-col gap-0.5"></nav>`),E=_(`<nav aria-label="Settings" class="flex w-56 flex-col"></nav>`),D=e({docs:()=>O}),O={intro:"Nav items are the links in a navigation list, like a sidebar or a [Drawer](/drawer). The current page gets a filled indicator. `NavGroup` labels a group of them.",examples:[{title:`Groups`,description:"`NavGroup` puts a label above related items and names the group for screen readers.",source:`<script lang="ts">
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
`,component:function(e){let o=[{label:`Workspace`,items:[`Overview`,`Projects`,`Members`]},{label:`Account`,items:[`Profile`,`Billing`]}],c=f(`Projects`);var h=E();n(h,21,()=>o,e=>e.label,(e,r)=>{v(e,{get label(){return m(r).label},children:(e,o)=>{var f=l(),h=t(f);n(h,16,()=>m(r).items,e=>e,(e,t)=>{{let n=d(()=>t.toLowerCase()),r=d(()=>m(c)===t);b(e,{get href(){return`#${m(n)??``}`},get current(){return m(r)},size:`sm`,onclick:e=>{e.preventDefault(),p(c,t,!0)},children:(e,n)=>{u();var r=i();g(()=>s(r,t)),a(e,r)},$$slots:{default:!0}})}}),a(e,f)},$$slots:{default:!0}})}),r(h),a(e,h)}},{title:`Counts`,description:"Children can hold more than a label. Push a count to the end with `ml-auto`, and add visually hidden text so it reads as more than a number.",source:`<script lang="ts">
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
`,component:function(e){let i=[{name:`Inbox`,icon:x,unread:12},{name:`Starred`,icon:y,unread:0},{name:`Sent`,icon:S,unread:0}],l=f(`Inbox`);var _=T();n(_,21,()=>i,e=>e.name,(e,n)=>{{let i=d(()=>m(n).name.toLowerCase()),f=d(()=>m(l)===m(n).name);b(e,{get href(){return`#${m(i)??``}`},get icon(){return m(n).icon},get current(){return m(f)},onclick:e=>{e.preventDefault(),p(l,m(n).name,!0)},children:(e,i)=>{u();var l=w(),d=t(l),f=h(d),p=e=>{var t=C(),i=c(t);u(),r(t),g(()=>s(i,`${m(n).unread??``} `)),a(e,t)};o(f,e=>{m(n).unread&&e(p)}),g(()=>s(d,`${m(n).name??``} `)),a(e,l)},$$slots:{default:!0}})}}),r(_),a(e,_)}}],accessibility:["Put nav items in a `<nav>` with an `aria-label`, so screen readers list it as a navigation landmark.",'The current item gets `aria-current="page"`, which screen readers announce, as well as the filled indicator.',"A `NavGroup` is a `group` named by its label. Icons are decorative."],api:[{name:`NavItem`,rows:[{name:`href`,type:`string`,description:`Where the item links.`},{name:`current`,type:`boolean`,default:`false`,description:`Whether the item is the current page. In SvelteKit, compare href with page.url.pathname.`},{name:`icon`,type:`LucideIcon`,description:`An icon before the label.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"lg"`,description:`The item's height, from the shared size scale.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`The corner radius of the indicator.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<a>`."},{name:`children`,type:`Snippet`,description:`The label, and anything after it.`}],note:"Other attributes pass through to the `<a>`."},{name:`NavGroup`,rows:[{name:`label`,type:`string`,description:`The group's label.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The group's `<div>`."},{name:`children`,type:`Snippet`,description:`The group's nav items.`}]}]};export{D as n,O as t};