import{n as e}from"./BLXQ4ufn.js";import{C,D,Et as y,I as i,L as a,N as o,Q as s,R as c,Tt as l,V as u,Z as d,et as f,ft as p,gt as m,lt as h,nt as g,pt as _}from"./5qOUCoW0.js";import{n,r,t}from"./BGcoSNng.js";import{t as x}from"./cwOGs4H5.js";import{t as S}from"./BzMJnVbP.js";var b=c(`<span class="ml-auto text-xs"> <span class="sr-only">unread</span></span>`),w=c(` <!>`,1),T=c(`<nav aria-label="Mail" class="flex w-64 flex-col gap-0.5"></nav>`),E=c(`<nav aria-label="Settings" class="flex w-56 flex-col"></nav>`),v=e({docs:()=>O}),O={intro:"Nav items are the links in a navigation list, like a sidebar or a [Drawer](/drawer). The current page gets a filled indicator. `NavGroup` labels a group of them.",examples:[{title:`Groups`,description:"`NavGroup` puts a label above related items and names the group for screen readers.",source:`<script lang="ts">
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
`,component:function(e){let D=[{label:`Workspace`,items:[`Overview`,`Projects`,`Members`]},{label:`Account`,items:[`Profile`,`Billing`]}],c=_(`Projects`);var d=E();C(d,21,()=>D,e=>e.label,(e,D)=>{n(e,{get label(){return g(D).label},children:(e,y)=>{var d=a(),f=s(d);C(f,16,()=>g(D).items,e=>e,(e,C)=>{{let D=m(()=>C.toLowerCase()),y=m(()=>g(c)===C);t(e,{get href(){return`#${g(D)??``}`},get current(){return g(y)},size:`sm`,onclick:e=>{e.preventDefault(),p(c,C,!0)},children:(e,D)=>{l();var y=u();h(()=>o(y,C)),i(e,y)},$$slots:{default:!0}})}}),i(e,d)},$$slots:{default:!0}})}),y(d),i(e,d)}},{title:`Counts`,description:"Children can hold more than a label. Push a count to the end with `ml-auto`, and add visually hidden text so it reads as more than a number.",source:`<script lang="ts">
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
`,component:function(e){let a=[{name:`Inbox`,icon:x,unread:12},{name:`Starred`,icon:r,unread:0},{name:`Sent`,icon:S,unread:0}],c=_(`Inbox`);var u=T();C(u,21,()=>a,e=>e.name,(e,C)=>{{let a=m(()=>g(C).name.toLowerCase()),u=m(()=>g(c)===g(C).name);t(e,{get href(){return`#${g(a)??``}`},get icon(){return g(C).icon},get current(){return g(u)},onclick:e=>{e.preventDefault(),p(c,g(C).name,!0)},children:(e,a)=>{l();var c=w(),u=s(c),p=f(u),m=e=>{var D=b(),a=d(D);l(),y(D),h(()=>o(a,`${g(C).unread??``} `)),i(e,D)};D(p,e=>{g(C).unread&&e(m)}),h(()=>o(u,`${g(C).name??``} `)),i(e,c)},$$slots:{default:!0}})}}),y(u),i(e,u)}}],accessibility:["Put nav items in a `<nav>` with an `aria-label`, so screen readers list it as a navigation landmark.",'The current item gets `aria-current="page"`, which screen readers announce, as well as the filled indicator.',"A `NavGroup` is a `group` named by its label. Icons are decorative."],api:[{name:`NavItem`,rows:[{name:`href`,type:`string`,description:`Where the item links.`},{name:`current`,type:`boolean`,default:`false`,description:`Whether the item is the current page. In SvelteKit, compare href with page.url.pathname.`},{name:`icon`,type:`LucideIcon`,description:`An icon before the label.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"lg"`,description:`The item's height, from the shared size scale.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`The corner radius of the indicator.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<a>`."},{name:`children`,type:`Snippet`,description:`The label, and anything after it.`}],note:"Other attributes pass through to the `<a>`."},{name:`NavGroup`,rows:[{name:`label`,type:`string`,description:`The group's label.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The group's `<div>`."},{name:`children`,type:`Snippet`,description:`The group's nav items.`}]}]};export{v as n,O as t};