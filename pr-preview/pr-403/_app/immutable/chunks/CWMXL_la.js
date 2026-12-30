import{n as e}from"./BLXQ4ufn.js";import{$,C as l,D,Dt as i,Et as f,H,L,P,Q,R,_t as M,a,bt as p,et as m,mt as h,n as g,pt as _,r,rt as y,t as b,tt as E,u,ut as j,w,wt as T,x,xt as v,z as t}from"./BfAz6tnD.js";import{n as k,t as A}from"./DYm6I_US.js";import{C,d,n as N}from"./gkDgEVcP.js";import{n as c,r as F,t as I}from"./tFDMqsCF.js";import{t as s}from"./CA-SRG-2.js";import{n as S}from"./T4tCfxon.js";import{t as z}from"./Bia-djXS.js";import{t as B}from"./o8BwM5Yy.js";import{t as V}from"./BG3ZKLY2.js";import{t as o}from"./iN8hpBp8.js";var U={name:`scissors`,size:24,node:[[`circle`,{cx:`6`,cy:`6`,r:`3`}],[`path`,{d:`M8.12 8.12 12 12`}],[`path`,{d:`M20 4 8.12 15.88`}],[`circle`,{cx:`6`,cy:`18`,r:`3`}],[`path`,{d:`M14.8 14.8 20 20`}]]};U.node;var W=new Set([`$$slots`,`$$events`,`$$legacy`]);function G(e,t){let n=g(t,W);B(e,r(()=>n,{get icon(){return U}}))}var K=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`class`]),q=t(`<hr/>`);function J(e,t){v(t,!0);let n=b(t,`el`,15),D=g(t,K);var i=q();u(i,e=>({class:e,...D}),[()=>C(`my-1`,t.class)]),a(i,e=>n(e),()=>n()),L(e,i),p()}var Y=(e,t)=>{let n=()=>(t?.()).actions;var i=R(),f=$(i);l(f,16,n,e=>e,(e,n)=>{{let i=M(()=>!n.enabled()),f=M(()=>(t?.()).checkable?n.selected?.()??!1:void 0);c(e,{get onSelect(){return n.callback},get title(){return n.description},get disabled(){return y(i)},get checked(){return y(f)},children:(e,t)=>{var i=X(),f=$(i);x(f,()=>n.icon,(e,t)=>{t(e,{size:20,class:`shrink-0`})});var H=E(f),Q=E(H),R=e=>{s(e,{get shortcut(){return n.shortcut},class:`ml-auto pl-4`})};D(Q,e=>{n.shortcut&&e(R)}),j(()=>P(H,` ${n.name??``} `)),L(e,i)},$$slots:{default:!0}})}}),L(e,i)},X=t(`<!> <!>`,1),ee=t(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),te=t(`<!> <!> <!>`,1),ne=t(`<div class="flex flex-col items-center gap-3"><div class="flex items-center gap-1"><span class="text-sm">Quarterly plan</span> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`),re=t(`View <!>`,1),Z=t(`<!> <!> <!>`,1),ie=t(`<!> <!>`,1),ae=t(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),n=e({docs:()=>O}),O={intro:"Menus offer a list of actions or choices from a button. Pass the button as the `trigger` snippet and the items as children.",examples:[{title:`Checkable items and groups`,description:"A `checked` item shows a check mark and tells screen readers whether it's on. Choosing an item closes the menu; add `keepOpen` to items people toggle several of in a row, like the Show options here. `MenuGroup` labels a set of items, and `MenuDivider` separates groups.",source:`<script lang="ts">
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
`,component:function(e){let t=h(`name`),n=h(!1),D=h(!0);var R=ae(),a=Q(R);I(a,{trigger:(e,t=T)=>{N(e,r(t,{variant:`tonal`,children:(e,t)=>{f();var n=re(),D=E($(n));o(D,{size:20}),L(e,n)},$$slots:{default:!0}}))},children:(e,i)=>{var P=Z(),Q=$(P);A(Q,{label:`Sort by`,children:(e,n)=>{var D=Z(),i=$(D);{let e=M(()=>y(t)===`name`);c(i,{get checked(){return y(e)},onSelect:()=>_(t,`name`),children:(e,t)=>{f();var n=H(`Name`);L(e,n)},$$slots:{default:!0}})}var P=E(i,2);{let e=M(()=>y(t)===`modified`);c(P,{get checked(){return y(e)},onSelect:()=>_(t,`modified`),children:(e,t)=>{f();var n=H(`Date modified`);L(e,n)},$$slots:{default:!0}})}var Q=E(P,2);{let e=M(()=>y(t)===`size`);c(Q,{get checked(){return y(e)},onSelect:()=>_(t,`size`),children:(e,t)=>{f();var n=H(`Size`);L(e,n)},$$slots:{default:!0}})}L(e,D)},$$slots:{default:!0}});var R=E(Q,2);J(R,{});var a=E(R,2);A(a,{label:`Show`,children:(e,t)=>{var i=ie(),P=$(i);c(P,{get checked(){return y(n)},keepOpen:!0,onSelect:()=>_(n,!y(n)),children:(e,t)=>{f();var n=H(`Hidden files`);L(e,n)},$$slots:{default:!0}});var Q=E(P,2);c(Q,{get checked(){return y(D)},keepOpen:!0,onSelect:()=>_(D,!y(D)),children:(e,t)=>{f();var n=H(`File extensions`);L(e,n)},$$slots:{default:!0}}),L(e,i)},$$slots:{default:!0}}),L(e,P)},$$slots:{trigger:!0,default:!0}});var p=E(a,2),g=m(p);i(R),j(()=>P(g,`Sorted by ${y(t)??``}${y(n)?`, hidden files shown`:``}${y(D)?``:`, extensions hidden`}`)),L(e,R)}},{title:`Icon button trigger`,description:"The `trigger` snippet receives props to spread on any button, including an icon button named by its tooltip. Disabled items are skipped by the arrow keys.",source:`<script lang="ts">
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
`,component:function(e){let t=h(`No action yet`);var n=ne(),D=Q(n),R=E(Q(D),2);I(R,{placement:`bottom-end`,trigger:(e,t=T)=>{N(e,r(t,{variant:`plain`,get icon(){return F},tooltip:`More actions`}))},children:(e,n)=>{var D=te(),i=$(D);c(i,{onSelect:()=>_(t,`Shared`),children:(e,t)=>{f();var n=H(`Share`);L(e,n)},$$slots:{default:!0}});var P=E(i,2);c(P,{onSelect:()=>_(t,`Archived`),children:(e,t)=>{f();var n=H(`Archive`);L(e,n)},$$slots:{default:!0}});var Q=E(P,2);c(Q,{disabled:!0,children:(e,t)=>{f();var n=H(`Move to…`);L(e,n)},$$slots:{default:!0}}),L(e,D)},$$slots:{trigger:!0,default:!0}}),i(D);var M=E(D,2),a=m(M,!0);i(n),j(()=>P(a,y(t))),L(e,n)}},{title:`From actions`,description:"`MenuActions` builds items from the same `Action` objects as the command palette, grouped by category, with their shortcuts and a check mark for selected actions.",source:`<script lang="ts">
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
`,component:function(e,t){v(t,!0);let n=h(`light`),a=h(``),g=[new k({id:`cut`,category:`Edit`,name:`Cut`,icon:G,shortcut:new d({key:`x`,mod:!0}),callback:()=>_(a,`Cut`)}),new k({id:`copy`,category:`Edit`,name:`Copy`,icon:S,shortcut:new d({key:`c`,mod:!0}),callback:()=>_(a,`Copied`)}),new k({id:`light`,category:`Theme`,name:`Light`,icon:V,selected:()=>y(n)===`light`,callback:()=>_(n,`light`)}),new k({id:`dark`,category:`Theme`,name:`Dark`,icon:z,selected:()=>y(n)===`dark`,callback:()=>_(n,`dark`)})];var b=ee(),u=Q(b);I(u,{trigger:(e,t=T)=>{N(e,r(t,{children:(e,t)=>{f();var n=H(`Actions`);L(e,n)},$$slots:{default:!0}}))},children:(e,t)=>{(function(e,t){v(t,!0);let n=M(()=>t.actions.reduce((e,t)=>{let n=e.at(-1);return n?.category!==t.category&&(n={category:t.category,actions:[],checkable:!1},e.push(n)),n.actions.push(t),n.checkable||=t.selected!==void 0,e},[]));var i=R(),f=$(i);l(f,17,()=>y(n),w,(e,t,n)=>{var i=X(),f=$(i),H=e=>{J(e,{})};D(f,e=>{n>0&&e(H)});var P=E(f,2),Q=e=>{A(e,{get label(){return y(t).category},children:(e,n)=>{Y(e,()=>y(t))},$$slots:{default:!0}})},R=e=>{Y(e,()=>y(t))};D(P,e=>{y(t).category?e(Q):e(R,-1)}),L(e,i)}),L(e,i),p()})(e,{get actions(){return g}})},$$slots:{trigger:!0,default:!0}});var x=E(u,2),C=m(x);i(b),j(()=>P(C,`Theme: ${y(n)??``}${(y(a)&&` · ${y(a)}`)??``}`)),L(e,b),p()}}],accessibility:["The trigger gets `aria-haspopup` and `aria-expanded`, and the menu is named by the trigger. Give an icon-only trigger a name, for example with a tooltip.",`Enter, Space or Down Arrow on the trigger opens the menu on its first item, and Up Arrow on its last. A click opens it with focus on the menu, ready for the arrow keys.`,`In the menu, the arrow keys, Home and End move between items, skipping disabled ones, and typing a letter jumps to the next item that starts with it. Enter or Space chooses an item.`,"Choosing a `keepOpen` item leaves the menu open with focus on the item, so people can toggle several in a row.",`Escape closes the menu and returns focus to the trigger, and Tab closes it and moves on, as in the ARIA menu button pattern.`,"Checked items are `menuitemcheckbox` with `aria-checked`, and a `MenuGroup` is a `group` labelled by its heading."],api:[{name:`Menu`,rows:[{name:`trigger`,type:`Snippet<[MenuTriggerProps]>`,description:`The button that opens the menu. Spread the props it receives onto it.`},{name:`children`,type:`Snippet`,description:`Menu items, groups and dividers.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the menu is showing.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"bottom-start"`,description:`Where the menu sits next to the trigger. It flips when there isn't room.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"lg"`,description:`The corner radius. The first and last items follow it, inset by the menu's padding, as Material 3's menus do.`},{name:`el`,type:`HTMLDivElement`,description:`Bindable. The menu element.`}]},{name:`MenuItem`,rows:[{name:`onSelect`,type:`() => void`,description:"Called when the item is chosen, after the menu closes and focus returns to the trigger. With `keepOpen`, the menu stays open and focus stays on the item."},{name:`checked`,type:`boolean`,description:`Makes the item checkable, with a check mark when true. Leave it out for plain items.`},{name:`keepOpen`,type:`boolean`,default:`false`,description:`Keeps the menu open when the item is chosen, for checkable items people toggle several of in a row.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"plain"`,description:`The text color. Use error for destructive actions.`},{name:`disabled`,type:`boolean`,default:`false`,description:`Shows the item but can't be chosen or focused.`},{name:`el`,type:`HTMLButtonElement`,description:"Bindable. The item's `<button>`."}]},{name:`MenuGroup, MenuDivider and MenuActions`,rows:[{name:`MenuGroup label`,type:`string`,description:`The heading shown above the group, which names it.`},{name:`MenuDivider`,type:`HTMLAttributes<HTMLHRElement>`,description:`A separator line between items or groups.`},{name:`MenuActions actions`,type:`Action[]`,description:`Renders a group of items for each category, in order, with dividers between them.`}],note:"Other attributes and event handlers pass through to each component's element: the menu, the item's `<button>`, the group or the `<hr>`."}]};export{n,J as r,O as t};