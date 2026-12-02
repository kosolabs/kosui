import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,O as i,P as a,St as o,T as s,V as c,Z as l,dt as u,ft as d,lt as f,mt as p,nt as m,ot as h,st as g,xt as _}from"./D64341MQ.js";import{n as v,r as y,t as b}from"./i9lRFHxq.js";import{t as x}from"./B7617ZSO.js";import{t as S}from"./BBhfX_hH.js";var C=r(`<span class="ml-auto text-xs"> <span class="sr-only">unread</span></span>`),w=r(` <!>`,1),T=r(`<nav aria-label="Mail" class="flex w-64 flex-col gap-0.5"></nav>`);function E(e){let n=[{name:`Inbox`,icon:x,unread:12},{name:`Starred`,icon:y,unread:0},{name:`Sent`,icon:S,unread:0}],r=d(`Inbox`);var c=T();s(c,21,()=>n,e=>e.name,(e,n)=>{{let s=p(()=>l(n).name.toLowerCase()),c=p(()=>l(r)===l(n).name);b(e,{get href(){return`#${l(s)??``}`},get icon(){return l(n).icon},get current(){return l(c)},onclick:e=>{e.preventDefault(),u(r,l(n).name,!0)},children:(e,r)=>{_();var s=w(),c=g(s),u=f(c),d=e=>{var r=C(),i=h(r);_(),o(r),m(()=>a(i,`${l(n).unread??``} `)),t(e,r)};i(u,e=>{l(n).unread&&e(d)}),m(()=>a(c,`${l(n).name??``} `)),t(e,s)},$$slots:{default:!0}})}}),o(c),t(e,c)}var D=r(`<nav aria-label="Settings" class="flex w-56 flex-col"></nav>`);function O(e){let r=[{label:`Workspace`,items:[`Overview`,`Projects`,`Members`]},{label:`Account`,items:[`Profile`,`Billing`]}],i=d(`Projects`);var f=D();s(f,21,()=>r,e=>e.label,(e,r)=>{v(e,{get label(){return l(r).label},children:(e,o)=>{var d=c(),f=g(d);s(f,16,()=>l(r).items,e=>e,(e,r)=>{{let o=p(()=>r.toLowerCase()),s=p(()=>l(i)===r);b(e,{get href(){return`#${l(o)??``}`},get current(){return l(s)},size:`sm`,onclick:e=>{e.preventDefault(),u(i,r,!0)},children:(e,i)=>{_();var o=n();m(()=>a(o,r)),t(e,o)},$$slots:{default:!0}})}}),t(e,d)},$$slots:{default:!0}})}),o(f),t(e,f)}var k=`<script lang="ts">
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