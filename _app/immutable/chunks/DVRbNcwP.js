import{n as e}from"./BLXQ4ufn.js";import{$ as t,C as n,Ct as r,Et as i,H as a,L as o,O as s,P as c,Q as l,R as u,Tt as d,a as f,bt as p,et as m,gt as h,mt as g,n as _,pt as v,r as y,rt as b,t as x,tt as S,u as C,ut as w,w as T,x as E,yt as D,z as O}from"./ItJrAwJh.js";import{n as k,t as A}from"./CLovbgiQ.js";import{C as j,d as M,n as N}from"./axD4XGDC.js";import{n as P,r as F,t as I}from"./pvHR7ki1.js";import{t as ee}from"./Dh_HxVMM.js";import{t as te}from"./d_tfKhoK.js";import{t as L}from"./D3PjQ1pQ.js";import{t as R}from"./r2QD1KzZ.js";import{t as z}from"./DHPqa42N.js";import{t as B}from"./D41c2olC.js";var V={name:`scissors`,size:24,node:[[`circle`,{cx:`6`,cy:`6`,r:`3`}],[`path`,{d:`M8.12 8.12 12 12`}],[`path`,{d:`M20 4 8.12 15.88`}],[`circle`,{cx:`6`,cy:`18`,r:`3`}],[`path`,{d:`M14.8 14.8 20 20`}]]};V.node;var H=new Set([`$$slots`,`$$events`,`$$legacy`]);function U(e,t){let n=_(t,H);R(e,y(()=>n,{get icon(){return V}}))}var W=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`class`]),G=O(`<hr/>`);function K(e,t){p(t,!0);let n=x(t,`el`,15),r=_(t,W);var i=G();C(i,e=>({class:e,...r}),[()=>j(`my-1`,t.class)]),f(i,e=>n(e),()=>n()),o(e,i),D()}var q=(e,r)=>{let i=()=>(r?.()).actions,a=()=>(r?.()).checkable;var l=u(),d=t(l);n(d,16,i,e=>e,(e,n)=>{{let r=h(()=>!n.enabled()),i=h(()=>a()?n.selected?.()??!1:void 0);P(e,{get onSelect(){return n.callback},get title(){return n.description},get disabled(){return b(r)},get checked(){return b(i)},children:(e,r)=>{var i=J(),a=t(i);E(a,()=>n.icon,(e,t)=>{t(e,{size:20,class:`shrink-0`})});var l=S(a),u=S(l),d=e=>{ee(e,{get shortcut(){return n.shortcut},class:`ml-auto pl-4`})};s(u,e=>{n.shortcut&&e(d)}),w(()=>c(l,` ${n.name??``} `)),o(e,i)},$$slots:{default:!0}})}}),o(e,l)},J=O(`<!> <!>`,1);function Y(e,r){p(r,!0);let i=h(()=>r.actions.reduce((e,t)=>{let n=e.at(-1);return n?.category!==t.category&&(n={category:t.category,actions:[],checkable:!1},e.push(n)),n.actions.push(t),n.checkable||=t.selected!==void 0,e},[]));var a=u(),c=t(a);n(c,17,()=>b(i),T,(e,n,r)=>{var i=J(),a=t(i),c=e=>{K(e,{})};s(a,e=>{r>0&&e(c)});var l=S(a,2),u=e=>{A(e,{get label(){return b(n).category},children:(e,t)=>{q(e,()=>b(n))},$$slots:{default:!0}})},d=e=>{q(e,()=>b(n))};s(l,e=>{b(n).category?e(u):e(d,-1)}),o(e,i)}),o(e,a),D()}var X=O(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),Z=O(`<!> <!> <!>`,1),ne=O(`<div class="flex flex-col items-center gap-3"><div class="flex items-center gap-1"><span class="text-sm">Quarterly plan</span> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`),re=O(`View <!>`,1),Q=O(`<!> <!> <!>`,1),ie=O(`<!> <!>`,1),ae=O(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),oe=e({docs:()=>$}),$={intro:"Menus offer a list of actions or choices from a button. Pass the button as the `trigger` snippet and the items as children.",examples:[{title:`Checkable items and groups`,description:"A `checked` item shows a check mark and tells screen readers whether it's on. Choosing an item closes the menu; add `keepOpen` to items people toggle several of in a row, like the Show options here. `MenuGroup` labels a set of items, and `MenuDivider` separates groups.",source:`<script lang="ts">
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
        View <ChevronDown size={20} />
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
`,component:function(e){let n=g(`name`),s=g(!1),u=g(!0);var f=ae(),p=l(f);I(p,{trigger:(e,n=r)=>{N(e,y(n,{variant:`tonal`,children:(e,n)=>{d();var r=re(),i=S(t(r));B(i,{size:20}),o(e,r)},$$slots:{default:!0}}))},children:(e,r)=>{var i=Q(),c=t(i);A(c,{label:`Sort by`,children:(e,r)=>{var i=Q(),s=t(i);{let e=h(()=>b(n)===`name`);P(s,{get checked(){return b(e)},onSelect:()=>v(n,`name`),children:(e,t)=>{d();var n=a(`Name`);o(e,n)},$$slots:{default:!0}})}var c=S(s,2);{let e=h(()=>b(n)===`modified`);P(c,{get checked(){return b(e)},onSelect:()=>v(n,`modified`),children:(e,t)=>{d();var n=a(`Date modified`);o(e,n)},$$slots:{default:!0}})}var l=S(c,2);{let e=h(()=>b(n)===`size`);P(l,{get checked(){return b(e)},onSelect:()=>v(n,`size`),children:(e,t)=>{d();var n=a(`Size`);o(e,n)},$$slots:{default:!0}})}o(e,i)},$$slots:{default:!0}});var l=S(c,2);K(l,{});var f=S(l,2);A(f,{label:`Show`,children:(e,n)=>{var r=ie(),i=t(r);P(i,{get checked(){return b(s)},keepOpen:!0,onSelect:()=>v(s,!b(s)),children:(e,t)=>{d();var n=a(`Hidden files`);o(e,n)},$$slots:{default:!0}});var c=S(i,2);P(c,{get checked(){return b(u)},keepOpen:!0,onSelect:()=>v(u,!b(u)),children:(e,t)=>{d();var n=a(`File extensions`);o(e,n)},$$slots:{default:!0}}),o(e,r)},$$slots:{default:!0}}),o(e,i)},$$slots:{trigger:!0,default:!0}});var _=S(p,2),x=m(_);i(f),w(()=>c(x,`Sorted by ${b(n)??``}${b(s)?`, hidden files shown`:``}${b(u)?``:`, extensions hidden`}`)),o(e,f)}},{title:`Icon button trigger`,description:"The `trigger` snippet receives props to spread on any button, including an icon button named by its tooltip. Disabled items are skipped by the arrow keys.",source:`<script lang="ts">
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
`,component:function(e){let n=g(`No action yet`);var s=ne(),u=l(s),f=S(l(u),2);I(f,{placement:`bottom-end`,trigger:(e,t=r)=>{N(e,y(t,{variant:`plain`,get icon(){return F},tooltip:`More actions`}))},children:(e,r)=>{var i=Z(),s=t(i);P(s,{onSelect:()=>v(n,`Shared`),children:(e,t)=>{d();var n=a(`Share`);o(e,n)},$$slots:{default:!0}});var c=S(s,2);P(c,{onSelect:()=>v(n,`Archived`),children:(e,t)=>{d();var n=a(`Archive`);o(e,n)},$$slots:{default:!0}});var l=S(c,2);P(l,{disabled:!0,children:(e,t)=>{d();var n=a(`Move to…`);o(e,n)},$$slots:{default:!0}}),o(e,i)},$$slots:{trigger:!0,default:!0}}),i(u);var p=S(u,2),h=m(p,!0);i(s),w(()=>c(h,b(n))),o(e,s)}},{title:`From actions`,description:"`MenuActions` builds items from the same `Action` objects as the command palette, grouped by category, with their shortcuts and a check mark for selected actions.",source:`<script lang="ts">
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
`,component:function(e,t){p(t,!0);let n=g(`light`),s=g(``),u=[new k({id:`cut`,category:`Edit`,name:`Cut`,icon:U,shortcut:new M({key:`x`,mod:!0}),callback:()=>v(s,`Cut`)}),new k({id:`copy`,category:`Edit`,name:`Copy`,icon:te,shortcut:new M({key:`c`,mod:!0}),callback:()=>v(s,`Copied`)}),new k({id:`light`,category:`Theme`,name:`Light`,icon:z,selected:()=>b(n)===`light`,callback:()=>v(n,`light`)}),new k({id:`dark`,category:`Theme`,name:`Dark`,icon:L,selected:()=>b(n)===`dark`,callback:()=>v(n,`dark`)})];var f=X(),h=l(f);I(h,{trigger:(e,t=r)=>{N(e,y(t,{children:(e,t)=>{d();var n=a(`Actions`);o(e,n)},$$slots:{default:!0}}))},children:(e,t)=>{Y(e,{get actions(){return u}})},$$slots:{trigger:!0,default:!0}});var _=S(h,2),x=m(_);i(f),w(()=>c(x,`Theme: ${b(n)??``}${(b(s)&&` · ${b(s)}`)??``}`)),o(e,f),D()}}],accessibility:["The trigger gets `aria-haspopup` and `aria-expanded`, and the menu is named by the trigger. Give an icon-only trigger a name, for example with a tooltip.",`Enter, Space or Down Arrow on the trigger opens the menu on its first item, and Up Arrow on its last. A click opens it with focus on the menu, ready for the arrow keys.`,`In the menu, the arrow keys, Home and End move between items, skipping disabled ones, and typing a letter jumps to the next item that starts with it. Enter or Space chooses an item.`,"Choosing a `keepOpen` item leaves the menu open with focus on the item, so people can toggle several in a row.",`Escape closes the menu and returns focus to the trigger, and Tab closes it and moves on, as in the ARIA menu button pattern.`,"Checked items are `menuitemcheckbox` with `aria-checked`, and a `MenuGroup` is a `group` labelled by its heading."],api:[{name:`Menu`,rows:[{name:`trigger`,type:`Snippet<[MenuTriggerProps]>`,description:`The button that opens the menu. Spread the props it receives onto it.`},{name:`children`,type:`Snippet`,description:`Menu items, groups and dividers.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the menu is showing.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"bottom-start"`,description:`Where the menu sits next to the trigger. It flips when there isn't room.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"lg"`,description:`The corner radius. The first and last items follow it, inset by the menu's padding, as Material 3's menus do.`},{name:`el`,type:`HTMLDivElement`,description:`Bindable. The menu element.`}]},{name:`MenuItem`,rows:[{name:`onSelect`,type:`() => void`,description:"Called when the item is chosen, after the menu closes and focus returns to the trigger. With `keepOpen`, the menu stays open and focus stays on the item."},{name:`checked`,type:`boolean`,description:`Makes the item checkable, with a check mark when true. Leave it out for plain items.`},{name:`keepOpen`,type:`boolean`,default:`false`,description:`Keeps the menu open when the item is chosen, for checkable items people toggle several of in a row.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"plain"`,description:`The text color. Use error for destructive actions.`},{name:`disabled`,type:`boolean`,default:`false`,description:`Shows the item but can't be chosen or focused.`},{name:`el`,type:`HTMLButtonElement`,description:"Bindable. The item's `<button>`."}]},{name:`MenuGroup, MenuDivider and MenuActions`,rows:[{name:`MenuGroup label`,type:`string`,description:`The heading shown above the group, which names it.`},{name:`MenuDivider`,type:`HTMLAttributes<HTMLHRElement>`,description:`A separator line between items or groups.`},{name:`MenuActions actions`,type:`Action[]`,description:`Renders a group of items for each category, in order, with dividers between them.`}],note:"Other attributes and event handlers pass through to each component's element: the menu, the item's `<button>`, the group or the `<hr>`."}]};export{oe as n,K as r,$ as t};