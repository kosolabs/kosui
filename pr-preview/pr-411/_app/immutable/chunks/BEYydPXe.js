import{n as e}from"./BLXQ4ufn.js";import{$,B as t,C as r,Ct as i,D as a,Et as o,Ot as s,P,R,St as E,U,a as f,dt as p,et as m,ht as h,it as g,kt as _,mt as v,n as y,nt as b,r as D,t as S,tt as j,u,vt as T,w,x,z}from"./DJf6i8BK.js";import{n as k,t as A}from"./Dci7HZgo.js";import{C,d,n as N}from"./_iRIJbyT.js";import{n as c,r as F,t as I}from"./Brc_-alC.js";import{t as L}from"./B6ILuesz.js";import{n as l}from"./BihO_jfe.js";import{t as O}from"./4kfc4XvP.js";import{t as B}from"./DZcdsECa.js";import{t as V}from"./Cf78EBNN.js";import{t as H}from"./-z1LCx-F.js";var M={name:`scissors`,size:24,node:[[`circle`,{cx:`6`,cy:`6`,r:`3`}],[`path`,{d:`M8.12 8.12 12 12`}],[`path`,{d:`M20 4 8.12 15.88`}],[`circle`,{cx:`6`,cy:`18`,r:`3`}],[`path`,{d:`M14.8 14.8 20 20`}]]};M.node;var W=new Set([`$$slots`,`$$events`,`$$legacy`]);function G(e,t){let n=y(t,W);B(e,D(()=>n,{get icon(){return M}}))}var K=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`class`]),q=t(`<hr/>`);function J(e,t){i(t,!0);let n=S(t,`el`,15),r=y(t,K);var a=q();u(a,e=>({class:e,...r}),[()=>C(`my-1`,t.class)]),f(a,e=>n(e),()=>n()),R(e,a),E()}var Y=(e,t)=>{let n=()=>(t?.()).actions;var i=z(),o=m(i);r(o,16,n,e=>e,(e,n)=>{{let r=T(()=>!n.enabled()),i=T(()=>(t?.()).checkable?n.selected?.()??!1:void 0);c(e,{get onSelect(){return n.callback},get title(){return n.description},get disabled(){return g(r)},get checked(){return g(i)},children:(e,t)=>{var r=X(),i=m(r);x(i,()=>n.icon,(e,t)=>{t(e,{size:20,class:`shrink-0`})});var o=b(i),s=b(o),E=e=>{L(e,{get shortcut(){return n.shortcut},class:`ml-auto pl-4`})};a(s,e=>{n.shortcut&&e(E)}),p(()=>P(o,` ${n.name??``} `)),R(e,r)},$$slots:{default:!0}})}}),R(e,i)},X=t(`<!> <!>`,1),ee=t(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),te=t(`<!> <!> <!>`,1),ne=t(`<div class="flex flex-col items-center gap-3"><div class="flex items-center gap-1"><span class="text-sm">Quarterly plan</span> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`),re=t(`View <!>`,1),Z=t(`<!> <!> <!>`,1),ie=t(`<!> <!>`,1),ae=t(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),n=e({docs:()=>Q}),Q={intro:"Menus offer a list of actions or choices from a button. Pass the button as the `trigger` snippet and the items as children.",examples:[{title:`Checkable items and groups`,description:"A `checked` item shows a check mark and tells screen readers whether it's on. Choosing an item closes the menu; add `keepOpen` to items people toggle several of in a row, like the Show options here. `MenuGroup` labels a set of items, and `MenuDivider` separates groups.",source:`<script lang="ts">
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
`,component:function(e){let t=h(`name`),n=h(!1),r=h(!0);var i=ae(),a=$(i);I(a,{trigger:(e,t=o)=>{N(e,D(t,{variant:`tonal`,children:(e,t)=>{s();var n=re(),r=b(m(n));H(r,{size:20}),R(e,n)},$$slots:{default:!0}}))},children:(e,i)=>{var a=Z(),o=m(a);A(o,{label:`Sort by`,children:(e,n)=>{var r=Z(),i=m(r);{let e=T(()=>g(t)===`name`);c(i,{get checked(){return g(e)},onSelect:()=>v(t,`name`),children:(e,t)=>{s();var n=U(`Name`);R(e,n)},$$slots:{default:!0}})}var a=b(i,2);{let e=T(()=>g(t)===`modified`);c(a,{get checked(){return g(e)},onSelect:()=>v(t,`modified`),children:(e,t)=>{s();var n=U(`Date modified`);R(e,n)},$$slots:{default:!0}})}var o=b(a,2);{let e=T(()=>g(t)===`size`);c(o,{get checked(){return g(e)},onSelect:()=>v(t,`size`),children:(e,t)=>{s();var n=U(`Size`);R(e,n)},$$slots:{default:!0}})}R(e,r)},$$slots:{default:!0}});var P=b(o,2);J(P,{});var E=b(P,2);A(E,{label:`Show`,children:(e,t)=>{var i=ie(),a=m(i);c(a,{get checked(){return g(n)},keepOpen:!0,onSelect:()=>v(n,!g(n)),children:(e,t)=>{s();var n=U(`Hidden files`);R(e,n)},$$slots:{default:!0}});var o=b(a,2);c(o,{get checked(){return g(r)},keepOpen:!0,onSelect:()=>v(r,!g(r)),children:(e,t)=>{s();var n=U(`File extensions`);R(e,n)},$$slots:{default:!0}}),R(e,i)},$$slots:{default:!0}}),R(e,a)},$$slots:{trigger:!0,default:!0}});var E=b(a,2),f=j(E);_(i),p(()=>P(f,`Sorted by ${g(t)??``}${g(n)?`, hidden files shown`:``}${g(r)?``:`, extensions hidden`}`)),R(e,i)}},{title:`Icon button trigger`,description:"The `trigger` snippet receives props to spread on any button, including an icon button named by its tooltip. Disabled items are skipped by the arrow keys.",source:`<script lang="ts">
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
`,component:function(e){let t=h(`No action yet`);var n=ne(),r=$(n),i=b($(r),2);I(i,{placement:`bottom-end`,trigger:(e,t=o)=>{N(e,D(t,{variant:`plain`,get icon(){return F},tooltip:`More actions`}))},children:(e,n)=>{var r=te(),i=m(r);c(i,{onSelect:()=>v(t,`Shared`),children:(e,t)=>{s();var n=U(`Share`);R(e,n)},$$slots:{default:!0}});var a=b(i,2);c(a,{onSelect:()=>v(t,`Archived`),children:(e,t)=>{s();var n=U(`Archive`);R(e,n)},$$slots:{default:!0}});var o=b(a,2);c(o,{disabled:!0,children:(e,t)=>{s();var n=U(`Move to…`);R(e,n)},$$slots:{default:!0}}),R(e,r)},$$slots:{trigger:!0,default:!0}}),_(r);var a=b(r,2),E=j(a,!0);_(n),p(()=>P(E,g(t))),R(e,n)}},{title:`From actions`,description:"`MenuActions` builds items from the same `Action` objects as the command palette, grouped by category, with their shortcuts and a check mark for selected actions.",source:`<script lang="ts">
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
`,component:function(e,t){i(t,!0);let n=h(`light`),f=h(``),y=[new k({id:`cut`,category:`Edit`,name:`Cut`,icon:G,shortcut:new d({key:`x`,mod:!0}),callback:()=>v(f,`Cut`)}),new k({id:`copy`,category:`Edit`,name:`Copy`,icon:l,shortcut:new d({key:`c`,mod:!0}),callback:()=>v(f,`Copied`)}),new k({id:`light`,category:`Theme`,name:`Light`,icon:V,selected:()=>g(n)===`light`,callback:()=>v(n,`light`)}),new k({id:`dark`,category:`Theme`,name:`Dark`,icon:O,selected:()=>g(n)===`dark`,callback:()=>v(n,`dark`)})];var S=ee(),u=$(S);I(u,{trigger:(e,t=o)=>{N(e,D(t,{children:(e,t)=>{s();var n=U(`Actions`);R(e,n)},$$slots:{default:!0}}))},children:(e,t)=>{(function(e,t){i(t,!0);let n=T(()=>t.actions.reduce((e,t)=>{let n=e.at(-1);return n?.category!==t.category&&(n={category:t.category,actions:[],checkable:!1},e.push(n)),n.actions.push(t),n.checkable||=t.selected!==void 0,e},[]));var o=z(),s=m(o);r(s,17,()=>g(n),w,(e,t,n)=>{var r=X(),i=m(r),o=e=>{J(e,{})};a(i,e=>{n>0&&e(o)});var s=b(i,2),P=e=>{A(e,{get label(){return g(t).category},children:(e,n)=>{Y(e,()=>g(t))},$$slots:{default:!0}})},E=e=>{Y(e,()=>g(t))};a(s,e=>{g(t).category?e(P):e(E,-1)}),R(e,r)}),R(e,o),E()})(e,{get actions(){return y}})},$$slots:{trigger:!0,default:!0}});var x=b(u,2),C=j(x);_(S),p(()=>P(C,`Theme: ${g(n)??``}${(g(f)&&` · ${g(f)}`)??``}`)),R(e,S),E()}}],accessibility:["The trigger gets `aria-haspopup` and `aria-expanded`, and the menu is named by the trigger. Give an icon-only trigger a name, for example with a tooltip.",`Enter, Space or Down Arrow on the trigger opens the menu on its first item, and Up Arrow on its last. A click opens it with focus on the menu, ready for the arrow keys.`,`In the menu, the arrow keys, Home and End move between items, skipping disabled ones, and typing a letter jumps to the next item that starts with it. Enter or Space chooses an item.`,"Choosing a `keepOpen` item leaves the menu open with focus on the item, so people can toggle several in a row.",`Escape closes the menu and returns focus to the trigger, and Tab closes it and moves on, as in the ARIA menu button pattern.`,"Checked items are `menuitemcheckbox` with `aria-checked`, and a `MenuGroup` is a `group` labelled by its heading."],api:[{name:`Menu`,rows:[{name:`trigger`,type:`Snippet<[MenuTriggerProps]>`,description:`The button that opens the menu. Spread the props it receives onto it.`},{name:`children`,type:`Snippet`,description:`Menu items, groups and dividers.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the menu is showing.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"bottom-start"`,description:`Where the menu sits next to the trigger. It flips when there isn't room.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"lg"`,description:`The corner radius. The first and last items follow it, inset by the menu's padding, as Material 3's menus do.`},{name:`el`,type:`HTMLDivElement`,description:`Bindable. The menu element.`}]},{name:`MenuItem`,rows:[{name:`onSelect`,type:`() => void`,description:"Called when the item is chosen, after the menu closes and focus returns to the trigger. With `keepOpen`, the menu stays open and focus stays on the item."},{name:`checked`,type:`boolean`,description:`Makes the item checkable, with a check mark when true. Leave it out for plain items.`},{name:`keepOpen`,type:`boolean`,default:`false`,description:`Keeps the menu open when the item is chosen, for checkable items people toggle several of in a row.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"plain"`,description:`The text color. Use error for destructive actions.`},{name:`disabled`,type:`boolean`,default:`false`,description:`Shows the item but can't be chosen or focused.`},{name:`el`,type:`HTMLButtonElement`,description:"Bindable. The item's `<button>`."}]},{name:`MenuGroup, MenuDivider and MenuActions`,rows:[{name:`MenuGroup label`,type:`string`,description:`The heading shown above the group, which names it.`},{name:`MenuDivider`,type:`HTMLAttributes<HTMLHRElement>`,description:`A separator line between items or groups.`},{name:`MenuActions actions`,type:`Action[]`,description:`Renders a group of items for each category, in order, with dividers between them.`}],note:"Other attributes and event handlers pass through to each component's element: the menu, the item's `<button>`, the group or the `<hr>`."}]};export{n,J as r,Q as t};