import{n as e}from"./BLXQ4ufn.js";import{$ as b,C,D,Dt as i,Et as a,H as o,L as s,P as c,Q as l,R as u,_t as d,mt as f,pt as p,rt as m,tt as h,ut as g,z as _}from"./BfAz6tnD.js";import{n,r,t}from"./KXibVaQ6.js";import{t as x}from"./BXvq_lwp.js";import{t as S}from"./sOYGKpdm.js";var v=_(`<span class="ml-auto text-xs"> <span class="sr-only">unread</span></span>`),w=_(` <!>`,1),T=_(`<nav aria-label="Mail" class="flex w-64 flex-col gap-0.5"></nav>`),E=_(`<nav aria-label="Settings" class="flex w-56 flex-col"></nav>`),y=e({docs:()=>O}),O={intro:"Nav items are the links in a navigation list, like a sidebar or a [Drawer](/drawer). The current page gets a filled indicator. `NavGroup` labels a group of them.",examples:[{title:`Groups`,description:"`NavGroup` puts a label above related items and names the group for screen readers.",source:`<script lang="ts">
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
`,component:function(e){let D=[{label:`Workspace`,items:[`Overview`,`Projects`,`Members`]},{label:`Account`,items:[`Profile`,`Billing`]}],l=f(`Projects`);var h=E();C(h,21,()=>D,e=>e.label,(e,D)=>{n(e,{get label(){return m(D).label},children:(e,i)=>{var f=u(),h=b(f);C(h,16,()=>m(D).items,e=>e,(e,b)=>{{let C=d(()=>b.toLowerCase()),D=d(()=>m(l)===b);t(e,{get href(){return`#${m(C)??``}`},get current(){return m(D)},size:`sm`,onclick:e=>{e.preventDefault(),p(l,b,!0)},children:(e,C)=>{a();var D=o();g(()=>c(D,b)),s(e,D)},$$slots:{default:!0}})}}),s(e,f)},$$slots:{default:!0}})}),i(h),s(e,h)}},{title:`Counts`,description:"Children can hold more than a label. Push a count to the end with `ml-auto`, and add visually hidden text so it reads as more than a number.",source:`<script lang="ts">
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
`,component:function(e){let o=[{name:`Inbox`,icon:x,unread:12},{name:`Starred`,icon:r,unread:0},{name:`Sent`,icon:S,unread:0}],u=f(`Inbox`);var _=T();C(_,21,()=>o,e=>e.name,(e,C)=>{{let o=d(()=>m(C).name.toLowerCase()),f=d(()=>m(u)===m(C).name);t(e,{get href(){return`#${m(o)??``}`},get icon(){return m(C).icon},get current(){return m(f)},onclick:e=>{e.preventDefault(),p(u,m(C).name,!0)},children:(e,o)=>{a();var u=w(),d=b(u),f=h(d),p=e=>{var b=v(),D=l(b);a(),i(b),g(()=>c(D,`${m(C).unread??``} `)),s(e,b)};D(f,e=>{m(C).unread&&e(p)}),g(()=>c(d,`${m(C).name??``} `)),s(e,u)},$$slots:{default:!0}})}}),i(_),s(e,_)}}],accessibility:["Put nav items in a `<nav>` with an `aria-label`, so screen readers list it as a navigation landmark.",'The current item gets `aria-current="page"`, which screen readers announce, as well as the filled indicator.',"A `NavGroup` is a `group` named by its label. Icons are decorative."],api:[{name:`NavItem`,rows:[{name:`href`,type:`string`,description:`Where the item links.`},{name:`current`,type:`boolean`,default:`false`,description:`Whether the item is the current page. In SvelteKit, compare href with page.url.pathname.`},{name:`icon`,type:`LucideIcon`,description:`An icon before the label.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"lg"`,description:`The item's height, from the shared size scale.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`The corner radius of the indicator.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<a>`."},{name:`children`,type:`Snippet`,description:`The label, and anything after it.`}],note:"Other attributes pass through to the `<a>`."},{name:`NavGroup`,rows:[{name:`label`,type:`string`,description:`The group's label.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The group's `<div>`."},{name:`children`,type:`Snippet`,description:`The group's nav items.`}]}]};export{y as n,O as t};