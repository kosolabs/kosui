import{n as e}from"./BLXQ4ufn.js";import{$ as t,C as n,Et as r,H as i,L as a,P as o,Q as s,R as c,Tt as l,V as u,bt as d,et as f,f as p,gt as m,mt as h,n as g,nt as _,pt as v,r as y,rt as b,tt as x,ut as S,x as C,yt as w,z as T}from"./ItJrAwJh.js";import{n as E,t as D}from"./C2DryTA0.js";import{t as O}from"./hV8Rq44d.js";import{t as k}from"./r2QD1KzZ.js";import{n as A,t as j}from"./CjXIABcE.js";import{t as M}from"./BwJAj6f6.js";import{n as N,o as P}from"./axD4XGDC.js";import{t as F}from"./Dn6hhwUN.js";import{t as I}from"./CiaU3PNX.js";import{t as L}from"./V05zcF5f.js";import{t as R}from"./0gn3n4yh.js";import{t as z}from"./D3PjQ1pQ.js";var B={name:`bell`,size:24,node:[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`}]]};B.node;var V=new Set([`$$slots`,`$$events`,`$$legacy`]);function H(e,t){let n=g(t,V);k(e,y(()=>n,{get icon(){return B}}))}var U={name:`columns-3`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`}],[`path`,{d:`M9 3v18`}],[`path`,{d:`M15 3v18`}]],aliases:[`panels-left-right`]};U.node;var W=new Set([`$$slots`,`$$events`,`$$legacy`]);function G(e,t){let n=g(t,W);k(e,y(()=>n,{get icon(){return U}}))}var K={name:`log-out`,size:24,node:[[`path`,{d:`m16 17 5-5-5-5`}],[`path`,{d:`M21 12H9`}],[`path`,{d:`M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`}]]};K.node;var q=new Set([`$$slots`,`$$events`,`$$legacy`]),J={name:`wifi`,size:24,node:[[`path`,{d:`M12 20h.01`}],[`path`,{d:`M2 8.82a15 15 0 0 1 20 0`}],[`path`,{d:`M5 12.859a10 10 0 0 1 14 0`}],[`path`,{d:`M8.5 16.429a5 5 0 0 1 7 0`}]]};J.node;var Y=new Set([`$$slots`,`$$events`,`$$legacy`]);function X(e,t){let n=g(t,Y);k(e,y(()=>n,{get icon(){return J}}))}var Z=T(`<!> <!> <!> <!>`,1),Q=T(`<div class="flex w-full max-w-md flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),ee=T(`<label class="block"> </label>`),te=T(`<div class="flex flex-col items-center gap-3"><!> <!> <p class="text-sm" aria-live="polite"> </p></div>`),ne=T(`<!> <!>`,1),re=T(`<li class="p-4 text-sm text-m3-on-surface-variant">No pieces left.</li>`),ie=T(`<span> </span>`),ae=e({docs:()=>$}),$={intro:"A list shows rows of related items, like files, people or settings. It's Material 3's list: each `ListItem` has a headline, optional supporting text under it, and content before and after, like an icon, an [Avatar](/avatar), a button or a [Switch](/switch). A row with an `href` is a link, a row with an `onclick` is a button, and a `reorderable` row can be dragged into a new place.",examples:[{title:`Links with actions`,description:'With `href`, the headline, supporting text and leading content are one link. Trailing content stays outside the link, so it can hold buttons; name each after its row, like "Delete Clair de lune". Draw lines between rows with `divide-y` on the list.',source:`<script lang="ts">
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
`,component:function(e){let r=h(_([{id:`1`,title:`Clair de lune`,composer:`Claude Debussy`},{id:`2`,title:`Gymnopédie No. 1`,composer:`Erik Satie`},{id:`3`,title:`Spiegel im Spiegel`,composer:`Arvo Pärt`}]));E(e,{"aria-label":`Pieces`,class:`w-full max-w-md divide-y overflow-hidden rounded-md border py-0`,children:(e,s)=>{var u=c(),d=t(u);n(d,17,()=>b(r),e=>e.id,(e,n)=>{D(e,{get href(){return`#piece-${b(n).id??``}`},get supporting(){return b(n).composer},trailing:e=>{var i=ne(),o=t(i);N(o,{variant:`plain`,get icon(){return A},get"aria-label"(){return`Rename ${b(n).title??``}`}});var s=x(o,2);N(s,{variant:`plain`,get icon(){return I},get"aria-label"(){return`Delete ${b(n).title??``}`},onclick:()=>function(e){v(r,b(r).filter(t=>t.id!==e),!0)}(b(n).id)}),a(e,i)},children:(e,t)=>{l();var r=i();S(()=>o(r,b(n).title)),a(e,r)},$$slots:{trailing:!0,default:!0}})},e=>{var t=re();a(e,t)}),a(e,u)},$$slots:{default:!0}})}},{title:`Actions`,description:"With `onclick`, a row is a button, so actions sit beside links and look the same. Link attributes like `target` go to a row's link.",source:`<script lang="ts">
  import { List, ListItem } from "#lib/index.js";
  import { ExternalLink, LogOut, Settings, Share } from "@lucide/svelte";

  let status = $state("Nothing done yet");
<\/script>

<div class="flex w-full max-w-md flex-col items-center gap-3">
  <List aria-label="Piece actions" class="w-full rounded-md border">
    <ListItem onclick={() => (status = "Shared")}>
      {#snippet leading()}<Share />{/snippet}
      Share
    </ListItem>
    <ListItem href="https://kosui.kosolabs.com" target="_blank">
      {#snippet leading()}<ExternalLink />{/snippet}
      Open the docs in a new tab
    </ListItem>
    <ListItem href="#settings">
      {#snippet leading()}<Settings />{/snippet}
      Settings
    </ListItem>
    <ListItem onclick={() => (status = "Signed out")}>
      {#snippet leading()}<LogOut />{/snippet}
      Sign out
    </ListItem>
  </List>
  <p class="text-sm" aria-live="polite">{status}</p>
</div>
`,component:function(e){let n=h(`Nothing done yet`);var c=Q(),u=s(c);E(u,{"aria-label":`Piece actions`,class:`w-full rounded-md border`,children:(e,r)=>{var o=Z(),s=t(o);D(s,{onclick:()=>v(n,`Shared`),leading:e=>{M(e,{})},children:(e,t)=>{l();var n=i(`Share`);a(e,n)},$$slots:{leading:!0,default:!0}});var c=x(s,2);D(c,{href:`https://kosui.kosolabs.com`,target:`_blank`,leading:e=>{O(e,{})},children:(e,t)=>{l();var n=i(`Open the docs in a new tab`);a(e,n)},$$slots:{leading:!0,default:!0}});var u=x(c,2);D(u,{href:`#settings`,leading:e=>{j(e,{})},children:(e,t)=>{l();var n=i(`Settings`);a(e,n)},$$slots:{leading:!0,default:!0}});var d=x(u,2);D(d,{onclick:()=>v(n,`Signed out`),leading:e=>{{let t=e,n=g({},q);k(t,y(()=>n,{get icon(){return K}}))}},children:(e,t)=>{l();var n=i(`Sign out`);a(e,n)},$$slots:{leading:!0,default:!0}}),a(e,o)},$$slots:{default:!0}});var d=x(u,2),p=f(d,!0);r(c),S(()=>o(p,b(n))),a(e,c)}},{title:`People`,description:`Leading content sits before the text, like an avatar. Trailing content can be text too, like a role.`,source:`<script lang="ts">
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
`,component:function(e,r){d(r,!0);let s=[{name:`Ada Lovelace`,email:`ada@example.com`,role:`Owner`},{name:`Grace Hopper`,email:`grace@example.com`,role:`Editor`},{name:`Alan Turing`,email:`alan@example.com`,role:`Viewer`}],u=e=>e.split(` `).map(e=>e[0]).join(``);E(e,{"aria-label":`Members`,class:`w-full max-w-sm`,children:(e,r)=>{var d=c(),f=t(d);n(f,17,()=>s,e=>e.email,(e,t)=>{D(e,{get supporting(){return b(t).email},leading:e=>{L(e,{size:`md`,children:(e,n)=>{l();var r=i();S(e=>o(r,e),[()=>u(b(t).name)]),a(e,r)},$$slots:{default:!0}})},trailing:e=>{l();var n=i();S(()=>o(n,b(t).role)),a(e,n)},children:(e,n)=>{l();var r=i();S(()=>o(r,b(t).name)),a(e,r)},$$slots:{leading:!0,trailing:!0,default:!0}})}),a(e,d)},$$slots:{default:!0}}),w()}},{title:`Settings`,description:"A control in a row needs a name. Here each switch is named by its row's headline with `aria-labelledby`.",source:`<script lang="ts">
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
`,component:function(e){let r=u(),i=_([{key:`wifi`,name:`Wi-Fi`,detail:`Home network`,icon:X,on:!0},{key:`notifications`,name:`Notifications`,detail:`Sounds and banners`,icon:H,on:!1},{key:`dark`,name:`Dark theme`,detail:`After sunset`,icon:z,on:!1}]);E(e,{"aria-label":`Settings`,class:`w-full max-w-sm divide-y`,children:(e,s)=>{var l=c(),u=t(l);n(u,17,()=>i,e=>e.key,(e,n,i)=>{D(e,{get supporting(){return b(n).detail},leading:e=>{var r=c(),i=t(r);C(i,()=>b(n).icon,(e,t)=>{t(e,{})}),a(e,r)},trailing:e=>{R(e,{get"aria-labelledby"(){return`${r}-${b(n).key??``}`},get checked(){return b(n).on},set checked(e){b(n).on=e}})},children:(e,t)=>{var i=ie(),s=f(i,!0);S(()=>{p(i,`id`,`${r}-${b(n).key??``}`),o(s,b(n).name)}),a(e,i)},$$slots:{leading:!0,trailing:!0,default:!0}})}),a(e,l)},$$slots:{default:!0}})}},{title:`Choosing and ordering`,description:'A `reorderable` row has a handle at its end, or at its start with `handle="leading"` on the list. Drag it with a finger, a pen or a mouse, or focus it and press the up and down arrows. The list calls `onReorder` with the row\'s index before and after the move, and you move the item in your array. Render the rows with a keyed `{#each}`, so each row keeps its handle focused as it moves. Here only the shown columns can be moved, and the list sits in a [Popover](/popover), which stays open while you drag.',source:`<script lang="ts">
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
`,component:function(e,g){let y=u();d(g,!0);let C=h(!1),T=h(void 0),O=_([{key:`name`,name:`Name`,shown:!0},{key:`modified`,name:`Date modified`,shown:!0},{key:`size`,name:`Size`,shown:!0},{key:`kind`,name:`Kind`,shown:!1},{key:`tags`,name:`Tags`,shown:!1}]),k=m(()=>O.filter(e=>e.shown).map(e=>e.name).join(`, `)||`None`);function A(e,t){O.splice(t,0,...O.splice(e,1))}var j=te(),M=s(j);N(M,{get icon(){return G},get"aria-expanded"(){return b(C)},get"aria-controls"(){return`${y}-panel`},onclick:()=>v(C,!b(C)),get el(){return b(T)},set el(e){v(T,e,!0)},children:(e,t)=>{l();var n=i(`Columns`);a(e,n)},$$slots:{default:!0}});var I=x(M,2);P(I,{get anchorEl(){return b(T)},get id(){return`${y}-panel`},placement:`bottom`,role:`dialog`,"aria-label":`Columns`,class:`m3-menu w-64 p-0`,get open(){return b(C)},set open(e){v(C,e,!0)},children:(e,r)=>{E(e,{"aria-label":`Columns`,onReorder:A,children:(e,r)=>{var i=c(),s=t(i);n(s,17,()=>O,e=>e.key,(e,t,n)=>{D(e,{get reorderable(){return b(t).shown},leading:e=>{F(e,{get id(){return`${y}-${b(t).key??``}`},get checked(){return b(t).shown},set checked(e){b(t).shown=e}})},children:(e,n)=>{var r=ee(),i=f(r,!0);S(()=>{p(r,`for`,`${y}-${b(t).key??``}`),o(i,b(t).name)}),a(e,r)},$$slots:{leading:!0,default:!0}})}),a(e,i)},$$slots:{default:!0}})},$$slots:{default:!0}});var L=x(I,2),R=f(L);r(j),S(()=>o(R,`Columns: ${b(k)??``}`)),a(e,j),w()}}],accessibility:['List renders a native `<ul>` with `role="list"`, which Safari otherwise drops from a list without bullets. Screen readers announce how many items it has. Name it with `aria-label` when there\'s more than one list on the page.',"Each `ListItem` is an `<li>`. With `href`, its headline, supporting text and leading content are one `<a>`, and with `onclick` one `<button>`, so the row's name is its headline and supporting text.",`Trailing content isn't part of the link, so buttons and switches there are reached with Tab after it, and never nested inside it.`,`Icons in leading content are decorative; the headline names the row.`,`A \`reorderable\` row's handle is a button named "Move" and the row's headline, like "Move Size". It comes first or last in the row's tab order, depending on the list's \`handle\`. The up and down arrows move the row one place, and the list announces where it went, like "Size moved to position 1 of 5".`,`Dragging the handle moves the row at once, with a mouse, a finger or Apple Pencil. Touching anywhere else on the row scrolls as usual, and dragging a row to the top or bottom edge scrolls the list.`],api:[{name:`List`,rows:[{name:`children`,type:`Snippet`,description:"The list's `ListItem`s."},{name:`onReorder`,type:`(from: number, to: number) => void`,description:"Called when a `reorderable` row is dragged or moved with the arrow keys. `from` and `to` are the row's index among the list's rows before and after the move: move the item with `items.splice(to, 0, ...items.splice(from, 1))`."},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<ul>`."},{name:`class`,type:`ClassValue`,description:"Classes for the list, like `divide-y` for lines between rows. Your classes override the list's."},{name:`handle`,type:`"leading" | "trailing"`,default:`"trailing"`,description:"Which end of a `reorderable` row its handle sits at: before the leading content, or after the trailing content. A leading handle sits outside a row's link, like trailing content."}],note:"Every other attribute, event handler and attachment passes through to the `<ul>`."},{name:`ListItem`,rows:[{name:`children`,type:`Snippet`,description:`The headline.`},{name:`supporting`,type:`string | Snippet`,description:`Text under the headline, like a date or an email.`},{name:`leading`,type:`Snippet`,description:`Content before the text, like an icon or an avatar.`},{name:`trailing`,type:`Snippet`,description:`Content after the text, like a count, a button or a switch. It isn't part of the link.`},{name:`href`,type:`string`,description:"Makes the headline, supporting text and leading content a link. The other attributes only a link has, like `target`, `rel` and `download`, go to it too."},{name:`onclick`,type:`MouseEventHandler<HTMLButtonElement>`,description:"Without `href`, makes the headline, supporting text and leading content a button that calls it."},{name:`reorderable`,type:`boolean`,default:`false`,description:"Adds a handle at the end of the row the list's `handle` picks, which moves the row by dragging or with the up and down arrows. The list's `onReorder` does the move."},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<li>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<li>`. Your classes override the item's."}],note:"Every other attribute, event handler and attachment passes through to the `<li>`."}]};export{H as i,ae as n,G as r,$ as t};