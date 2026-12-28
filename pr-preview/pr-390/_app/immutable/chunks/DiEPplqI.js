import{n as e}from"./BLXQ4ufn.js";import{$ as b,Dt as v,Et as y,H as i,L as a,O,P as s,Q as c,R as l,_t as u,mt as d,pt as f,rt as p,tt as m,ut as h,w,z as _}from"./Cbzvd-rd.js";import{n,r,t}from"./BaAi832j.js";import{t as x}from"./DriK7Coo.js";import{t as S}from"./_aonLugg.js";var C=_(`<span class="ml-auto text-xs"> <span class="sr-only">unread</span></span>`),g=_(` <!>`,1),T=_(`<nav aria-label="Mail" class="flex w-64 flex-col gap-0.5"></nav>`),E=_(`<nav aria-label="Settings" class="flex w-56 flex-col"></nav>`),D=e({docs:()=>o}),o={intro:"Nav items are the links in a navigation list, like a sidebar or a [Drawer](/drawer). The current page gets a filled indicator. `NavGroup` labels a group of them.",examples:[{title:`Groups`,description:"`NavGroup` puts a label above related items and names the group for screen readers.",source:`<script lang="ts">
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
`,component:function(e){let O=[{label:`Workspace`,items:[`Overview`,`Projects`,`Members`]},{label:`Account`,items:[`Profile`,`Billing`]}],c=d(`Projects`);var m=E();w(m,21,()=>O,e=>e.label,(e,v)=>{n(e,{get label(){return p(v).label},children:(e,O)=>{var d=l(),m=b(d);w(m,16,()=>p(v).items,e=>e,(e,b)=>{{let v=u(()=>b.toLowerCase()),O=u(()=>p(c)===b);t(e,{get href(){return`#${p(v)??``}`},get current(){return p(O)},size:`sm`,onclick:e=>{e.preventDefault(),f(c,b,!0)},children:(e,v)=>{y();var O=i();h(()=>s(O,b)),a(e,O)},$$slots:{default:!0}})}}),a(e,d)},$$slots:{default:!0}})}),v(m),a(e,m)}},{title:`Counts`,description:"Children can hold more than a label. Push a count to the end with `ml-auto`, and add visually hidden text so it reads as more than a number.",source:`<script lang="ts">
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
`,component:function(e){let i=[{name:`Inbox`,icon:x,unread:12},{name:`Starred`,icon:r,unread:0},{name:`Sent`,icon:S,unread:0}],l=d(`Inbox`);var _=T();w(_,21,()=>i,e=>e.name,(e,i)=>{{let d=u(()=>p(i).name.toLowerCase()),w=u(()=>p(l)===p(i).name);t(e,{get href(){return`#${p(d)??``}`},get icon(){return p(i).icon},get current(){return p(w)},onclick:e=>{e.preventDefault(),f(l,p(i).name,!0)},children:(e,l)=>{y();var u=g(),d=b(u),f=m(d),w=e=>{var b=C(),O=c(b);y(),v(b),h(()=>s(O,`${p(i).unread??``} `)),a(e,b)};O(f,e=>{p(i).unread&&e(w)}),h(()=>s(d,`${p(i).name??``} `)),a(e,u)},$$slots:{default:!0}})}}),v(_),a(e,_)}}],accessibility:["Put nav items in a `<nav>` with an `aria-label`, so screen readers list it as a navigation landmark.",'The current item gets `aria-current="page"`, which screen readers announce, as well as the filled indicator.',"A `NavGroup` is a `group` named by its label. Icons are decorative."],api:[{name:`NavItem`,rows:[{name:`href`,type:`string`,description:`Where the item links.`},{name:`current`,type:`boolean`,default:`false`,description:`Whether the item is the current page. In SvelteKit, compare href with page.url.pathname.`},{name:`icon`,type:`LucideIcon`,description:`An icon before the label.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"lg"`,description:`The item's height, from the shared size scale.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`The corner radius of the indicator.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<a>`."},{name:`children`,type:`Snippet`,description:`The label, and anything after it.`}],note:"Other attributes pass through to the `<a>`."},{name:`NavGroup`,rows:[{name:`label`,type:`string`,description:`The group's label.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The group's `<div>`."},{name:`children`,type:`Snippet`,description:`The group's nav items.`}]}]};export{D as n,o as t};