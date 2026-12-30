import{n as e}from"./BLXQ4ufn.js";import{$,C,Dt as r,Et as i,H,L,P,Q,R,V,_t as d,bt as m,et as p,f,mt as h,n as g,nt as _,pt as v,r as y,rt as b,tt as c,ut as S,x,xt as w,z as t}from"./BfAz6tnD.js";import{n as E,t as D}from"./Cv1J6gWx.js";import{t as O}from"./CDkIu26o.js";import{t as k}from"./o8BwM5Yy.js";import{n as A,t as j}from"./Cd5UZcWX.js";import{t as M}from"./X2TR5bnc.js";import{n as N,o}from"./gkDgEVcP.js";import{t as F}from"./CH2aHFYL.js";import{t as I}from"./BXb9p4U1.js";import{t as s}from"./aWSM2esu.js";import{t as l}from"./DFw_utBG.js";import{t as z}from"./Bia-djXS.js";var B={name:`bell`,size:24,node:[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`}]]};B.node;var u=new Set([`$$slots`,`$$events`,`$$legacy`]);function a(e,t){let n=g(t,u);k(e,y(()=>n,{get icon(){return B}}))}var U={name:`columns-3`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`}],[`path`,{d:`M9 3v18`}],[`path`,{d:`M15 3v18`}]],aliases:[`panels-left-right`]};U.node;var W=new Set([`$$slots`,`$$events`,`$$legacy`]);function G(e,t){let n=g(t,W);k(e,y(()=>n,{get icon(){return U}}))}var K={name:`log-out`,size:24,node:[[`path`,{d:`m16 17 5-5-5-5`}],[`path`,{d:`M21 12H9`}],[`path`,{d:`M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`}]]};K.node;var q=new Set([`$$slots`,`$$events`,`$$legacy`]),J={name:`wifi`,size:24,node:[[`path`,{d:`M12 20h.01`}],[`path`,{d:`M2 8.82a15 15 0 0 1 20 0`}],[`path`,{d:`M5 12.859a10 10 0 0 1 14 0`}],[`path`,{d:`M8.5 16.429a5 5 0 0 1 7 0`}]]};J.node;var Y=new Set([`$$slots`,`$$events`,`$$legacy`]);function X(e,t){let n=g(t,Y);k(e,y(()=>n,{get icon(){return J}}))}var Z=t(`<!> <!> <!> <!>`,1),ee=t(`<div class="flex w-full max-w-md flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),te=t(`<label class="block"> </label>`),ne=t(`<div class="flex flex-col items-center gap-3"><!> <!> <p class="text-sm" aria-live="polite"> </p></div>`),re=t(`<!> <!>`,1),ie=t(`<li class="p-4 text-sm text-m3-on-surface-variant">No pieces left.</li>`),ae=t(`<span> </span>`),n=e({docs:()=>T}),T={intro:"A list shows rows of related items, like files, people or settings. It's Material 3's list: each `ListItem` has a headline, optional supporting text under it, and content before and after, like an icon, an [Avatar](/avatar), a button or a [Switch](/switch). A row with an `href` is a link, a row with an `onclick` is a button, and a `reorderable` row can be dragged into a new place.",examples:[{title:`Links with actions`,description:'With `href`, the headline, supporting text and leading content are one link. Trailing content stays outside the link, so it can hold buttons; name each after its row, like "Delete Clair de lune". Draw lines between rows with `divide-y` on the list.',source:`<script lang="ts">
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
`,component:function(e){let t=h(_([{id:`1`,title:`Clair de lune`,composer:`Claude Debussy`},{id:`2`,title:`Gymnopédie No. 1`,composer:`Erik Satie`},{id:`3`,title:`Spiegel im Spiegel`,composer:`Arvo Pärt`}]));E(e,{"aria-label":`Pieces`,class:`w-full max-w-md divide-y overflow-hidden rounded-md border py-0`,children:(e,n)=>{var r=R(),Q=$(r);C(Q,17,()=>b(t),e=>e.id,(e,n)=>{D(e,{get href(){return`#piece-${b(n).id??``}`},get supporting(){return b(n).composer},trailing:e=>{var r=re(),i=$(r);N(i,{variant:`plain`,get icon(){return A},get"aria-label"(){return`Rename ${b(n).title??``}`}});var H=c(i,2);N(H,{variant:`plain`,get icon(){return I},get"aria-label"(){return`Delete ${b(n).title??``}`},onclick:()=>function(e){v(t,b(t).filter(t=>t.id!==e),!0)}(b(n).id)}),L(e,r)},children:(e,t)=>{i();var r=H();S(()=>P(r,b(n).title)),L(e,r)},$$slots:{trailing:!0,default:!0}})},e=>{var t=ie();L(e,t)}),L(e,r)},$$slots:{default:!0}})}},{title:`Actions`,description:"With `onclick`, a row is a button, so actions sit beside links and look the same. Link attributes like `target` go to a row's link.",source:`<script lang="ts">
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
`,component:function(e){let t=h(`Nothing done yet`);var n=ee(),R=Q(n);E(R,{"aria-label":`Piece actions`,class:`w-full rounded-md border`,children:(e,n)=>{var r=Z(),P=$(r);D(P,{onclick:()=>v(t,`Shared`),leading:e=>{M(e,{})},children:(e,t)=>{i();var n=H(`Share`);L(e,n)},$$slots:{leading:!0,default:!0}});var Q=c(P,2);D(Q,{href:`https://kosui.kosolabs.com`,target:`_blank`,leading:e=>{O(e,{})},children:(e,t)=>{i();var n=H(`Open the docs in a new tab`);L(e,n)},$$slots:{leading:!0,default:!0}});var R=c(Q,2);D(R,{href:`#settings`,leading:e=>{j(e,{})},children:(e,t)=>{i();var n=H(`Settings`);L(e,n)},$$slots:{leading:!0,default:!0}});var V=c(R,2);D(V,{onclick:()=>v(t,`Signed out`),leading:e=>{{let t=g({},q);k(e,y(()=>t,{get icon(){return K}}))}},children:(e,t)=>{i();var n=H(`Sign out`);L(e,n)},$$slots:{leading:!0,default:!0}}),L(e,r)},$$slots:{default:!0}});var V=c(R,2),d=p(V,!0);r(n),S(()=>P(d,b(t))),L(e,n)}},{title:`People`,description:`Leading content sits before the text, like an avatar. Trailing content can be text too, like a role.`,source:`<script lang="ts">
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
`,component:function(e,t){w(t,!0);let n=[{name:`Ada Lovelace`,email:`ada@example.com`,role:`Owner`},{name:`Grace Hopper`,email:`grace@example.com`,role:`Editor`},{name:`Alan Turing`,email:`alan@example.com`,role:`Viewer`}],r=e=>e.split(` `).map(e=>e[0]).join(``);E(e,{"aria-label":`Members`,class:`w-full max-w-sm`,children:(e,t)=>{var Q=R(),V=$(Q);C(V,17,()=>n,e=>e.email,(e,t)=>{D(e,{get supporting(){return b(t).email},leading:e=>{s(e,{size:`md`,children:(e,n)=>{i();var Q=H();S(e=>P(Q,e),[()=>r(b(t).name)]),L(e,Q)},$$slots:{default:!0}})},trailing:e=>{i();var n=H();S(()=>P(n,b(t).role)),L(e,n)},children:(e,n)=>{i();var r=H();S(()=>P(r,b(t).name)),L(e,r)},$$slots:{leading:!0,trailing:!0,default:!0}})}),L(e,Q)},$$slots:{default:!0}}),m()}},{title:`Settings`,description:"A control in a row needs a name. Here each switch is named by its row's headline with `aria-labelledby`.",source:`<script lang="ts">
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
`,component:function(e){let t=V(),n=_([{key:`wifi`,name:`Wi-Fi`,detail:`Home network`,icon:X,on:!0},{key:`notifications`,name:`Notifications`,detail:`Sounds and banners`,icon:a,on:!1},{key:`dark`,name:`Dark theme`,detail:`After sunset`,icon:z,on:!1}]);E(e,{"aria-label":`Settings`,class:`w-full max-w-sm divide-y`,children:(e,r)=>{var i=R(),H=$(i);C(H,17,()=>n,e=>e.key,(e,n,r)=>{D(e,{get supporting(){return b(n).detail},leading:e=>{var t=R(),r=$(t);x(r,()=>b(n).icon,(e,t)=>{t(e,{})}),L(e,t)},trailing:e=>{l(e,{get"aria-labelledby"(){return`${t}-${b(n).key??``}`},get checked(){return b(n).on},set checked(e){b(n).on=e}})},children:(e,r)=>{var i=ae(),H=p(i,!0);S(()=>{f(i,`id`,`${t}-${b(n).key??``}`),P(H,b(n).name)}),L(e,i)},$$slots:{leading:!0,trailing:!0,default:!0}})}),L(e,i)},$$slots:{default:!0}})}},{title:`Choosing and ordering`,description:'A `reorderable` row has a handle at its end, or at its start with `handle="leading"` on the list. Drag it with a finger, a pen or a mouse, or focus it and press the up and down arrows. The list calls `onReorder` with the row\'s index before and after the move, and you move the item in your array. Render the rows with a keyed `{#each}`, so each row keeps its handle focused as it moves. Here only the shown columns can be moved, and the list sits in a [Popover](/popover), which stays open while you drag.',source:`<script lang="ts">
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
`,component:function(e,t){let n=V();w(t,!0);let g=h(!1),y=h(void 0),x=_([{key:`name`,name:`Name`,shown:!0},{key:`modified`,name:`Date modified`,shown:!0},{key:`size`,name:`Size`,shown:!0},{key:`kind`,name:`Kind`,shown:!1},{key:`tags`,name:`Tags`,shown:!1}]),O=d(()=>x.filter(e=>e.shown).map(e=>e.name).join(`, `)||`None`);function k(e,t){x.splice(t,0,...x.splice(e,1))}var A=ne(),j=Q(A);N(j,{get icon(){return G},get"aria-expanded"(){return b(g)},get"aria-controls"(){return`${n}-panel`},onclick:()=>v(g,!b(g)),get el(){return b(y)},set el(e){v(y,e,!0)},children:(e,t)=>{i();var n=H(`Columns`);L(e,n)},$$slots:{default:!0}});var M=c(j,2);o(M,{get anchorEl(){return b(y)},get id(){return`${n}-panel`},placement:`bottom`,role:`dialog`,"aria-label":`Columns`,class:`m3-menu w-64 p-0`,get open(){return b(g)},set open(e){v(g,e,!0)},children:(e,t)=>{E(e,{"aria-label":`Columns`,onReorder:k,children:(e,t)=>{var r=R(),i=$(r);C(i,17,()=>x,e=>e.key,(e,t,r)=>{D(e,{get reorderable(){return b(t).shown},leading:e=>{F(e,{get id(){return`${n}-${b(t).key??``}`},get checked(){return b(t).shown},set checked(e){b(t).shown=e}})},children:(e,r)=>{var i=te(),H=p(i,!0);S(()=>{f(i,`for`,`${n}-${b(t).key??``}`),P(H,b(t).name)}),L(e,i)},$$slots:{leading:!0,default:!0}})}),L(e,r)},$$slots:{default:!0}})},$$slots:{default:!0}});var I=c(M,2),s=p(I);r(A),S(()=>P(s,`Columns: ${b(O)??``}`)),L(e,A),m()}}],accessibility:['List renders a native `<ul>` with `role="list"`, which Safari otherwise drops from a list without bullets. Screen readers announce how many items it has. Name it with `aria-label` when there\'s more than one list on the page.',"Each `ListItem` is an `<li>`. With `href`, its headline, supporting text and leading content are one `<a>`, and with `onclick` one `<button>`, so the row's name is its headline and supporting text.",`Trailing content isn't part of the link, so buttons and switches there are reached with Tab after it, and never nested inside it.`,`Icons in leading content are decorative; the headline names the row.`,`A \`reorderable\` row's handle is a button named "Move" and the row's headline, like "Move Size". It comes first or last in the row's tab order, depending on the list's \`handle\`. The up and down arrows move the row one place, and the list announces where it went, like "Size moved to position 1 of 5".`,`Dragging the handle moves the row at once, with a mouse, a finger or Apple Pencil. Touching anywhere else on the row scrolls as usual, and dragging a row to the top or bottom edge scrolls the list.`],api:[{name:`List`,rows:[{name:`children`,type:`Snippet`,description:"The list's `ListItem`s."},{name:`onReorder`,type:`(from: number, to: number) => void`,description:"Called when a `reorderable` row is dragged or moved with the arrow keys. `from` and `to` are the row's index among the list's rows before and after the move: move the item with `items.splice(to, 0, ...items.splice(from, 1))`."},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<ul>`."},{name:`class`,type:`ClassValue`,description:"Classes for the list, like `divide-y` for lines between rows. Your classes override the list's."},{name:`handle`,type:`"leading" | "trailing"`,default:`"trailing"`,description:"Which end of a `reorderable` row its handle sits at: before the leading content, or after the trailing content. A leading handle sits outside a row's link, like trailing content."}],note:"Every other attribute, event handler and attachment passes through to the `<ul>`."},{name:`ListItem`,rows:[{name:`children`,type:`Snippet`,description:`The headline.`},{name:`supporting`,type:`string | Snippet`,description:`Text under the headline, like a date or an email.`},{name:`leading`,type:`Snippet`,description:`Content before the text, like an icon or an avatar.`},{name:`trailing`,type:`Snippet`,description:`Content after the text, like a count, a button or a switch. It isn't part of the link.`},{name:`href`,type:`string`,description:"Makes the headline, supporting text and leading content a link. The other attributes only a link has, like `target`, `rel` and `download`, go to it too."},{name:`onclick`,type:`MouseEventHandler<HTMLButtonElement>`,description:"Without `href`, makes the headline, supporting text and leading content a button that calls it."},{name:`reorderable`,type:`boolean`,default:`false`,description:"Adds a handle at the end of the row the list's `handle` picks, which moves the row by dragging or with the up and down arrows. The list's `onReorder` does the move."},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<li>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<li>`. Your classes override the item's."}],note:"Every other attribute, event handler and attachment passes through to the `<li>`."}]};export{a as i,n,G as r,T as t};