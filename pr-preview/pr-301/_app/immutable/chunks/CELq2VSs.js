import{n as e}from"./BLXQ4ufn.js";import{B as t,F as n,H as r,R as i,S as a,Tt as o,U as s,bt as c,dt as l,et as u,it as d,mt as f,n as p,nt as m,p as h,pt as g,r as _,rt as v,tt as y,w as b,yt as x,z as S}from"./CC0BzYSy.js";import{n as C}from"./4pSatGAh.js";import{n as w,t as T}from"./D4a5M_A9.js";import{t as E}from"./CxV9y8Yx.js";import{t as D}from"./CwQGcVOQ.js";import{t as O}from"./CT4ozOWp.js";import{t as k}from"./JQ1qWQkQ.js";import{t as A}from"./Cdwyr7JX.js";import{t as j}from"./Rinuz2tx.js";import{t as M}from"./GrGiChdR.js";var N={name:`wifi`,size:24,node:[[`path`,{d:`M12 20h.01`}],[`path`,{d:`M2 8.82a15 15 0 0 1 20 0`}],[`path`,{d:`M5 12.859a10 10 0 0 1 14 0`}],[`path`,{d:`M8.5 16.429a5 5 0 0 1 7 0`}]]};N.node;var P=new Set([`$$slots`,`$$events`,`$$legacy`]);function F(e,t){let n=p(t,P);M(e,_(()=>n,{get icon(){return N}}))}var I=t(`<!> <!>`,1),L=t(`<li class="p-4 text-sm text-m3-on-surface-variant">No pieces left.</li>`);function R(e){let t=f(v([{id:`1`,title:`Clair de lune`,composer:`Claude Debussy`},{id:`2`,title:`Gymnopédie No. 1`,composer:`Erik Satie`},{id:`3`,title:`Spiegel im Spiegel`,composer:`Arvo Pärt`}]));function r(e){g(t,d(t).filter(t=>t.id!==e),!0)}w(e,{"aria-label":`Pieces`,class:`w-full max-w-md divide-y overflow-hidden rounded-md border py-0`,children:(e,a)=>{var c=S(),f=u(c);b(f,17,()=>d(t),e=>e.id,(e,t)=>{T(e,{get href(){return`#piece-${d(t).id??``}`},get supporting(){return d(t).composer},trailing:e=>{var n=I(),a=u(n);C(a,{variant:`plain`,get icon(){return E},get"aria-label"(){return`Rename ${d(t).title??``}`}});var o=m(a,2);C(o,{variant:`plain`,get icon(){return D},get"aria-label"(){return`Delete ${d(t).title??``}`},onclick:()=>r(d(t).id)}),i(e,n)},children:(e,r)=>{o();var a=s();l(()=>n(a,d(t).title)),i(e,a)},$$slots:{trailing:!0,default:!0}})},e=>{var t=L();i(e,t)}),i(e,c)},$$slots:{default:!0}})}function z(e,t){c(t,!0);let r=[{name:`Ada Lovelace`,email:`ada@example.com`,role:`Owner`},{name:`Grace Hopper`,email:`grace@example.com`,role:`Editor`},{name:`Alan Turing`,email:`alan@example.com`,role:`Viewer`}],a=e=>e.split(` `).map(e=>e[0]).join(``);w(e,{"aria-label":`Members`,class:`w-full max-w-sm`,children:(e,t)=>{var c=S(),f=u(c);b(f,17,()=>r,e=>e.email,(e,t)=>{T(e,{get supporting(){return d(t).email},leading:e=>{O(e,{size:`md`,children:(e,r)=>{o();var c=s();l(e=>n(c,e),[()=>a(d(t).name)]),i(e,c)},$$slots:{default:!0}})},trailing:e=>{o();var r=s();l(()=>n(r,d(t).role)),i(e,r)},children:(e,r)=>{o();var a=s();l(()=>n(a,d(t).name)),i(e,a)},$$slots:{leading:!0,trailing:!0,default:!0}})}),i(e,c)},$$slots:{default:!0}}),x()}var B=t(`<span> </span>`);function V(e){let t=r(),o=v([{key:`wifi`,name:`Wi-Fi`,detail:`Home network`,icon:F,on:!0},{key:`notifications`,name:`Notifications`,detail:`Sounds and banners`,icon:A,on:!1},{key:`dark`,name:`Dark theme`,detail:`After sunset`,icon:j,on:!1}]);w(e,{"aria-label":`Settings`,class:`w-full max-w-sm divide-y`,children:(e,r)=>{var s=S(),c=u(s);b(c,17,()=>o,e=>e.key,(e,r,o)=>{T(e,{get supporting(){return d(r).detail},leading:e=>{var t=S(),n=u(t);a(n,()=>d(r).icon,(e,t)=>{t(e,{})}),i(e,t)},trailing:e=>{k(e,{get"aria-labelledby"(){return`${t}-${d(r).key??``}`},get checked(){return d(r).on},set checked(e){d(r).on=e}})},children:(e,a)=>{var o=B(),s=y(o,!0);l(()=>{h(o,`id`,`${t}-${d(r).key??``}`),n(s,d(r).name)}),i(e,o)},$$slots:{leading:!0,trailing:!0,default:!0}})}),i(e,s)},$$slots:{default:!0}})}var H=`<script lang="ts">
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
`,U=`<script lang="ts">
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
`,W=`<script lang="ts">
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
`,G=e({docs:()=>K}),K={intro:"A list shows rows of related items, like files, people or settings. It's Material 3's list: each `ListItem` has a headline, optional supporting text under it, and content before and after, like an icon, an [Avatar](/avatar), a button or a [Switch](/switch). A row with an `href` is a link.",examples:[{title:`Links with actions`,description:'With `href`, the headline, supporting text and leading content are one link. Trailing content stays outside the link, so it can hold buttons; name each after its row, like "Delete Clair de lune". Draw lines between rows with `divide-y` on the list.',source:H,component:R},{title:`People`,description:`Leading content sits before the text, like an avatar. Trailing content can be text too, like a role.`,source:U,component:z},{title:`Settings`,description:"A control in a row needs a name. Here each switch is named by its row's headline with `aria-labelledby`.",source:W,component:V}],accessibility:['List renders a native `<ul>` with `role="list"`, which Safari otherwise drops from a list without bullets. Screen readers announce how many items it has. Name it with `aria-label` when there\'s more than one list on the page.',"Each `ListItem` is an `<li>`. With `href`, its headline, supporting text and leading content are one `<a>`, so the link's name is the headline and supporting text.",`Trailing content isn't part of the link, so buttons and switches there are reached with Tab after it, and never nested inside it.`,`Icons in leading content are decorative; the headline names the row.`],api:[{name:`List`,rows:[{name:`children`,type:`Snippet`,description:"The list's `ListItem`s."},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<ul>`."},{name:`class`,type:`ClassValue`,description:"Classes for the list, like `divide-y` for lines between rows. Your classes override the list's."}],note:"Every other attribute, event handler and attachment passes through to the `<ul>`."},{name:`ListItem`,rows:[{name:`children`,type:`Snippet`,description:`The headline.`},{name:`supporting`,type:`string | Snippet`,description:`Text under the headline, like a date or an email.`},{name:`leading`,type:`Snippet`,description:`Content before the text, like an icon or an avatar.`},{name:`trailing`,type:`Snippet`,description:`Content after the text, like a count, a button or a switch. It isn't part of the link.`},{name:`href`,type:`string`,description:`Makes the headline, supporting text and leading content a link.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<li>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<li>`. Your classes override the item's."}],note:"Every other attribute, event handler and attachment passes through to the `<li>`."}]};export{G as n,K as t};