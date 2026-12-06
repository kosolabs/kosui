import{n as e}from"./XKyaHtl9.js";import{D as t,E as n,F as r,G as i,H as a,K as o,M as s,Q as c,St as l,Tt as u,U as d,V as f,a as p,bt as m,ct as h,d as g,dt as _,ft as v,k as y,lt as b,mt as x,n as S,ot as C,p as w,r as T,rt as E,st as D,t as O,w as k,xt as A,yt as j}from"./DE1w6tlj.js";import{t as M}from"./BOnposW7.js";import{b as N,l as P,n as F}from"./CRQpPrUW.js";import{n as I,r as L,t as R}from"./D29-8RgM.js";import{t as ee}from"./DEFAW93O.js";import{t as te}from"./BY_CyA74.js";import{t as ne}from"./J6m13OiC.js";import{n as re}from"./CPVBTvBZ.js";import{t as ie}from"./DYOYbcG3.js";import{t as z}from"./BnNDtNOc.js";var B={name:`scissors`,size:24,node:[[`circle`,{cx:`6`,cy:`6`,r:`3`}],[`path`,{d:`M8.12 8.12 12 12`}],[`path`,{d:`M20 4 8.12 15.88`}],[`circle`,{cx:`6`,cy:`18`,r:`3`}],[`path`,{d:`M14.8 14.8 20 20`}]]};B.node;var V=new Set([`$$slots`,`$$events`,`$$legacy`]);function H(e,t){let n=S(t,V);re(e,T(()=>n,{get icon(){return B}}))}var U=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`class`]),W=d(`<hr/>`);function G(e,t){m(t,!0);let n=O(t,`el`,15),r=S(t,U);var i=W();g(i,e=>({class:e,...r}),[()=>N(`my-1`,t.class)]),p(i,e=>n(e),()=>n()),f(e,i),j()}var K=new Set([`$$slots`,`$$events`,`$$legacy`,`label`,`children`,`el`,`class`]),q=d(`<div><div class="px-3 pt-2 pb-1 text-xs font-medium text-m3-on-surface-variant"> </div> <!></div>`);function J(e,t){let n=i();m(t,!0);let a=O(t,`el`,15),o=S(t,K);var c=q();g(c,e=>({role:`group`,"aria-labelledby":`${n}-label`,class:e,...o}),[()=>N(t.class)]);var u=C(c),d=h(u,!0),_=b(u,2);s(_,()=>t.children),l(c),p(c,e=>a(e),()=>a()),E(()=>{w(u,`id`,`${n}-label`),r(d,t.label)}),f(e,c),j()}var Y=(e,t)=>{let i=()=>(t?.()).actions,o=()=>(t?.()).checkable;var s=a(),l=D(s);n(l,16,i,e=>e,(e,t)=>{{let n=x(()=>!t.enabled()),i=x(()=>o()?t.selected?.()??!1:void 0);I(e,{get onSelect(){return t.callback},get title(){return t.description},get disabled(){return c(n)},get checked(){return c(i)},children:(e,n)=>{var i=X(),a=D(i);k(a,()=>t.icon,(e,t)=>{t(e,{size:16,class:`shrink-0`})});var o=b(a),s=b(o),c=e=>{ee(e,{get shortcut(){return t.shortcut},class:`ml-auto pl-4`})};y(s,e=>{t.shortcut&&e(c)}),E(()=>r(o,` ${t.name??``} `)),f(e,i)},$$slots:{default:!0}})}}),f(e,s)},X=d(`<!> <!>`,1);function ae(e,r){m(r,!0);let i=x(()=>r.actions.reduce((e,t)=>{let n=e.at(-1);return n?.category!==t.category&&(n={category:t.category,actions:[],checkable:!1},e.push(n)),n.actions.push(t),n.checkable||=t.selected!==void 0,e},[]));var o=a(),s=D(o);n(s,17,()=>c(i),t,(e,t,n)=>{var r=X(),i=D(r),a=e=>{G(e,{})};y(i,e=>{n>0&&e(a)});var o=b(i,2),s=e=>{J(e,{get label(){return c(t).category},children:(e,n)=>{Y(e,()=>c(t))},$$slots:{default:!0}})},l=e=>{Y(e,()=>c(t))};y(o,e=>{c(t).category?e(s):e(l,-1)}),f(e,r)}),f(e,o),j()}var oe=d(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`);function se(e,t){m(t,!0);let n=v(`light`),i=v(``),a=[new M({id:`cut`,category:`Edit`,name:`Cut`,icon:H,shortcut:new P({key:`x`,mod:!0}),callback:()=>_(i,`Cut`)}),new M({id:`copy`,category:`Edit`,name:`Copy`,icon:te,shortcut:new P({key:`c`,mod:!0}),callback:()=>_(i,`Copied`)}),new M({id:`light`,category:`Theme`,name:`Light`,icon:ie,selected:()=>c(n)===`light`,callback:()=>_(n,`light`)}),new M({id:`dark`,category:`Theme`,name:`Dark`,icon:ne,selected:()=>c(n)===`dark`,callback:()=>_(n,`dark`)})];var s=oe(),d=C(s);R(d,{trigger:(e,t=u)=>{F(e,T(t,{children:(e,t)=>{A();var n=o(`Actions`);f(e,n)},$$slots:{default:!0}}))},children:(e,t)=>{ae(e,{get actions(){return a}})},$$slots:{trigger:!0,default:!0}});var p=b(d,2),g=h(p);l(s),E(()=>r(g,`Theme: ${c(n)??``}${(c(i)&&` · ${c(i)}`)??``}`)),f(e,s),j()}var ce=d(`<!> <!> <!>`,1),le=d(`<div class="flex flex-col items-center gap-3"><div class="flex items-center gap-1"><span class="text-sm">Quarterly plan</span> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`);function ue(e){let t=v(`No action yet`);var n=le(),i=C(n),a=b(C(i),2);R(a,{placement:`bottom-end`,trigger:(e,t=u)=>{F(e,T(t,{variant:`plain`,get icon(){return L},tooltip:`More actions`}))},children:(e,n)=>{var r=ce(),i=D(r);I(i,{onSelect:()=>_(t,`Shared`),children:(e,t)=>{A();var n=o(`Share`);f(e,n)},$$slots:{default:!0}});var a=b(i,2);I(a,{onSelect:()=>_(t,`Archived`),children:(e,t)=>{A();var n=o(`Archive`);f(e,n)},$$slots:{default:!0}});var s=b(a,2);I(s,{disabled:!0,children:(e,t)=>{A();var n=o(`Move to…`);f(e,n)},$$slots:{default:!0}}),f(e,r)},$$slots:{trigger:!0,default:!0}}),l(i);var s=b(i,2),d=h(s,!0);l(n),E(()=>r(d,c(t))),f(e,n)}var de=d(`View <!>`,1),Z=d(`<!> <!> <!>`,1),fe=d(`<!> <!>`,1),pe=d(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`);function me(e){let t=v(`name`),n=v(!1),i=v(!0);var a=pe(),s=C(a);R(s,{trigger:(e,t=u)=>{F(e,T(t,{variant:`tonal`,children:(e,t)=>{A();var n=de(),r=b(D(n));z(r,{size:16}),f(e,n)},$$slots:{default:!0}}))},children:(e,r)=>{var a=Z(),s=D(a);J(s,{label:`Sort by`,children:(e,n)=>{var r=Z(),i=D(r);{let e=x(()=>c(t)===`name`);I(i,{get checked(){return c(e)},onSelect:()=>_(t,`name`),children:(e,t)=>{A();var n=o(`Name`);f(e,n)},$$slots:{default:!0}})}var a=b(i,2);{let e=x(()=>c(t)===`modified`);I(a,{get checked(){return c(e)},onSelect:()=>_(t,`modified`),children:(e,t)=>{A();var n=o(`Date modified`);f(e,n)},$$slots:{default:!0}})}var s=b(a,2);{let e=x(()=>c(t)===`size`);I(s,{get checked(){return c(e)},onSelect:()=>_(t,`size`),children:(e,t)=>{A();var n=o(`Size`);f(e,n)},$$slots:{default:!0}})}f(e,r)},$$slots:{default:!0}});var l=b(s,2);G(l,{}),J(b(l,2),{label:`Show`,children:(e,t)=>{var r=fe(),a=D(r);I(a,{get checked(){return c(n)},keepOpen:!0,onSelect:()=>_(n,!c(n)),children:(e,t)=>{A();var n=o(`Hidden files`);f(e,n)},$$slots:{default:!0}});var s=b(a,2);I(s,{get checked(){return c(i)},keepOpen:!0,onSelect:()=>_(i,!c(i)),children:(e,t)=>{A();var n=o(`File extensions`);f(e,n)},$$slots:{default:!0}}),f(e,r)},$$slots:{default:!0}}),f(e,a)},$$slots:{trigger:!0,default:!0}});var d=b(s,2),p=h(d);l(a),E(()=>r(p,`Sorted by ${c(t)??``}${c(n)?`, hidden files shown`:``}${c(i)?``:`, extensions hidden`}`)),f(e,a)}var he=`<script lang="ts">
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
`,Q=e({docs:()=>$}),$={intro:"Menus offer a list of actions or choices from a button. Pass the button as the `trigger` snippet and the items as children.",examples:[{title:`Checkable items and groups`,description:"A `checked` item shows a check mark and tells screen readers whether it's on. Choosing an item closes the menu; add `keepOpen` to items people toggle several of in a row, like the Show options here. `MenuGroup` labels a set of items, and `MenuDivider` separates groups.",source:_e,component:me},{title:`Icon button trigger`,description:"The `trigger` snippet receives props to spread on any button, including an icon button named by its tooltip. Disabled items are skipped by the arrow keys.",source:ge,component:ue},{title:`From actions`,description:"`MenuActions` builds items from the same `Action` objects as the command palette, grouped by category, with their shortcuts and a check mark for selected actions.",source:he,component:se}],accessibility:["The trigger gets `aria-haspopup` and `aria-expanded`, and the menu is named by the trigger. Give an icon-only trigger a name, for example with a tooltip.",`Enter, Space or Down Arrow on the trigger opens the menu on its first item, and Up Arrow on its last. A click opens it with focus on the menu, ready for the arrow keys.`,`In the menu, the arrow keys, Home and End move between items, skipping disabled ones, and typing a letter jumps to the next item that starts with it. Enter or Space chooses an item.`,"Choosing a `keepOpen` item leaves the menu open with focus on the item, so people can toggle several in a row.",`Escape closes the menu and returns focus to the trigger, and Tab closes it and moves on, as in the ARIA menu button pattern.`,"Checked items are `menuitemcheckbox` with `aria-checked`, and a `MenuGroup` is a `group` labelled by its heading."],api:[{name:`Menu`,rows:[{name:`trigger`,type:`Snippet<[MenuTriggerProps]>`,description:`The button that opens the menu. Spread the props it receives onto it.`},{name:`children`,type:`Snippet`,description:`Menu items, groups and dividers.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the menu is showing.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"bottom-start"`,description:`Where the menu sits next to the trigger. It flips when there isn't room.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`The corner radius.`},{name:`el`,type:`HTMLDivElement`,description:`Bindable. The menu element.`}]},{name:`MenuItem`,rows:[{name:`onSelect`,type:`() => void`,description:"Called when the item is chosen, after the menu closes and focus returns to the trigger. With `keepOpen`, the menu stays open and focus stays on the item."},{name:`checked`,type:`boolean`,description:`Makes the item checkable, with a check mark when true. Leave it out for plain items.`},{name:`keepOpen`,type:`boolean`,default:`false`,description:`Keeps the menu open when the item is chosen, for checkable items people toggle several of in a row.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"plain"`,description:`The text color. Use error for destructive actions.`},{name:`disabled`,type:`boolean`,default:`false`,description:`Shows the item but can't be chosen or focused.`},{name:`el`,type:`HTMLButtonElement`,description:"Bindable. The item's `<button>`."}]},{name:`MenuGroup, MenuDivider and MenuActions`,rows:[{name:`MenuGroup label`,type:`string`,description:`The heading shown above the group, which names it.`},{name:`MenuDivider`,type:`HTMLAttributes<HTMLHRElement>`,description:`A separator line between items or groups.`},{name:`MenuActions actions`,type:`Action[]`,description:`Renders a group of items for each category, in order, with dividers between them.`}],note:"Other attributes and event handlers pass through to each component's element: the menu, the item's `<button>`, the group or the `<hr>`."}]};export{Q as n,G as r,$ as t};