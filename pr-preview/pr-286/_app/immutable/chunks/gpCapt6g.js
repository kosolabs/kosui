import{n as e}from"./XKyaHtl9.js";import{E as t,F as n,G as r,H as i,K as a,M as o,Q as s,S as c,St as l,U as u,V as d,a as f,bt as p,ct as m,d as h,dt as g,ft as _,k as v,lt as y,n as b,ot as x,p as S,r as C,rt as w,st as T,t as E,ut as D,w as O,xt as k,yt as A}from"./DE1w6tlj.js";import{b as j,n as M}from"./CRQpPrUW.js";import{n as N}from"./CPVBTvBZ.js";import{t as P}from"./SeKrXNP8.js";import{t as F}from"./DaYpUkg0.js";import{t as ee}from"./yW3KgXBI.js";import{t as te}from"./D_NNY8HA.js";import{t as I}from"./J6m13OiC.js";var L={name:`pencil`,size:24,node:[[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`}],[`path`,{d:`m15 5 4 4`}]]};L.node;var R=new Set([`$$slots`,`$$events`,`$$legacy`]);function z(e,t){let n=b(t,R);N(e,C(()=>n,{get icon(){return L}}))}var B={name:`wifi`,size:24,node:[[`path`,{d:`M12 20h.01`}],[`path`,{d:`M2 8.82a15 15 0 0 1 20 0`}],[`path`,{d:`M5 12.859a10 10 0 0 1 14 0`}],[`path`,{d:`M8.5 16.429a5 5 0 0 1 7 0`}]]};B.node;var V=new Set([`$$slots`,`$$events`,`$$legacy`]);function H(e,t){let n=b(t,V);N(e,C(()=>n,{get icon(){return B}}))}var U=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`class`,`children`]),W=u(`<ul><!></ul>`);function G(e,t){p(t,!0);let n=E(t,`el`,15),r=b(t,U);var i=W();h(i,e=>({role:`list`,class:e,...r}),[()=>j(`flex flex-col py-2 text-m3-on-surface`,t.class)]);var a=x(i);o(a,()=>t.children),l(i),f(i,e=>n(e),()=>n()),d(e,i),A()}var K=new Set([`$$slots`,`$$events`,`$$legacy`,`href`,`supporting`,`leading`,`trailing`,`el`,`class`,`children`]),q=u(`<span class="flex shrink-0 items-center text-m3-on-surface-variant"><!></span>`),J=u(`<span class="text-sm text-m3-on-surface-variant"><!></span>`),Y=u(`<span class="text-sm text-m3-on-surface-variant"> </span>`),X=u(`<!> <span class="flex min-w-0 grow flex-col"><span class="text-base"><!></span> <!></span>`,1),Z=u(`<span class="flex shrink-0 items-center gap-1 pe-4 text-sm text-m3-on-surface-variant"><!></span>`),ne=u(`<li><!> <!></li>`);function Q(e,t){p(t,!0);let r=E(t,`el`,15),i=b(t,K);var a=ne();h(a,e=>({class:e,...i}),[()=>j(`flex min-h-14 items-center has-[>a:hover]:bg-m3-on-surface/8`,t.class)]);var s=x(a);c(s,()=>t.href?`a`:`div`,!1,(e,r)=>{h(e,()=>({href:t.href,class:`flex min-w-0 grow items-center gap-4 self-stretch px-4 py-2 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-m3-secondary`}));var i=X(),a=T(i),s=e=>{var n=q(),r=x(n);o(r,()=>t.leading),l(n),d(e,n)};v(a,e=>{t.leading&&e(s)});var c=y(a,2),u=x(c),f=x(u);o(f,()=>t.children),l(u);var p=y(u,2),g=e=>{var n=J(),r=x(n);o(r,()=>t.supporting),l(n),d(e,n)},_=e=>{var r=Y(),i=m(r,!0);w(()=>n(i,t.supporting)),d(e,r)};v(p,e=>{typeof t.supporting==`function`?e(g):t.supporting&&e(_,1)}),l(c),d(r,i)});var u=y(s,2),g=e=>{var n=Z(),r=x(n);o(r,()=>t.trailing),l(n),d(e,n)};v(u,e=>{t.trailing&&e(g)}),l(a),f(a,e=>r(e),()=>r()),d(e,a),A()}var re=u(`<!> <!>`,1),ie=u(`<li class="p-4 text-sm text-m3-on-surface-variant">No pieces left.</li>`);function ae(e){let r=_(D([{id:`1`,title:`Clair de lune`,composer:`Claude Debussy`},{id:`2`,title:`Gymnopédie No. 1`,composer:`Erik Satie`},{id:`3`,title:`Spiegel im Spiegel`,composer:`Arvo Pärt`}]));function o(e){g(r,s(r).filter(t=>t.id!==e),!0)}G(e,{"aria-label":`Pieces`,class:`w-full max-w-md divide-y overflow-hidden rounded-md border py-0`,children:(e,c)=>{var l=i(),u=T(l);t(u,17,()=>s(r),e=>e.id,(e,t)=>{Q(e,{get href(){return`#piece-${s(t).id??``}`},get supporting(){return s(t).composer},trailing:e=>{var n=re(),r=T(n);M(r,{variant:`plain`,get icon(){return z},get"aria-label"(){return`Rename ${s(t).title??``}`}});var i=y(r,2);M(i,{variant:`plain`,get icon(){return P},get"aria-label"(){return`Delete ${s(t).title??``}`},onclick:()=>o(s(t).id)}),d(e,n)},children:(e,r)=>{k();var i=a();w(()=>n(i,s(t).title)),d(e,i)},$$slots:{trailing:!0,default:!0}})},e=>{var t=ie();d(e,t)}),d(e,l)},$$slots:{default:!0}})}function oe(e,r){p(r,!0);let o=[{name:`Ada Lovelace`,email:`ada@example.com`,role:`Owner`},{name:`Grace Hopper`,email:`grace@example.com`,role:`Editor`},{name:`Alan Turing`,email:`alan@example.com`,role:`Viewer`}],c=e=>e.split(` `).map(e=>e[0]).join(``);G(e,{"aria-label":`Members`,class:`w-full max-w-sm`,children:(e,r)=>{var l=i(),u=T(l);t(u,17,()=>o,e=>e.email,(e,t)=>{Q(e,{get supporting(){return s(t).email},leading:e=>{F(e,{size:`md`,children:(e,r)=>{k();var i=a();w(e=>n(i,e),[()=>c(s(t).name)]),d(e,i)},$$slots:{default:!0}})},trailing:e=>{k();var r=a();w(()=>n(r,s(t).role)),d(e,r)},children:(e,r)=>{k();var i=a();w(()=>n(i,s(t).name)),d(e,i)},$$slots:{leading:!0,trailing:!0,default:!0}})}),d(e,l)},$$slots:{default:!0}}),A()}var se=u(`<span> </span>`);function ce(e){let a=r(),o=D([{key:`wifi`,name:`Wi-Fi`,detail:`Home network`,icon:H,on:!0},{key:`notifications`,name:`Notifications`,detail:`Sounds and banners`,icon:te,on:!1},{key:`dark`,name:`Dark theme`,detail:`After sunset`,icon:I,on:!1}]);G(e,{"aria-label":`Settings`,class:`w-full max-w-sm divide-y`,children:(e,r)=>{var c=i(),l=T(c);t(l,17,()=>o,e=>e.key,(e,t,r)=>{Q(e,{get supporting(){return s(t).detail},leading:e=>{var n=i(),r=T(n);O(r,()=>s(t).icon,(e,t)=>{t(e,{})}),d(e,n)},trailing:e=>{ee(e,{get"aria-labelledby"(){return`${a}-${s(t).key??``}`},get checked(){return s(t).on},set checked(e){s(t).on=e}})},children:(e,r)=>{var i=se(),o=m(i,!0);w(()=>{S(i,`id`,`${a}-${s(t).key??``}`),n(o,s(t).name)}),d(e,i)},$$slots:{leading:!0,trailing:!0,default:!0}})}),d(e,c)},$$slots:{default:!0}})}var le=`<script lang="ts">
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
`,ue=`<script lang="ts">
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
`,de=`<script lang="ts">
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
`,fe=e({docs:()=>$}),$={intro:"A list shows rows of related items, like files, people or settings. It's Material 3's list: each `ListItem` has a headline, optional supporting text under it, and content before and after, like an icon, an [Avatar](/avatar), a button or a [Switch](/switch). A row with an `href` is a link.",examples:[{title:`Links with actions`,description:'With `href`, the headline, supporting text and leading content are one link. Trailing content stays outside the link, so it can hold buttons; name each after its row, like "Delete Clair de lune". Draw lines between rows with `divide-y` on the list.',source:le,component:ae},{title:`People`,description:`Leading content sits before the text, like an avatar. Trailing content can be text too, like a role.`,source:ue,component:oe},{title:`Settings`,description:"A control in a row needs a name. Here each switch is named by its row's headline with `aria-labelledby`.",source:de,component:ce}],accessibility:['List renders a native `<ul>` with `role="list"`, which Safari otherwise drops from a list without bullets. Screen readers announce how many items it has. Name it with `aria-label` when there\'s more than one list on the page.',"Each `ListItem` is an `<li>`. With `href`, its headline, supporting text and leading content are one `<a>`, so the link's name is the headline and supporting text.",`Trailing content isn't part of the link, so buttons and switches there are reached with Tab after it, and never nested inside it.`,`Icons in leading content are decorative; the headline names the row.`],api:[{name:`List`,rows:[{name:`children`,type:`Snippet`,description:"The list's `ListItem`s."},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<ul>`."},{name:`class`,type:`ClassValue`,description:"Classes for the list, like `divide-y` for lines between rows. Your classes override the list's."}],note:"Every other attribute, event handler and attachment passes through to the `<ul>`."},{name:`ListItem`,rows:[{name:`children`,type:`Snippet`,description:`The headline.`},{name:`supporting`,type:`string | Snippet`,description:`Text under the headline, like a date or an email.`},{name:`leading`,type:`Snippet`,description:`Content before the text, like an icon or an avatar.`},{name:`trailing`,type:`Snippet`,description:`Content after the text, like a count, a button or a switch. It isn't part of the link.`},{name:`href`,type:`string`,description:`Makes the headline, supporting text and leading content a link.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The `<li>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<li>`. Your classes override the item's."}],note:"Every other attribute, event handler and attachment passes through to the `<li>`."}]};export{G as i,fe as n,Q as r,$ as t};