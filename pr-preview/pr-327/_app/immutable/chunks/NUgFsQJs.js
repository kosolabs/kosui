import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Ct as r,Et as i,F as a,H as o,M as s,R as c,S as l,T as u,Tt as d,U as f,a as p,bt as m,d as h,dt as g,et as _,gt as v,it as y,k as b,mt as x,n as S,nt as C,p as w,pt as T,r as E,t as D,tt as O,w as k,yt as A,z as j}from"./CC0BzYSy.js";import{t as M}from"./CmAelekf.js";import{n as N,u as P,x as F}from"./G-hWaA5E.js";import{n as I,r as L,t as R}from"./B9TSOjEL.js";import{t as z}from"./DEHY0rhy.js";import{t as ee}from"./DhCpr2td.js";import{t as te}from"./Rinuz2tx.js";import{t as ne}from"./GrGiChdR.js";import{t as re}from"./DG23BsrO.js";import{t as ie}from"./1a9wZES0.js";var B={name:`scissors`,size:24,node:[[`circle`,{cx:`6`,cy:`6`,r:`3`}],[`path`,{d:`M8.12 8.12 12 12`}],[`path`,{d:`M20 4 8.12 15.88`}],[`circle`,{cx:`6`,cy:`18`,r:`3`}],[`path`,{d:`M14.8 14.8 20 20`}]]};B.node;var V=new Set([`$$slots`,`$$events`,`$$legacy`]);function H(e,t){let n=S(t,V);ne(e,E(()=>n,{get icon(){return B}}))}var U=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`class`]),W=n(`<hr/>`);function G(e,t){m(t,!0);let n=D(t,`el`,15),r=S(t,U);var i=W();h(i,e=>({class:e,...r}),[()=>F(`my-1`,t.class)]),p(i,e=>n(e),()=>n()),c(e,i),A()}var K=new Set([`$$slots`,`$$events`,`$$legacy`,`label`,`children`,`el`,`class`]),q=n(`<div><div class="px-3 pt-2 pb-1 text-xs font-medium text-m3-on-surface-variant"> </div> <!></div>`);function J(e,n){let r=o();m(n,!0);let l=D(n,`el`,15),u=S(n,K);var d=q();h(d,e=>({role:`group`,"aria-labelledby":`${r}-label`,class:e,...u}),[()=>F(`not-last:[--menu-radius:0px]`,n.class)]);var f=t(d),_=O(f,!0),v=C(f,2);s(v,()=>n.children),i(d),p(d,e=>l(e),()=>l()),g(()=>{w(f,`id`,`${r}-label`),a(_,n.label)}),c(e,d),A()}var Y=(e,t)=>{let n=()=>(t?.()).actions,r=()=>(t?.()).checkable;var i=j(),o=_(i);k(o,16,n,e=>e,(e,t)=>{{let n=v(()=>!t.enabled()),i=v(()=>r()?t.selected?.()??!1:void 0);I(e,{get onSelect(){return t.callback},get title(){return t.description},get disabled(){return y(n)},get checked(){return y(i)},children:(e,n)=>{var r=X(),i=_(r);l(i,()=>t.icon,(e,t)=>{t(e,{size:16,class:`shrink-0`})});var o=C(i),s=C(o),u=e=>{z(e,{get shortcut(){return t.shortcut},class:`ml-auto pl-4`})};b(s,e=>{t.shortcut&&e(u)}),g(()=>a(o,` ${t.name??``} `)),c(e,r)},$$slots:{default:!0}})}}),c(e,i)},X=n(`<!> <!>`,1);function ae(e,t){m(t,!0);let n=v(()=>t.actions.reduce((e,t)=>{let n=e.at(-1);return n?.category!==t.category&&(n={category:t.category,actions:[],checkable:!1},e.push(n)),n.actions.push(t),n.checkable||=t.selected!==void 0,e},[]));var r=j(),i=_(r);k(i,17,()=>y(n),u,(e,t,n)=>{var r=X(),i=_(r),a=e=>{G(e,{})};b(i,e=>{n>0&&e(a)});var o=C(i,2),s=e=>{J(e,{get label(){return y(t).category},children:(e,n)=>{Y(e,()=>y(t))},$$slots:{default:!0}})},l=e=>{Y(e,()=>y(t))};b(o,e=>{y(t).category?e(s):e(l,-1)}),c(e,r)}),c(e,r),A()}var oe=n(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`);function se(e,n){m(n,!0);let o=x(`light`),s=x(``),l=[new M({id:`cut`,category:`Edit`,name:`Cut`,icon:H,shortcut:new P({key:`x`,mod:!0}),callback:()=>T(s,`Cut`)}),new M({id:`copy`,category:`Edit`,name:`Copy`,icon:ee,shortcut:new P({key:`c`,mod:!0}),callback:()=>T(s,`Copied`)}),new M({id:`light`,category:`Theme`,name:`Light`,icon:re,selected:()=>y(o)===`light`,callback:()=>T(o,`light`)}),new M({id:`dark`,category:`Theme`,name:`Dark`,icon:te,selected:()=>y(o)===`dark`,callback:()=>T(o,`dark`)})];var u=oe(),p=t(u);R(p,{trigger:(e,t=r)=>{N(e,E(t,{children:(e,t)=>{d();var n=f(`Actions`);c(e,n)},$$slots:{default:!0}}))},children:(e,t)=>{ae(e,{get actions(){return l}})},$$slots:{trigger:!0,default:!0}});var h=C(p,2),_=O(h);i(u),g(()=>a(_,`Theme: ${y(o)??``}${(y(s)&&` · ${y(s)}`)??``}`)),c(e,u),A()}var ce=n(`<!> <!> <!>`,1),le=n(`<div class="flex flex-col items-center gap-3"><div class="flex items-center gap-1"><span class="text-sm">Quarterly plan</span> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`);function ue(e){let n=x(`No action yet`);var o=le(),s=t(o),l=C(t(s),2);R(l,{placement:`bottom-end`,trigger:(e,t=r)=>{N(e,E(t,{variant:`plain`,get icon(){return L},tooltip:`More actions`}))},children:(e,t)=>{var r=ce(),i=_(r);I(i,{onSelect:()=>T(n,`Shared`),children:(e,t)=>{d();var n=f(`Share`);c(e,n)},$$slots:{default:!0}});var a=C(i,2);I(a,{onSelect:()=>T(n,`Archived`),children:(e,t)=>{d();var n=f(`Archive`);c(e,n)},$$slots:{default:!0}});var o=C(a,2);I(o,{disabled:!0,children:(e,t)=>{d();var n=f(`Move to…`);c(e,n)},$$slots:{default:!0}}),c(e,r)},$$slots:{trigger:!0,default:!0}}),i(s);var u=C(s,2),p=O(u,!0);i(o),g(()=>a(p,y(n))),c(e,o)}var de=n(`View <!>`,1),Z=n(`<!> <!> <!>`,1),fe=n(`<!> <!>`,1),pe=n(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`);function me(e){let n=x(`name`),o=x(!1),s=x(!0);var l=pe(),u=t(l);R(u,{trigger:(e,t=r)=>{N(e,E(t,{variant:`tonal`,children:(e,t)=>{d();var n=de(),r=C(_(n));ie(r,{size:16}),c(e,n)},$$slots:{default:!0}}))},children:(e,t)=>{var r=Z(),i=_(r);J(i,{label:`Sort by`,children:(e,t)=>{var r=Z(),i=_(r);{let e=v(()=>y(n)===`name`);I(i,{get checked(){return y(e)},onSelect:()=>T(n,`name`),children:(e,t)=>{d();var n=f(`Name`);c(e,n)},$$slots:{default:!0}})}var a=C(i,2);{let e=v(()=>y(n)===`modified`);I(a,{get checked(){return y(e)},onSelect:()=>T(n,`modified`),children:(e,t)=>{d();var n=f(`Date modified`);c(e,n)},$$slots:{default:!0}})}var o=C(a,2);{let e=v(()=>y(n)===`size`);I(o,{get checked(){return y(e)},onSelect:()=>T(n,`size`),children:(e,t)=>{d();var n=f(`Size`);c(e,n)},$$slots:{default:!0}})}c(e,r)},$$slots:{default:!0}});var a=C(i,2);G(a,{}),J(C(a,2),{label:`Show`,children:(e,t)=>{var n=fe(),r=_(n);I(r,{get checked(){return y(o)},keepOpen:!0,onSelect:()=>T(o,!y(o)),children:(e,t)=>{d();var n=f(`Hidden files`);c(e,n)},$$slots:{default:!0}});var i=C(r,2);I(i,{get checked(){return y(s)},keepOpen:!0,onSelect:()=>T(s,!y(s)),children:(e,t)=>{d();var n=f(`File extensions`);c(e,n)},$$slots:{default:!0}}),c(e,n)},$$slots:{default:!0}}),c(e,r)},$$slots:{trigger:!0,default:!0}});var p=C(u,2),m=O(p);i(l),g(()=>a(m,`Sorted by ${y(n)??``}${y(o)?`, hidden files shown`:``}${y(s)?``:`, extensions hidden`}`)),c(e,l)}var he=`<script lang="ts">
  import { Action, Button, Menu, MenuActions, Shortcut } from "#lib/index.js";
  import { Copy, Moon, Scissors, Sun } from "@lucide/svelte";

  let theme = $state("light");
  let last = $state("");

  const actions = [
    new Action({
      id: "cut",
      category: "Edit",
      name: "Cut",
      icon: Scissors,
      shortcut: new Shortcut({ key: "x", mod: true }),
      callback: () => (last = "Cut"),
    }),
    new Action({
      id: "copy",
      category: "Edit",
      name: "Copy",
      icon: Copy,
      shortcut: new Shortcut({ key: "c", mod: true }),
      callback: () => (last = "Copied"),
    }),
    new Action({
      id: "light",
      category: "Theme",
      name: "Light",
      icon: Sun,
      selected: () => theme === "light",
      callback: () => (theme = "light"),
    }),
    new Action({
      id: "dark",
      category: "Theme",
      name: "Dark",
      icon: Moon,
      selected: () => theme === "dark",
      callback: () => (theme = "dark"),
    }),
  ];
<\/script>

<div class="flex flex-col items-center gap-3">
  <Menu>
    {#snippet trigger(props)}
      <Button {...props}>Actions</Button>
    {/snippet}
    <MenuActions {actions} />
  </Menu>
  <p class="text-sm" aria-live="polite">
    Theme: {theme}{last && \` · \${last}\`}
  </p>
</div>
`,ge=`<script lang="ts">
  import { Button, Menu, MenuItem } from "#lib/index.js";
  import { EllipsisVertical } from "@lucide/svelte";

  let last = $state("No action yet");
<\/script>

<div class="flex flex-col items-center gap-3">
  <div class="flex items-center gap-1">
    <span class="text-sm">Quarterly plan</span>
    <Menu placement="bottom-end">
      {#snippet trigger(props)}
        <Button
          {...props}
          variant="plain"
          icon={EllipsisVertical}
          tooltip="More actions"
        />
      {/snippet}
      <MenuItem onSelect={() => (last = "Shared")}>Share</MenuItem>
      <MenuItem onSelect={() => (last = "Archived")}>Archive</MenuItem>
      <MenuItem disabled>Move to…</MenuItem>
    </Menu>
  </div>
  <p class="text-sm" aria-live="polite">{last}</p>
</div>
`,_e=`<script lang="ts">
  import {
    Button,
    Menu,
    MenuDivider,
    MenuGroup,
    MenuItem,
  } from "#lib/index.js";
  import { ChevronDown } from "@lucide/svelte";

  type Sort = "name" | "modified" | "size";

  let sort: Sort = $state("name");
  let hidden = $state(false);
  let extensions = $state(true);
<\/script>

<div class="flex flex-col items-center gap-3">
  <Menu>
    {#snippet trigger(props)}
      <Button {...props} variant="tonal">
        View <ChevronDown size={16} />
      </Button>
    {/snippet}
    <MenuGroup label="Sort by">
      <MenuItem checked={sort === "name"} onSelect={() => (sort = "name")}>
        Name
      </MenuItem>
      <MenuItem
        checked={sort === "modified"}
        onSelect={() => (sort = "modified")}
      >
        Date modified
      </MenuItem>
      <MenuItem checked={sort === "size"} onSelect={() => (sort = "size")}>
        Size
      </MenuItem>
    </MenuGroup>
    <MenuDivider />
    <MenuGroup label="Show">
      <MenuItem checked={hidden} keepOpen onSelect={() => (hidden = !hidden)}>
        Hidden files
      </MenuItem>
      <MenuItem
        checked={extensions}
        keepOpen
        onSelect={() => (extensions = !extensions)}
      >
        File extensions
      </MenuItem>
    </MenuGroup>
  </Menu>
  <p class="text-sm" aria-live="polite">
    Sorted by {sort}{hidden ? ", hidden files shown" : ""}{extensions
      ? ""
      : ", extensions hidden"}
  </p>
</div>
`,Q=e({docs:()=>$}),$={intro:"Menus offer a list of actions or choices from a button. Pass the button as the `trigger` snippet and the items as children.",examples:[{title:`Checkable items and groups`,description:"A `checked` item shows a check mark and tells screen readers whether it's on. Choosing an item closes the menu; add `keepOpen` to items people toggle several of in a row, like the Show options here. `MenuGroup` labels a set of items, and `MenuDivider` separates groups.",source:_e,component:me},{title:`Icon button trigger`,description:"The `trigger` snippet receives props to spread on any button, including an icon button named by its tooltip. Disabled items are skipped by the arrow keys.",source:ge,component:ue},{title:`From actions`,description:"`MenuActions` builds items from the same `Action` objects as the command palette, grouped by category, with their shortcuts and a check mark for selected actions.",source:he,component:se}],accessibility:["The trigger gets `aria-haspopup` and `aria-expanded`, and the menu is named by the trigger. Give an icon-only trigger a name, for example with a tooltip.",`Enter, Space or Down Arrow on the trigger opens the menu on its first item, and Up Arrow on its last. A click opens it with focus on the menu, ready for the arrow keys.`,`In the menu, the arrow keys, Home and End move between items, skipping disabled ones, and typing a letter jumps to the next item that starts with it. Enter or Space chooses an item.`,"Choosing a `keepOpen` item leaves the menu open with focus on the item, so people can toggle several in a row.",`Escape closes the menu and returns focus to the trigger, and Tab closes it and moves on, as in the ARIA menu button pattern.`,"Checked items are `menuitemcheckbox` with `aria-checked`, and a `MenuGroup` is a `group` labelled by its heading."],api:[{name:`Menu`,rows:[{name:`trigger`,type:`Snippet<[MenuTriggerProps]>`,description:`The button that opens the menu. Spread the props it receives onto it.`},{name:`children`,type:`Snippet`,description:`Menu items, groups and dividers.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the menu is showing.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"bottom-start"`,description:`Where the menu sits next to the trigger. It flips when there isn't room.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"lg"`,description:`The corner radius. The first and last items follow it, inset by the menu's padding, as Material 3's menus do.`},{name:`el`,type:`HTMLDivElement`,description:`Bindable. The menu element.`}]},{name:`MenuItem`,rows:[{name:`onSelect`,type:`() => void`,description:"Called when the item is chosen, after the menu closes and focus returns to the trigger. With `keepOpen`, the menu stays open and focus stays on the item."},{name:`checked`,type:`boolean`,description:`Makes the item checkable, with a check mark when true. Leave it out for plain items.`},{name:`keepOpen`,type:`boolean`,default:`false`,description:`Keeps the menu open when the item is chosen, for checkable items people toggle several of in a row.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"plain"`,description:`The text color. Use error for destructive actions.`},{name:`disabled`,type:`boolean`,default:`false`,description:`Shows the item but can't be chosen or focused.`},{name:`el`,type:`HTMLButtonElement`,description:"Bindable. The item's `<button>`."}]},{name:`MenuGroup, MenuDivider and MenuActions`,rows:[{name:`MenuGroup label`,type:`string`,description:`The heading shown above the group, which names it.`},{name:`MenuDivider`,type:`HTMLAttributes<HTMLHRElement>`,description:`A separator line between items or groups.`},{name:`MenuActions actions`,type:`Action[]`,description:`Renders a group of items for each category, in order, with dividers between them.`}],note:"Other attributes and event handlers pass through to each component's element: the menu, the item's `<button>`, the group or the `<hr>`."}]};export{Q as n,G as r,$ as t};