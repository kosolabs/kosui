import{n as e}from"./BLXQ4ufn.js";import{$,Dt as c,Et as r,H as i,L,O,P,Q,R,S,T,_t as f,a,bt as m,d,et as g,mt as _,n as v,pt as y,r as b,rt as x,t as u,tt as j,ut as h,w,wt as E,xt as D,z as t}from"./Cbzvd-rd.js";import{n as k,t as A}from"./BZosbu51.js";import{C,d as M,n as N}from"./BggvQJ47.js";import{n as s,r as F,t as I}from"./BoBGhUum.js";import{t as p}from"./6MAh58Al.js";import{t as l}from"./Ba1ex3d2.js";import{t as z}from"./CI_nQLeC.js";import{t as B}from"./sp4MCs4t.js";import{t as V}from"./BnylE5nm.js";import{t as H}from"./CPpY5w9N.js";var U={name:`scissors`,size:24,node:[[`circle`,{cx:`6`,cy:`6`,r:`3`}],[`path`,{d:`M8.12 8.12 12 12`}],[`path`,{d:`M20 4 8.12 15.88`}],[`circle`,{cx:`6`,cy:`18`,r:`3`}],[`path`,{d:`M14.8 14.8 20 20`}]]};U.node;var W=new Set([`$$slots`,`$$events`,`$$legacy`]);function G(e,t){let n=v(t,W);B(e,b(()=>n,{get icon(){return U}}))}var K=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`class`]),q=t(`<hr/>`);function J(e,t){D(t,!0);let n=u(t,`el`,15),r=v(t,K);var i=q();d(i,e=>({class:e,...r}),[()=>C(`my-1`,t.class)]),a(i,e=>n(e),()=>n()),L(e,i),m()}var Y=(e,t)=>{let n=()=>(t?.()).actions;var r=R(),i=$(r);w(i,16,n,e=>e,(e,n)=>{{let r=f(()=>!n.enabled()),i=f(()=>(t?.()).checkable?n.selected?.()??!1:void 0);s(e,{get onSelect(){return n.callback},get title(){return n.description},get disabled(){return x(r)},get checked(){return x(i)},children:(e,t)=>{var r=X(),i=$(r);S(i,()=>n.icon,(e,t)=>{t(e,{size:20,class:`shrink-0`})});var Q=j(i),R=j(Q),T=e=>{p(e,{get shortcut(){return n.shortcut},class:`ml-auto pl-4`})};O(R,e=>{n.shortcut&&e(T)}),h(()=>P(Q,` ${n.name??``} `)),L(e,r)},$$slots:{default:!0}})}}),L(e,r)},X=t(`<!> <!>`,1),ee=t(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),te=t(`<!> <!> <!>`,1),ne=t(`<div class="flex flex-col items-center gap-3"><div class="flex items-center gap-1"><span class="text-sm">Quarterly plan</span> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`),re=t(`View <!>`,1),Z=t(`<!> <!> <!>`,1),ie=t(`<!> <!>`,1),ae=t(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),n=e({docs:()=>o}),o={intro:"Menus offer a list of actions or choices from a button. Pass the button as the `trigger` snippet and the items as children.",examples:[{title:`Checkable items and groups`,description:"A `checked` item shows a check mark and tells screen readers whether it's on. Choosing an item closes the menu; add `keepOpen` to items people toggle several of in a row, like the Show options here. `MenuGroup` labels a set of items, and `MenuDivider` separates groups.",source:`<script lang="ts">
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
`,component:function(e){let t=_(`name`),n=_(!1),O=_(!0);var R=ae(),S=Q(R);I(S,{trigger:(e,t=E)=>{N(e,b(t,{variant:`tonal`,children:(e,t)=>{r();var n=re(),i=j($(n));H(i,{size:20}),L(e,n)},$$slots:{default:!0}}))},children:(e,P)=>{var Q=Z(),R=$(Q);A(R,{label:`Sort by`,children:(e,n)=>{var O=Z(),P=$(O);{let e=f(()=>x(t)===`name`);s(P,{get checked(){return x(e)},onSelect:()=>y(t,`name`),children:(e,t)=>{r();var n=i(`Name`);L(e,n)},$$slots:{default:!0}})}var Q=j(P,2);{let e=f(()=>x(t)===`modified`);s(Q,{get checked(){return x(e)},onSelect:()=>y(t,`modified`),children:(e,t)=>{r();var n=i(`Date modified`);L(e,n)},$$slots:{default:!0}})}var R=j(Q,2);{let e=f(()=>x(t)===`size`);s(R,{get checked(){return x(e)},onSelect:()=>y(t,`size`),children:(e,t)=>{r();var n=i(`Size`);L(e,n)},$$slots:{default:!0}})}L(e,O)},$$slots:{default:!0}});var S=j(R,2);J(S,{});var T=j(S,2);A(T,{label:`Show`,children:(e,t)=>{var P=ie(),Q=$(P);s(Q,{get checked(){return x(n)},keepOpen:!0,onSelect:()=>y(n,!x(n)),children:(e,t)=>{r();var n=i(`Hidden files`);L(e,n)},$$slots:{default:!0}});var R=j(Q,2);s(R,{get checked(){return x(O)},keepOpen:!0,onSelect:()=>y(O,!x(O)),children:(e,t)=>{r();var n=i(`File extensions`);L(e,n)},$$slots:{default:!0}}),L(e,P)},$$slots:{default:!0}}),L(e,Q)},$$slots:{trigger:!0,default:!0}});var T=j(S,2),a=g(T);c(R),h(()=>P(a,`Sorted by ${x(t)??``}${x(n)?`, hidden files shown`:``}${x(O)?``:`, extensions hidden`}`)),L(e,R)}},{title:`Icon button trigger`,description:"The `trigger` snippet receives props to spread on any button, including an icon button named by its tooltip. Disabled items are skipped by the arrow keys.",source:`<script lang="ts">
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
`,component:function(e){let t=_(`No action yet`);var n=ne(),O=Q(n),R=j(Q(O),2);I(R,{placement:`bottom-end`,trigger:(e,t=E)=>{N(e,b(t,{variant:`plain`,get icon(){return F},tooltip:`More actions`}))},children:(e,n)=>{var O=te(),P=$(O);s(P,{onSelect:()=>y(t,`Shared`),children:(e,t)=>{r();var n=i(`Share`);L(e,n)},$$slots:{default:!0}});var Q=j(P,2);s(Q,{onSelect:()=>y(t,`Archived`),children:(e,t)=>{r();var n=i(`Archive`);L(e,n)},$$slots:{default:!0}});var R=j(Q,2);s(R,{disabled:!0,children:(e,t)=>{r();var n=i(`Move to…`);L(e,n)},$$slots:{default:!0}}),L(e,O)},$$slots:{trigger:!0,default:!0}}),c(O);var S=j(O,2),T=g(S,!0);c(n),h(()=>P(T,x(t))),L(e,n)}},{title:`From actions`,description:"`MenuActions` builds items from the same `Action` objects as the command palette, grouped by category, with their shortcuts and a check mark for selected actions.",source:`<script lang="ts">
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
`,component:function(e,t){D(t,!0);let n=_(`light`),S=_(``),a=[new k({id:`cut`,category:`Edit`,name:`Cut`,icon:G,shortcut:new M({key:`x`,mod:!0}),callback:()=>y(S,`Cut`)}),new k({id:`copy`,category:`Edit`,name:`Copy`,icon:l,shortcut:new M({key:`c`,mod:!0}),callback:()=>y(S,`Copied`)}),new k({id:`light`,category:`Theme`,name:`Light`,icon:V,selected:()=>x(n)===`light`,callback:()=>y(n,`light`)}),new k({id:`dark`,category:`Theme`,name:`Dark`,icon:z,selected:()=>x(n)===`dark`,callback:()=>y(n,`dark`)})];var d=ee(),v=Q(d);I(v,{trigger:(e,t=E)=>{N(e,b(t,{children:(e,t)=>{r();var n=i(`Actions`);L(e,n)},$$slots:{default:!0}}))},children:(e,t)=>{(function(e,t){D(t,!0);let n=f(()=>t.actions.reduce((e,t)=>{let n=e.at(-1);return n?.category!==t.category&&(n={category:t.category,actions:[],checkable:!1},e.push(n)),n.actions.push(t),n.checkable||=t.selected!==void 0,e},[]));var r=R(),i=$(r);w(i,17,()=>x(n),T,(e,t,n)=>{var r=X(),i=$(r),P=e=>{J(e,{})};O(i,e=>{n>0&&e(P)});var Q=j(i,2),R=e=>{A(e,{get label(){return x(t).category},children:(e,n)=>{Y(e,()=>x(t))},$$slots:{default:!0}})},S=e=>{Y(e,()=>x(t))};O(Q,e=>{x(t).category?e(R):e(S,-1)}),L(e,r)}),L(e,r),m()})(e,{get actions(){return a}})},$$slots:{trigger:!0,default:!0}});var u=j(v,2),C=g(u);c(d),h(()=>P(C,`Theme: ${x(n)??``}${(x(S)&&` · ${x(S)}`)??``}`)),L(e,d),m()}}],accessibility:["The trigger gets `aria-haspopup` and `aria-expanded`, and the menu is named by the trigger. Give an icon-only trigger a name, for example with a tooltip.",`Enter, Space or Down Arrow on the trigger opens the menu on its first item, and Up Arrow on its last. A click opens it with focus on the menu, ready for the arrow keys.`,`In the menu, the arrow keys, Home and End move between items, skipping disabled ones, and typing a letter jumps to the next item that starts with it. Enter or Space chooses an item.`,"Choosing a `keepOpen` item leaves the menu open with focus on the item, so people can toggle several in a row.",`Escape closes the menu and returns focus to the trigger, and Tab closes it and moves on, as in the ARIA menu button pattern.`,"Checked items are `menuitemcheckbox` with `aria-checked`, and a `MenuGroup` is a `group` labelled by its heading."],api:[{name:`Menu`,rows:[{name:`trigger`,type:`Snippet<[MenuTriggerProps]>`,description:`The button that opens the menu. Spread the props it receives onto it.`},{name:`children`,type:`Snippet`,description:`Menu items, groups and dividers.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the menu is showing.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"bottom-start"`,description:`Where the menu sits next to the trigger. It flips when there isn't room.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"lg"`,description:`The corner radius. The first and last items follow it, inset by the menu's padding, as Material 3's menus do.`},{name:`el`,type:`HTMLDivElement`,description:`Bindable. The menu element.`}]},{name:`MenuItem`,rows:[{name:`onSelect`,type:`() => void`,description:"Called when the item is chosen, after the menu closes and focus returns to the trigger. With `keepOpen`, the menu stays open and focus stays on the item."},{name:`checked`,type:`boolean`,description:`Makes the item checkable, with a check mark when true. Leave it out for plain items.`},{name:`keepOpen`,type:`boolean`,default:`false`,description:`Keeps the menu open when the item is chosen, for checkable items people toggle several of in a row.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"plain"`,description:`The text color. Use error for destructive actions.`},{name:`disabled`,type:`boolean`,default:`false`,description:`Shows the item but can't be chosen or focused.`},{name:`el`,type:`HTMLButtonElement`,description:"Bindable. The item's `<button>`."}]},{name:`MenuGroup, MenuDivider and MenuActions`,rows:[{name:`MenuGroup label`,type:`string`,description:`The heading shown above the group, which names it.`},{name:`MenuDivider`,type:`HTMLAttributes<HTMLHRElement>`,description:`A separator line between items or groups.`},{name:`MenuActions actions`,type:`Action[]`,description:`Renders a group of items for each category, in order, with dividers between them.`}],note:"Other attributes and event handlers pass through to each component's element: the menu, the item's `<button>`, the group or the `<hr>`."}]};export{n,J as r,o as t};