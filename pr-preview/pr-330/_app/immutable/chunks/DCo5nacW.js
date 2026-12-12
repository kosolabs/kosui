import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as r,F as i,H as a,R as o,S as s,Tt as c,U as l,bt as u,dt as d,et as f,gt as p,it as m,mt as h,n as g,nt as _,p as v,pt as y,r as b,rt as x,tt as S,w as C,yt as w,z as T}from"./CC0BzYSy.js";import{a as E,n as D}from"./CDQAB5om.js";import{t as O}from"./BzIQe3Ip.js";import{n as k,t as A}from"./DWxw_Gv1.js";import{t as j}from"./GrGiChdR.js";import{t as M}from"./CxV9y8Yx.js";import{t as N}from"./CwQGcVOQ.js";import{t as P}from"./CtI_laiQ.js";import{t as F}from"./DFNWtSQI.js";import{t as I}from"./Rinuz2tx.js";var L={name:`bell`,size:24,node:[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`}]]};L.node;var R=new Set([`$$slots`,`$$events`,`$$legacy`]);function z(e,t){let n=g(t,R);j(e,b(()=>n,{get icon(){return L}}))}var B={name:`columns-3`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`}],[`path`,{d:`M9 3v18`}],[`path`,{d:`M15 3v18`}]],aliases:[`panels-left-right`]};B.node;var ee=new Set([`$$slots`,`$$events`,`$$legacy`]);function V(e,t){let n=g(t,ee);j(e,b(()=>n,{get icon(){return B}}))}var H={name:`wifi`,size:24,node:[[`path`,{d:`M12 20h.01`}],[`path`,{d:`M2 8.82a15 15 0 0 1 20 0`}],[`path`,{d:`M5 12.859a10 10 0 0 1 14 0`}],[`path`,{d:`M8.5 16.429a5 5 0 0 1 7 0`}]]};H.node;var U=new Set([`$$slots`,`$$events`,`$$legacy`]);function W(e,t){let n=g(t,U);j(e,b(()=>n,{get icon(){return H}}))}var G=n(`<label class="block"> </label>`),K=n(`<div class="flex flex-col items-center gap-3"><!> <!> <p class="text-sm" aria-live="polite"> </p></div>`);function q(e,n){let s=a();u(n,!0);let g=h(!1),b=h(void 0),j=x([{key:`name`,name:`Name`,shown:!0},{key:`modified`,name:`Date modified`,shown:!0},{key:`size`,name:`Size`,shown:!0},{key:`kind`,name:`Kind`,shown:!1},{key:`tags`,name:`Tags`,shown:!1}]),M=p(()=>j.filter(e=>e.shown).map(e=>e.name).join(`, `)||`None`);function N(e,t){j.splice(t,0,...j.splice(e,1))}var P=K(),F=t(P);D(F,{get icon(){return V},get"aria-expanded"(){return m(g)},get"aria-controls"(){return`${s}-panel`},onclick:()=>y(g,!m(g)),get el(){return m(b)},set el(e){y(b,e,!0)},children:(e,t)=>{c();var n=l(`Columns`);o(e,n)},$$slots:{default:!0}});var I=_(F,2);E(I,{get anchorEl(){return m(b)},get id(){return`${s}-panel`},placement:`bottom`,role:`dialog`,"aria-label":`Columns`,class:`m3-menu w-64 p-0`,get open(){return m(g)},set open(e){y(g,e,!0)},children:(e,t)=>{k(e,{"aria-label":`Columns`,onReorder:N,children:(e,t)=>{var n=T(),r=f(n);C(r,17,()=>j,e=>e.key,(e,t,n)=>{A(e,{get reorderable(){return m(t).shown},leading:e=>{O(e,{get id(){return`${s}-${m(t).key??``}`},get checked(){return m(t).shown},set checked(e){m(t).shown=e}})},children:(e,n)=>{var r=G(),a=S(r,!0);d(()=>{v(r,`for`,`${s}-${m(t).key??``}`),i(a,m(t).name)}),o(e,r)},$$slots:{leading:!0,default:!0}})}),o(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}});var L=_(I,2),R=S(L);r(P),d(()=>i(R,`Columns: ${m(M)??``}`)),o(e,P),w()}var J=n(`<!> <!>`,1),Y=n(`<li class="p-4 text-sm text-m3-on-surface-variant">No pieces left.</li>`);function X(e){let t=h(x([{id:`1`,title:`Clair de lune`,composer:`Claude Debussy`},{id:`2`,title:`Gymnopédie No. 1`,composer:`Erik Satie`},{id:`3`,title:`Spiegel im Spiegel`,composer:`Arvo Pärt`}]));function n(e){y(t,m(t).filter(t=>t.id!==e),!0)}k(e,{"aria-label":`Pieces`,class:`w-full max-w-md divide-y overflow-hidden rounded-md border py-0`,children:(e,r)=>{var a=T(),s=f(a);C(s,17,()=>m(t),e=>e.id,(e,t)=>{A(e,{get href(){return`#piece-${m(t).id??``}`},get supporting(){return m(t).composer},trailing:e=>{var r=J(),i=f(r);D(i,{variant:`plain`,get icon(){return M},get"aria-label"(){return`Rename ${m(t).title??``}`}});var a=_(i,2);D(a,{variant:`plain`,get icon(){return N},get"aria-label"(){return`Delete ${m(t).title??``}`},onclick:()=>n(m(t).id)}),o(e,r)},children:(e,n)=>{c();var r=l();d(()=>i(r,m(t).title)),o(e,r)},$$slots:{trailing:!0,default:!0}})},e=>{var t=Y();o(e,t)}),o(e,a)},$$slots:{default:!0}})}function Z(e,t){u(t,!0);let n=[{name:`Ada Lovelace`,email:`ada@example.com`,role:`Owner`},{name:`Grace Hopper`,email:`grace@example.com`,role:`Editor`},{name:`Alan Turing`,email:`alan@example.com`,role:`Viewer`}],r=e=>e.split(` `).map(e=>e[0]).join(``);k(e,{"aria-label":`Members`,class:`w-full max-w-sm`,children:(e,t)=>{var a=T(),s=f(a);C(s,17,()=>n,e=>e.email,(e,t)=>{A(e,{get supporting(){return m(t).email},leading:e=>{P(e,{size:`md`,children:(e,n)=>{c();var a=l();d(e=>i(a,e),[()=>r(m(t).name)]),o(e,a)},$$slots:{default:!0}})},trailing:e=>{c();var n=l();d(()=>i(n,m(t).role)),o(e,n)},children:(e,n)=>{c();var r=l();d(()=>i(r,m(t).name)),o(e,r)},$$slots:{leading:!0,trailing:!0,default:!0}})}),o(e,a)},$$slots:{default:!0}}),w()}var Q=n(`<span> </span>`);function te(e){let t=a(),n=x([{key:`wifi`,name:`Wi-Fi`,detail:`Home network`,icon:W,on:!0},{key:`notifications`,name:`Notifications`,detail:`Sounds and banners`,icon:z,on:!1},{key:`dark`,name:`Dark theme`,detail:`After sunset`,icon:I,on:!1}]);k(e,{"aria-label":`Settings`,class:`w-full max-w-sm divide-y`,children:(e,r)=>{var a=T(),c=f(a);C(c,17,()=>n,e=>e.key,(e,n,r)=>{A(e,{get supporting(){return m(n).detail},leading:e=>{var t=T(),r=f(t);s(r,()=>m(n).icon,(e,t)=>{t(e,{})}),o(e,t)},trailing:e=>{F(e,{get"aria-labelledby"(){return`${t}-${m(n).key??``}`},get checked(){return m(n).on},set checked(e){m(n).on=e}})},children:(e,r)=>{var a=Q(),s=S(a,!0);d(()=>{v(a,`id`,`${t}-${m(n).key??``}`),i(s,m(n).name)}),o(e,a)},$$slots:{leading:!0,trailing:!0,default:!0}})}),o(e,a)},$$slots:{default:!0}})}var ne=`<script lang="ts">
  import { Button, Checkbox, List, ListItem, Popover } from "#lib/index.js";
  import { Columns3 } from "@lucide/svelte";

  const id = $props.id();
  let open = $state(false);
  let anchorEl: HTMLElement | undefined = $state();
  let columns = $state([
    { key: "name", name: "Name", shown: true },
    { key: "modified", name: "Date modified", shown: true },
    { key: "size", name: "Size", shown: true },
    { key: "kind", name: "Kind", shown: false },
    { key: "tags", name: "Tags", shown: false },
  ]);

  const shown = $derived(
    columns
      .filter((column) => column.shown)
      .map((column) => column.name)
      .join(", ") || "None",
  );

  function reorder(from: number, to: number) {
    columns.splice(to, 0, ...columns.splice(from, 1));
  }
<\/script>

<div class="flex flex-col items-center gap-3">
  <Button
    bind:el={anchorEl}
    icon={Columns3}
    aria-expanded={open}
    aria-controls="{id}-panel"
    onclick={() => (open = !open)}
  >
    Columns
  </Button>
  <Popover
    bind:open
    {anchorEl}
    id="{id}-panel"
    placement="bottom"
    role="dialog"
    aria-label="Columns"
    class="m3-menu w-64 p-0"
  >
    <List aria-label="Columns" onReorder={reorder}>
      {#each columns as column (column.key)}
        <ListItem reorderable={column.shown}>
          {#snippet leading()}
            <Checkbox id="{id}-{column.key}" bind:checked={column.shown} />
          {/snippet}
          <label for="{id}-{column.key}" class="block">{column.name}</label>
        </ListItem>
      {/each}
    </List>
  </Popover>
  <p class="text-sm" aria-live="polite">Columns: {shown}</p>
</div>
`,re=`<script lang="ts">
  import { Button, List, ListItem } from "#lib/index.js";
  import { Pencil, Trash2 } from "@lucide/svelte";

  let pieces = $state([
    { id: "1", title: "Clair de lune", composer: "Claude Debussy" },
    { id: "2", title: "Gymnopédie No. 1", composer: "Erik Satie" },
    { id: "3", title: "Spiegel im Spiegel", composer: "Arvo Pärt" },
  ]);

  function remove(id: string) {
    pieces = pieces.filter((piece) => piece.id !== id);
  }
<\/script>

<List
  aria-label="Pieces"
  class="w-full max-w-md divide-y overflow-hidden rounded-md border py-0"
>
  {#each pieces as piece (piece.id)}
    <ListItem href="#piece-{piece.id}" supporting={piece.composer}>
      {piece.title}
      {#snippet trailing()}
        <Button
          variant="plain"
          icon={Pencil}
          aria-label="Rename {piece.title}"
        />
        <Button
          variant="plain"
          icon={Trash2}
          aria-label="Delete {piece.title}"
          onclick={() => remove(piece.id)}
        />
      {/snippet}
    </ListItem>
  {:else}
    <li class="p-4 text-sm text-m3-on-surface-variant">No pieces left.</li>
  {/each}
</List>
`,ie=`<script lang="ts">
  import { Avatar, List, ListItem } from "#lib/index.js";

  const PEOPLE = [
    { name: "Ada Lovelace", email: "ada@example.com", role: "Owner" },
    { name: "Grace Hopper", email: "grace@example.com", role: "Editor" },
    { name: "Alan Turing", email: "alan@example.com", role: "Viewer" },
  ];

  const initials = (name: string) =>
    name
      .split(" ")
      .map((word) => word[0])
      .join("");
<\/script>

<List aria-label="Members" class="w-full max-w-sm">
  {#each PEOPLE as person (person.email)}
    <ListItem supporting={person.email}>
      {#snippet leading()}
        <Avatar size="md">{initials(person.name)}</Avatar>
      {/snippet}
      {person.name}
      {#snippet trailing()}{person.role}{/snippet}
    </ListItem>
  {/each}
</List>
`,ae=`<script lang="ts">
  import { List, ListItem, Switch } from "#lib/index.js";
  import { Bell, Moon, Wifi } from "@lucide/svelte";

  const id = $props.id();
  let settings = $state([
    {
      key: "wifi",
      name: "Wi-Fi",
      detail: "Home network",
      icon: Wifi,
      on: true,
    },
    {
      key: "notifications",
      name: "Notifications",
      detail: "Sounds and banners",
      icon: Bell,
      on: false,
    },
    {
      key: "dark",
      name: "Dark theme",
      detail: "After sunset",
      icon: Moon,
      on: false,
    },
  ]);
<\/script>

<List aria-label="Settings" class="w-full max-w-sm divide-y">
  {#each settings as setting (setting.key)}
    <ListItem supporting={setting.detail}>
      {#snippet leading()}<setting.icon />{/snippet}
      <span id="{id}-{setting.key}">{setting.name}</span>
      {#snippet trailing()}
        <Switch
          bind:checked={setting.on}
          aria-labelledby="{id}-{setting.key}"
        />
      {/snippet}
    </ListItem>
  {/each}
</List>
`,oe=e({docs:()=>$}),$={intro:"A list shows rows of related items, like files, people or settings. It's Material 3's list: each `ListItem` has a headline, optional supporting text under it, and content before and after, like an icon, an [Avatar](/avatar), a button or a [Switch](/switch). A row with an `href` is a link, and a `reorderable` row can be dragged into a new place.",examples:[{title:`Links with actions`,description:'With `href`, the headline, supporting text and leading content are one link. Trailing content stays outside the link, so it can hold buttons; name each after its row, like "Delete Clair de lune". Draw lines between rows with `divide-y` on the list.',source:re,component:X},{title:`People`,description:`Leading content sits before the text, like an avatar. Trailing content can be text too, like a role.`,source:ie,component:Z},{title:`Settings`,description:"A control in a row needs a name. Here each switch is named by its row's headline with `aria-labelledby`.",source:ae,component:te},{title:`Choosing and ordering`,description:'A `reorderable` row has a handle at its end, or at its start with `handle="leading"` on the list. Drag it with a finger, a pen or a mouse, or focus it and press the up and down arrows. The list calls `onReorder` with the row\'s index before and after the move, and you move the item in your array. Render the rows with a keyed `{#each}`, so each row keeps its handle focused as it moves. Here only the shown columns can be moved, and the list sits in a [Popover](/popover), which stays open while you drag.',source:ne,component:q}],accessibility:['List renders a native `<ul>` with `role="list"`, which Safari otherwise drops from a list without bullets. Screen readers announce how many items it has. Name it with `aria-label` when there\'s more than one list on the page.',"Each `ListItem` is an `<li>`. With `href`, its headline, supporting text and leading content are one `<a>`, so the link's name is the headline and supporting text.",`Trailing content isn't part of the link, so buttons and switches there are reached with Tab after it, and never nested inside it.`,`Icons in leading content are decorative; the headline names the row.`,`A \`reorderable\` row's handle is a button named "Move" and the row's headline, like "Move Size". It comes first or last in the row's tab order, depending on the list's \`handle\`. The up and down arrows move the row one place, and the list announces where it went, like "Size moved to position 1 of 5".`,`Dragging uses the browser's own drag and drop, so it works with a mouse, a finger or Apple Pencil. On a touchscreen, press and hold the handle to pick the row up.`],api:[{name:`List`,rows:[{name:`children`,type:`Snippet`,description:"The list's `ListItem`s."},{name:`onReorder`,type:`(from: number, to: number) => void`,description:"Called when a `reorderable` row is dragged or moved with the arrow keys. `from` and `to` are the row's index among the list's rows before and after the move: move the item with `items.splice(to, 0, ...items.splice(from, 1))`."},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<ul>`."},{name:`class`,type:`ClassValue`,description:"Classes for the list, like `divide-y` for lines between rows. Your classes override the list's."},{name:`handle`,type:`"leading" | "trailing"`,default:`"trailing"`,description:"Which end of a `reorderable` row its handle sits at: before the leading content, or after the trailing content. A leading handle sits outside a row's link, like trailing content."}],note:"Every other attribute, event handler and attachment passes through to the `<ul>`."},{name:`ListItem`,rows:[{name:`children`,type:`Snippet`,description:`The headline.`},{name:`supporting`,type:`string | Snippet`,description:`Text under the headline, like a date or an email.`},{name:`leading`,type:`Snippet`,description:`Content before the text, like an icon or an avatar.`},{name:`trailing`,type:`Snippet`,description:`Content after the text, like a count, a button or a switch. It isn't part of the link.`},{name:`href`,type:`string`,description:`Makes the headline, supporting text and leading content a link.`},{name:`reorderable`,type:`boolean`,default:`false`,description:"Adds a handle at the end of the row the list's `handle` picks, which moves the row by dragging or with the up and down arrows. The list's `onReorder` does the move."},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<li>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<li>`. Your classes override the item's."}],note:"Every other attribute, event handler and attachment passes through to the `<li>`."}]};export{z as i,oe as n,V as r,$ as t};