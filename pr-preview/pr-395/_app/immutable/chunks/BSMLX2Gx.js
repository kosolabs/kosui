import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,Et as i,F as a,R as o,S as s,T as c,U as l,_t as u,a as d,bt as f,d as p,dt as m,et as h,ht as g,it as _,k as v,mt as y,n as b,nt as x,r as S,t as C,tt as w,w as T,wt as E,xt as D,z as O}from"./DLTnKaJ4.js";import{n as k,t as A}from"./Dkmb7LCE.js";import{C as j,d as M,n as N}from"./r7CXi_Cf.js";import{n as P,r as F,t as I}from"./CoSOvuuo.js";import{t as L}from"./C4XbYZxZ.js";import{t as R}from"./BL998Fq7.js";import{t as z}from"./DH_zxuUE.js";import{t as B}from"./Dj5JRuyA.js";import{t as V}from"./C2HWNhqQ.js";import{t as H}from"./CVLEkYv4.js";var U={name:`scissors`,size:24,node:[[`circle`,{cx:`6`,cy:`6`,r:`3`}],[`path`,{d:`M8.12 8.12 12 12`}],[`path`,{d:`M20 4 8.12 15.88`}],[`circle`,{cx:`6`,cy:`18`,r:`3`}],[`path`,{d:`M14.8 14.8 20 20`}]]};U.node;var W=new Set([`$$slots`,`$$events`,`$$legacy`]);function G(e,t){let n=b(t,W);B(e,S(()=>n,{get icon(){return U}}))}var K=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`class`]),q=n(`<hr/>`);function J(e,t){D(t,!0);let n=C(t,`el`,15),r=b(t,K);var i=q();p(i,e=>({class:e,...r}),[()=>j(`my-1`,t.class)]),d(i,e=>n(e),()=>n()),o(e,i),f()}var Y=(e,t)=>{let n=()=>(t?.()).actions,r=()=>(t?.()).checkable;var i=O(),c=h(i);T(c,16,n,e=>e,(e,t)=>{{let n=u(()=>!t.enabled()),i=u(()=>r()?t.selected?.()??!1:void 0);P(e,{get onSelect(){return t.callback},get title(){return t.description},get disabled(){return _(n)},get checked(){return _(i)},children:(e,n)=>{var r=X(),i=h(r);s(i,()=>t.icon,(e,t)=>{t(e,{size:20,class:`shrink-0`})});var c=x(i),l=x(c),u=e=>{L(e,{get shortcut(){return t.shortcut},class:`ml-auto pl-4`})};v(l,e=>{t.shortcut&&e(u)}),m(()=>a(c,` ${t.name??``} `)),o(e,r)},$$slots:{default:!0}})}}),o(e,i)},X=n(`<!> <!>`,1);function Z(e,t){D(t,!0);let n=u(()=>t.actions.reduce((e,t)=>{let n=e.at(-1);return n?.category!==t.category&&(n={category:t.category,actions:[],checkable:!1},e.push(n)),n.actions.push(t),n.checkable||=t.selected!==void 0,e},[]));var r=O(),i=h(r);T(i,17,()=>_(n),c,(e,t,n)=>{var r=X(),i=h(r),a=e=>{J(e,{})};v(i,e=>{n>0&&e(a)});var s=x(i,2),c=e=>{A(e,{get label(){return _(t).category},children:(e,n)=>{Y(e,()=>_(t))},$$slots:{default:!0}})},l=e=>{Y(e,()=>_(t))};v(s,e=>{_(t).category?e(c):e(l,-1)}),o(e,r)}),o(e,r),f()}var ee=n(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),te=n(`<!> <!> <!>`,1),ne=n(`<div class="flex flex-col items-center gap-3"><div class="flex items-center gap-1"><span class="text-sm">Quarterly plan</span> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`),re=n(`View <!>`,1),Q=n(`<!> <!> <!>`,1),ie=n(`<!> <!>`,1),ae=n(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),oe=e({docs:()=>$}),$={intro:"Menus offer a list of actions or choices from a button. Pass the button as the `trigger` snippet and the items as children.",examples:[{title:`Checkable items and groups`,description:"A `checked` item shows a check mark and tells screen readers whether it's on. Choosing an item closes the menu; add `keepOpen` to items people toggle several of in a row, like the Show options here. `MenuGroup` labels a set of items, and `MenuDivider` separates groups.",source:`<script lang="ts">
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
`,component:function(e){let n=g(`name`),s=g(!1),c=g(!0);var d=ae(),f=t(d);I(f,{trigger:(e,t=E)=>{N(e,S(t,{variant:`tonal`,children:(e,t)=>{i();var n=re(),r=x(h(n));H(r,{size:20}),o(e,n)},$$slots:{default:!0}}))},children:(e,t)=>{var r=Q(),a=h(r);A(a,{label:`Sort by`,children:(e,t)=>{var r=Q(),a=h(r);{let e=u(()=>_(n)===`name`);P(a,{get checked(){return _(e)},onSelect:()=>y(n,`name`),children:(e,t)=>{i();var n=l(`Name`);o(e,n)},$$slots:{default:!0}})}var s=x(a,2);{let e=u(()=>_(n)===`modified`);P(s,{get checked(){return _(e)},onSelect:()=>y(n,`modified`),children:(e,t)=>{i();var n=l(`Date modified`);o(e,n)},$$slots:{default:!0}})}var c=x(s,2);{let e=u(()=>_(n)===`size`);P(c,{get checked(){return _(e)},onSelect:()=>y(n,`size`),children:(e,t)=>{i();var n=l(`Size`);o(e,n)},$$slots:{default:!0}})}o(e,r)},$$slots:{default:!0}});var d=x(a,2);J(d,{});var f=x(d,2);A(f,{label:`Show`,children:(e,t)=>{var n=ie(),r=h(n);P(r,{get checked(){return _(s)},keepOpen:!0,onSelect:()=>y(s,!_(s)),children:(e,t)=>{i();var n=l(`Hidden files`);o(e,n)},$$slots:{default:!0}});var a=x(r,2);P(a,{get checked(){return _(c)},keepOpen:!0,onSelect:()=>y(c,!_(c)),children:(e,t)=>{i();var n=l(`File extensions`);o(e,n)},$$slots:{default:!0}}),o(e,n)},$$slots:{default:!0}}),o(e,r)},$$slots:{trigger:!0,default:!0}});var p=x(f,2),v=w(p);r(d),m(()=>a(v,`Sorted by ${_(n)??``}${_(s)?`, hidden files shown`:``}${_(c)?``:`, extensions hidden`}`)),o(e,d)}},{title:`Icon button trigger`,description:"The `trigger` snippet receives props to spread on any button, including an icon button named by its tooltip. Disabled items are skipped by the arrow keys.",source:`<script lang="ts">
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
`,component:function(e){let n=g(`No action yet`);var s=ne(),c=t(s),u=x(t(c),2);I(u,{placement:`bottom-end`,trigger:(e,t=E)=>{N(e,S(t,{variant:`plain`,get icon(){return F},tooltip:`More actions`}))},children:(e,t)=>{var r=te(),a=h(r);P(a,{onSelect:()=>y(n,`Shared`),children:(e,t)=>{i();var n=l(`Share`);o(e,n)},$$slots:{default:!0}});var s=x(a,2);P(s,{onSelect:()=>y(n,`Archived`),children:(e,t)=>{i();var n=l(`Archive`);o(e,n)},$$slots:{default:!0}});var c=x(s,2);P(c,{disabled:!0,children:(e,t)=>{i();var n=l(`Move to…`);o(e,n)},$$slots:{default:!0}}),o(e,r)},$$slots:{trigger:!0,default:!0}}),r(c);var d=x(c,2),f=w(d,!0);r(s),m(()=>a(f,_(n))),o(e,s)}},{title:`From actions`,description:"`MenuActions` builds items from the same `Action` objects as the command palette, grouped by category, with their shortcuts and a check mark for selected actions.",source:`<script lang="ts">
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
`,component:function(e,n){D(n,!0);let s=g(`light`),c=g(``),u=[new k({id:`cut`,category:`Edit`,name:`Cut`,icon:G,shortcut:new M({key:`x`,mod:!0}),callback:()=>y(c,`Cut`)}),new k({id:`copy`,category:`Edit`,name:`Copy`,icon:R,shortcut:new M({key:`c`,mod:!0}),callback:()=>y(c,`Copied`)}),new k({id:`light`,category:`Theme`,name:`Light`,icon:V,selected:()=>_(s)===`light`,callback:()=>y(s,`light`)}),new k({id:`dark`,category:`Theme`,name:`Dark`,icon:z,selected:()=>_(s)===`dark`,callback:()=>y(s,`dark`)})];var d=ee(),p=t(d);I(p,{trigger:(e,t=E)=>{N(e,S(t,{children:(e,t)=>{i();var n=l(`Actions`);o(e,n)},$$slots:{default:!0}}))},children:(e,t)=>{Z(e,{get actions(){return u}})},$$slots:{trigger:!0,default:!0}});var h=x(p,2),v=w(h);r(d),m(()=>a(v,`Theme: ${_(s)??``}${(_(c)&&` · ${_(c)}`)??``}`)),o(e,d),f()}}],accessibility:["The trigger gets `aria-haspopup` and `aria-expanded`, and the menu is named by the trigger. Give an icon-only trigger a name, for example with a tooltip.",`Enter, Space or Down Arrow on the trigger opens the menu on its first item, and Up Arrow on its last. A click opens it with focus on the menu, ready for the arrow keys.`,`In the menu, the arrow keys, Home and End move between items, skipping disabled ones, and typing a letter jumps to the next item that starts with it. Enter or Space chooses an item.`,"Choosing a `keepOpen` item leaves the menu open with focus on the item, so people can toggle several in a row.",`Escape closes the menu and returns focus to the trigger, and Tab closes it and moves on, as in the ARIA menu button pattern.`,"Checked items are `menuitemcheckbox` with `aria-checked`, and a `MenuGroup` is a `group` labelled by its heading."],api:[{name:`Menu`,rows:[{name:`trigger`,type:`Snippet<[MenuTriggerProps]>`,description:`The button that opens the menu. Spread the props it receives onto it.`},{name:`children`,type:`Snippet`,description:`Menu items, groups and dividers.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the menu is showing.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"bottom-start"`,description:`Where the menu sits next to the trigger. It flips when there isn't room.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"lg"`,description:`The corner radius. The first and last items follow it, inset by the menu's padding, as Material 3's menus do.`},{name:`el`,type:`HTMLDivElement`,description:`Bindable. The menu element.`}]},{name:`MenuItem`,rows:[{name:`onSelect`,type:`() => void`,description:"Called when the item is chosen, after the menu closes and focus returns to the trigger. With `keepOpen`, the menu stays open and focus stays on the item."},{name:`checked`,type:`boolean`,description:`Makes the item checkable, with a check mark when true. Leave it out for plain items.`},{name:`keepOpen`,type:`boolean`,default:`false`,description:`Keeps the menu open when the item is chosen, for checkable items people toggle several of in a row.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"plain"`,description:`The text color. Use error for destructive actions.`},{name:`disabled`,type:`boolean`,default:`false`,description:`Shows the item but can't be chosen or focused.`},{name:`el`,type:`HTMLButtonElement`,description:"Bindable. The item's `<button>`."}]},{name:`MenuGroup, MenuDivider and MenuActions`,rows:[{name:`MenuGroup label`,type:`string`,description:`The heading shown above the group, which names it.`},{name:`MenuDivider`,type:`HTMLAttributes<HTMLHRElement>`,description:`A separator line between items or groups.`},{name:`MenuActions actions`,type:`Action[]`,description:`Renders a group of items for each category, in order, with dividers between them.`}],note:"Other attributes and event handlers pass through to each component's element: the menu, the item's `<button>`, the group or the `<hr>`."}]};export{oe as n,J as r,$ as t};