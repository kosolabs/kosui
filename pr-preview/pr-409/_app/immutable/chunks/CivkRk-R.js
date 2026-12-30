import{n as e}from"./BLXQ4ufn.js";import{$ as b,B as v,C,D,Ot as a,P as o,R as s,U as c,dt as l,et as u,ht as d,it as f,kt as p,mt as m,nt as h,vt as g,z as _}from"./DJf6i8BK.js";import{n,r,t}from"./3lJVi32m.js";import{t as x}from"./Qq2R-SM-.js";import{t as S}from"./DnLzbdjK.js";var y=v(`<span class="ml-auto text-xs"> <span class="sr-only">unread</span></span>`),w=v(` <!>`,1),T=v(`<nav aria-label="Mail" class="flex w-64 flex-col gap-0.5"></nav>`),E=v(`<nav aria-label="Settings" class="flex w-56 flex-col"></nav>`),i=e({docs:()=>O}),O={intro:"Nav items are the links in a navigation list, like a sidebar or a [Drawer](/drawer). The current page gets a filled indicator. `NavGroup` labels a group of them.",examples:[{title:`Groups`,description:"`NavGroup` puts a label above related items and names the group for screen readers.",source:`<script lang="ts">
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
`,component:function(e){let b=[{label:`Workspace`,items:[`Overview`,`Projects`,`Members`]},{label:`Account`,items:[`Profile`,`Billing`]}],v=d(`Projects`);var D=E();C(D,21,()=>b,e=>e.label,(e,b)=>{n(e,{get label(){return f(b).label},children:(e,D)=>{var d=_(),p=u(d);C(p,16,()=>f(b).items,e=>e,(e,b)=>{{let C=g(()=>b.toLowerCase()),D=g(()=>f(v)===b);t(e,{get href(){return`#${f(C)??``}`},get current(){return f(D)},size:`sm`,onclick:e=>{e.preventDefault(),m(v,b,!0)},children:(e,v)=>{a();var C=c();l(()=>o(C,b)),s(e,C)},$$slots:{default:!0}})}}),s(e,d)},$$slots:{default:!0}})}),p(D),s(e,D)}},{title:`Counts`,description:"Children can hold more than a label. Push a count to the end with `ml-auto`, and add visually hidden text so it reads as more than a number.",source:`<script lang="ts">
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
`,component:function(e){let v=[{name:`Inbox`,icon:x,unread:12},{name:`Starred`,icon:r,unread:0},{name:`Sent`,icon:S,unread:0}],c=d(`Inbox`);var _=T();C(_,21,()=>v,e=>e.name,(e,v)=>{{let C=g(()=>f(v).name.toLowerCase()),d=g(()=>f(c)===f(v).name);t(e,{get href(){return`#${f(C)??``}`},get icon(){return f(v).icon},get current(){return f(d)},onclick:e=>{e.preventDefault(),m(c,f(v).name,!0)},children:(e,C)=>{a();var c=w(),d=u(c),m=h(d),g=e=>{var C=y(),D=b(C);a(),p(C),l(()=>o(D,`${f(v).unread??``} `)),s(e,C)};D(m,e=>{f(v).unread&&e(g)}),l(()=>o(d,`${f(v).name??``} `)),s(e,c)},$$slots:{default:!0}})}}),p(_),s(e,_)}}],accessibility:["Put nav items in a `<nav>` with an `aria-label`, so screen readers list it as a navigation landmark.",'The current item gets `aria-current="page"`, which screen readers announce, as well as the filled indicator.',"A `NavGroup` is a `group` named by its label. Icons are decorative."],api:[{name:`NavItem`,rows:[{name:`href`,type:`string`,description:`Where the item links.`},{name:`current`,type:`boolean`,default:`false`,description:`Whether the item is the current page. In SvelteKit, compare href with page.url.pathname.`},{name:`icon`,type:`LucideIcon`,description:`An icon before the label.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"lg"`,description:`The item's height, from the shared size scale.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`The corner radius of the indicator.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<a>`."},{name:`children`,type:`Snippet`,description:`The label, and anything after it.`}],note:"Other attributes pass through to the `<a>`."},{name:`NavGroup`,rows:[{name:`label`,type:`string`,description:`The group's label.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The group's `<div>`."},{name:`children`,type:`Snippet`,description:`The group's nav items.`}]}]};export{i as n,O as t};