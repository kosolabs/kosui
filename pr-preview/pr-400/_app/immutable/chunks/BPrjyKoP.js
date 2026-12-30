import{n as e}from"./BLXQ4ufn.js";import{$,B,C as r,Et as i,I,L,N,Q,R as t,Tt as u,V,Z,bt as p,et as m,f,ft as g,gt as _,lt as v,n as y,nt as b,pt as w,r as S,tt as C,x,yt as T}from"./5qOUCoW0.js";import{n as E,t as D}from"./BpkserG-.js";import{t as O}from"./Dd8Mq40V.js";import{t as k}from"./BTmhJeIi.js";import{n as A,t as j}from"./BPMVrAlz.js";import{t as M}from"./eZ1MTqja.js";import{n as s,o}from"./CDzUtwvK.js";import{t as F}from"./DCEOR8Rm.js";import{t as a}from"./CyUGT6qP.js";import{t as P}from"./B0BNdDJY.js";import{t as R}from"./BPYvTnca.js";import{t as z}from"./RWeqJEdP.js";var c={name:`bell`,size:24,node:[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`}]]};c.node;var d=new Set([`$$slots`,`$$events`,`$$legacy`]);function H(e,t){let n=y(t,d);k(e,S(()=>n,{get icon(){return c}}))}var U={name:`columns-3`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`}],[`path`,{d:`M9 3v18`}],[`path`,{d:`M15 3v18`}]],aliases:[`panels-left-right`]};U.node;var W=new Set([`$$slots`,`$$events`,`$$legacy`]);function G(e,t){let n=y(t,W);k(e,S(()=>n,{get icon(){return U}}))}var K={name:`log-out`,size:24,node:[[`path`,{d:`m16 17 5-5-5-5`}],[`path`,{d:`M21 12H9`}],[`path`,{d:`M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`}]]};K.node;var q=new Set([`$$slots`,`$$events`,`$$legacy`]),J={name:`wifi`,size:24,node:[[`path`,{d:`M12 20h.01`}],[`path`,{d:`M2 8.82a15 15 0 0 1 20 0`}],[`path`,{d:`M5 12.859a10 10 0 0 1 14 0`}],[`path`,{d:`M8.5 16.429a5 5 0 0 1 7 0`}]]};J.node;var Y=new Set([`$$slots`,`$$events`,`$$legacy`]);function X(e,t){let n=y(t,Y);k(e,S(()=>n,{get icon(){return J}}))}var h=t(`<!> <!> <!> <!>`,1),ee=t(`<div class="flex w-full max-w-md flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),te=t(`<label class="block"> </label>`),ne=t(`<div class="flex flex-col items-center gap-3"><!> <!> <p class="text-sm" aria-live="polite"> </p></div>`),re=t(`<!> <!>`,1),ie=t(`<li class="p-4 text-sm text-m3-on-surface-variant">No pieces left.</li>`),ae=t(`<span> </span>`),n=e({docs:()=>l}),l={intro:"A list shows rows of related items, like files, people or settings. It's Material 3's list: each `ListItem` has a headline, optional supporting text under it, and content before and after, like an icon, an [Avatar](/avatar), a button or a [Switch](/switch). A row with an `href` is a link, a row with an `onclick` is a button, and a `reorderable` row can be dragged into a new place.",examples:[{title:`Links with actions`,description:'With `href`, the headline, supporting text and leading content are one link. Trailing content stays outside the link, so it can hold buttons; name each after its row, like "Delete Clair de lune". Draw lines between rows with `divide-y` on the list.',source:`<script lang="ts">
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
`,component:function(e){let t=w(C([{id:`1`,title:`Clair de lune`,composer:`Claude Debussy`},{id:`2`,title:`Gymnopédie No. 1`,composer:`Erik Satie`},{id:`3`,title:`Spiegel im Spiegel`,composer:`Arvo Pärt`}]));E(e,{"aria-label":`Pieces`,class:`w-full max-w-md divide-y overflow-hidden rounded-md border py-0`,children:(e,n)=>{var i=L(),$=Q(i);r($,17,()=>b(t),e=>e.id,(e,n)=>{D(e,{get href(){return`#piece-${b(n).id??``}`},get supporting(){return b(n).composer},trailing:e=>{var r=re(),i=Q(r);s(i,{variant:`plain`,get icon(){return A},get"aria-label"(){return`Rename ${b(n).title??``}`}});var L=m(i,2);s(L,{variant:`plain`,get icon(){return a},get"aria-label"(){return`Delete ${b(n).title??``}`},onclick:()=>function(e){g(t,b(t).filter(t=>t.id!==e),!0)}(b(n).id)}),I(e,r)},children:(e,t)=>{u();var r=V();v(()=>N(r,b(n).title)),I(e,r)},$$slots:{trailing:!0,default:!0}})},e=>{var t=ie();I(e,t)}),I(e,i)},$$slots:{default:!0}})}},{title:`Actions`,description:"With `onclick`, a row is a button, so actions sit beside links and look the same. Link attributes like `target` go to a row's link.",source:`<script lang="ts">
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
`,component:function(e){let t=w(`Nothing done yet`);var n=ee(),r=Z(n);E(r,{"aria-label":`Piece actions`,class:`w-full rounded-md border`,children:(e,n)=>{var r=h(),i=Q(r);D(i,{onclick:()=>g(t,`Shared`),leading:e=>{M(e,{})},children:(e,t)=>{u();var n=V(`Share`);I(e,n)},$$slots:{leading:!0,default:!0}});var L=m(i,2);D(L,{href:`https://kosui.kosolabs.com`,target:`_blank`,leading:e=>{O(e,{})},children:(e,t)=>{u();var n=V(`Open the docs in a new tab`);I(e,n)},$$slots:{leading:!0,default:!0}});var N=m(L,2);D(N,{href:`#settings`,leading:e=>{j(e,{})},children:(e,t)=>{u();var n=V(`Settings`);I(e,n)},$$slots:{leading:!0,default:!0}});var $=m(N,2);D($,{onclick:()=>g(t,`Signed out`),leading:e=>{{let t=y({},q);k(e,S(()=>t,{get icon(){return K}}))}},children:(e,t)=>{u();var n=V(`Sign out`);I(e,n)},$$slots:{leading:!0,default:!0}}),I(e,r)},$$slots:{default:!0}});var L=m(r,2),p=$(L,!0);i(n),v(()=>N(p,b(t))),I(e,n)}},{title:`People`,description:`Leading content sits before the text, like an avatar. Trailing content can be text too, like a role.`,source:`<script lang="ts">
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
`,component:function(e,t){p(t,!0);let n=[{name:`Ada Lovelace`,email:`ada@example.com`,role:`Owner`},{name:`Grace Hopper`,email:`grace@example.com`,role:`Editor`},{name:`Alan Turing`,email:`alan@example.com`,role:`Viewer`}],i=e=>e.split(` `).map(e=>e[0]).join(``);E(e,{"aria-label":`Members`,class:`w-full max-w-sm`,children:(e,t)=>{var $=L(),Z=Q($);r(Z,17,()=>n,e=>e.email,(e,t)=>{D(e,{get supporting(){return b(t).email},leading:e=>{P(e,{size:`md`,children:(e,n)=>{u();var r=V();v(e=>N(r,e),[()=>i(b(t).name)]),I(e,r)},$$slots:{default:!0}})},trailing:e=>{u();var n=V();v(()=>N(n,b(t).role)),I(e,n)},children:(e,n)=>{u();var r=V();v(()=>N(r,b(t).name)),I(e,r)},$$slots:{leading:!0,trailing:!0,default:!0}})}),I(e,$)},$$slots:{default:!0}}),T()}},{title:`Settings`,description:"A control in a row needs a name. Here each switch is named by its row's headline with `aria-labelledby`.",source:`<script lang="ts">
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
`,component:function(e){let t=B(),n=C([{key:`wifi`,name:`Wi-Fi`,detail:`Home network`,icon:X,on:!0},{key:`notifications`,name:`Notifications`,detail:`Sounds and banners`,icon:H,on:!1},{key:`dark`,name:`Dark theme`,detail:`After sunset`,icon:z,on:!1}]);E(e,{"aria-label":`Settings`,class:`w-full max-w-sm divide-y`,children:(e,i)=>{var u=L(),V=Q(u);r(V,17,()=>n,e=>e.key,(e,n,r)=>{D(e,{get supporting(){return b(n).detail},leading:e=>{var t=L(),r=Q(t);x(r,()=>b(n).icon,(e,t)=>{t(e,{})}),I(e,t)},trailing:e=>{R(e,{get"aria-labelledby"(){return`${t}-${b(n).key??``}`},get checked(){return b(n).on},set checked(e){b(n).on=e}})},children:(e,r)=>{var i=ae(),L=$(i,!0);v(()=>{f(i,`id`,`${t}-${b(n).key??``}`),N(L,b(n).name)}),I(e,i)},$$slots:{leading:!0,trailing:!0,default:!0}})}),I(e,u)},$$slots:{default:!0}})}},{title:`Choosing and ordering`,description:'A `reorderable` row has a handle at its end, or at its start with `handle="leading"` on the list. Drag it with a finger, a pen or a mouse, or focus it and press the up and down arrows. The list calls `onReorder` with the row\'s index before and after the move, and you move the item in your array. Render the rows with a keyed `{#each}`, so each row keeps its handle focused as it moves. Here only the shown columns can be moved, and the list sits in a [Popover](/popover), which stays open while you drag.',source:`<script lang="ts">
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
`,component:function(e,t){let n=B();p(t,!0);let y=w(!1),S=w(void 0),x=C([{key:`name`,name:`Name`,shown:!0},{key:`modified`,name:`Date modified`,shown:!0},{key:`size`,name:`Size`,shown:!0},{key:`kind`,name:`Kind`,shown:!1},{key:`tags`,name:`Tags`,shown:!1}]),O=_(()=>x.filter(e=>e.shown).map(e=>e.name).join(`, `)||`None`);function k(e,t){x.splice(t,0,...x.splice(e,1))}var A=ne(),j=Z(A);s(j,{get icon(){return G},get"aria-expanded"(){return b(y)},get"aria-controls"(){return`${n}-panel`},onclick:()=>g(y,!b(y)),get el(){return b(S)},set el(e){g(S,e,!0)},children:(e,t)=>{u();var n=V(`Columns`);I(e,n)},$$slots:{default:!0}});var M=m(j,2);o(M,{get anchorEl(){return b(S)},get id(){return`${n}-panel`},placement:`bottom`,role:`dialog`,"aria-label":`Columns`,class:`m3-menu w-64 p-0`,get open(){return b(y)},set open(e){g(y,e,!0)},children:(e,t)=>{E(e,{"aria-label":`Columns`,onReorder:k,children:(e,t)=>{var i=L(),u=Q(i);r(u,17,()=>x,e=>e.key,(e,t,r)=>{D(e,{get reorderable(){return b(t).shown},leading:e=>{F(e,{get id(){return`${n}-${b(t).key??``}`},get checked(){return b(t).shown},set checked(e){b(t).shown=e}})},children:(e,r)=>{var i=te(),L=$(i,!0);v(()=>{f(i,`for`,`${n}-${b(t).key??``}`),N(L,b(t).name)}),I(e,i)},$$slots:{leading:!0,default:!0}})}),I(e,i)},$$slots:{default:!0}})},$$slots:{default:!0}});var a=m(M,2),P=$(a);i(A),v(()=>N(P,`Columns: ${b(O)??``}`)),I(e,A),T()}}],accessibility:['List renders a native `<ul>` with `role="list"`, which Safari otherwise drops from a list without bullets. Screen readers announce how many items it has. Name it with `aria-label` when there\'s more than one list on the page.',"Each `ListItem` is an `<li>`. With `href`, its headline, supporting text and leading content are one `<a>`, and with `onclick` one `<button>`, so the row's name is its headline and supporting text.",`Trailing content isn't part of the link, so buttons and switches there are reached with Tab after it, and never nested inside it.`,`Icons in leading content are decorative; the headline names the row.`,`A \`reorderable\` row's handle is a button named "Move" and the row's headline, like "Move Size". It comes first or last in the row's tab order, depending on the list's \`handle\`. The up and down arrows move the row one place, and the list announces where it went, like "Size moved to position 1 of 5".`,`Dragging the handle moves the row at once, with a mouse, a finger or Apple Pencil. Touching anywhere else on the row scrolls as usual, and dragging a row to the top or bottom edge scrolls the list.`],api:[{name:`List`,rows:[{name:`children`,type:`Snippet`,description:"The list's `ListItem`s."},{name:`onReorder`,type:`(from: number, to: number) => void`,description:"Called when a `reorderable` row is dragged or moved with the arrow keys. `from` and `to` are the row's index among the list's rows before and after the move: move the item with `items.splice(to, 0, ...items.splice(from, 1))`."},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<ul>`."},{name:`class`,type:`ClassValue`,description:"Classes for the list, like `divide-y` for lines between rows. Your classes override the list's."},{name:`handle`,type:`"leading" | "trailing"`,default:`"trailing"`,description:"Which end of a `reorderable` row its handle sits at: before the leading content, or after the trailing content. A leading handle sits outside a row's link, like trailing content."}],note:"Every other attribute, event handler and attachment passes through to the `<ul>`."},{name:`ListItem`,rows:[{name:`children`,type:`Snippet`,description:`The headline.`},{name:`supporting`,type:`string | Snippet`,description:`Text under the headline, like a date or an email.`},{name:`leading`,type:`Snippet`,description:`Content before the text, like an icon or an avatar.`},{name:`trailing`,type:`Snippet`,description:`Content after the text, like a count, a button or a switch. It isn't part of the link.`},{name:`href`,type:`string`,description:"Makes the headline, supporting text and leading content a link. The other attributes only a link has, like `target`, `rel` and `download`, go to it too."},{name:`onclick`,type:`MouseEventHandler<HTMLButtonElement>`,description:"Without `href`, makes the headline, supporting text and leading content a button that calls it."},{name:`reorderable`,type:`boolean`,default:`false`,description:"Adds a handle at the end of the row the list's `handle` picks, which moves the row by dragging or with the up and down arrows. The list's `onReorder` does the move."},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<li>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<li>`. Your classes override the item's."}],note:"Every other attribute, event handler and attachment passes through to the `<li>`."}]};export{H as i,n,G as r,l as t};