import{n as e}from"./BLXQ4ufn.js";import{$,C as l,Ct as r,D,Et as a,I,L,N,Q,R as t,Tt as M,V,Z,a as m,bt as h,et as g,ft as _,gt as v,lt as y,n as b,nt as x,pt as S,r as j,t as E,u,w,x as i,yt as O}from"./5qOUCoW0.js";import{n as k,t as A}from"./KY1fxjaJ.js";import{C,d,n as c}from"./CDzUtwvK.js";import{n as P,r as F,t as o}from"./C8Fc52vA.js";import{t as s}from"./CV_BwdF0.js";import{t as R}from"./BtceLJO8.js";import{t as z}from"./RWeqJEdP.js";import{t as B}from"./BTmhJeIi.js";import{t as f}from"./rbe2prCT.js";import{t as H}from"./GfCbkm0W.js";var U={name:`scissors`,size:24,node:[[`circle`,{cx:`6`,cy:`6`,r:`3`}],[`path`,{d:`M8.12 8.12 12 12`}],[`path`,{d:`M20 4 8.12 15.88`}],[`circle`,{cx:`6`,cy:`18`,r:`3`}],[`path`,{d:`M14.8 14.8 20 20`}]]};U.node;var W=new Set([`$$slots`,`$$events`,`$$legacy`]);function G(e,t){let n=b(t,W);B(e,j(()=>n,{get icon(){return U}}))}var K=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`class`]),q=t(`<hr/>`);function J(e,t){h(t,!0);let n=E(t,`el`,15),r=b(t,K);var D=q();u(D,e=>({class:e,...r}),[()=>C(`my-1`,t.class)]),m(D,e=>n(e),()=>n()),I(e,D),O()}var Y=(e,t)=>{let n=()=>(t?.()).actions;var r=L(),a=Q(r);l(a,16,n,e=>e,(e,n)=>{{let r=v(()=>!n.enabled()),a=v(()=>(t?.()).checkable?n.selected?.()??!1:void 0);P(e,{get onSelect(){return n.callback},get title(){return n.description},get disabled(){return x(r)},get checked(){return x(a)},children:(e,t)=>{var r=X(),a=Q(r);i(a,()=>n.icon,(e,t)=>{t(e,{size:20,class:`shrink-0`})});var L=g(a),$=g(L),M=e=>{s(e,{get shortcut(){return n.shortcut},class:`ml-auto pl-4`})};D($,e=>{n.shortcut&&e(M)}),y(()=>N(L,` ${n.name??``} `)),I(e,r)},$$slots:{default:!0}})}}),I(e,r)},X=t(`<!> <!>`,1),ee=t(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),te=t(`<!> <!> <!>`,1),ne=t(`<div class="flex flex-col items-center gap-3"><div class="flex items-center gap-1"><span class="text-sm">Quarterly plan</span> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`),re=t(`View <!>`,1),p=t(`<!> <!> <!>`,1),ie=t(`<!> <!>`,1),ae=t(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),n=e({docs:()=>T}),T={intro:"Menus offer a list of actions or choices from a button. Pass the button as the `trigger` snippet and the items as children.",examples:[{title:`Checkable items and groups`,description:"A `checked` item shows a check mark and tells screen readers whether it's on. Choosing an item closes the menu; add `keepOpen` to items people toggle several of in a row, like the Show options here. `MenuGroup` labels a set of items, and `MenuDivider` separates groups.",source:`<script lang="ts">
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
`,component:function(e){let t=S(`name`),n=S(!1),D=S(!0);var L=ae(),m=Z(L);o(m,{trigger:(e,t=r)=>{c(e,j(t,{variant:`tonal`,children:(e,t)=>{M();var n=re(),r=g(Q(n));H(r,{size:20}),I(e,n)},$$slots:{default:!0}}))},children:(e,r)=>{var a=p(),L=Q(a);A(L,{label:`Sort by`,children:(e,n)=>{var r=p(),D=Q(r);{let e=v(()=>x(t)===`name`);P(D,{get checked(){return x(e)},onSelect:()=>_(t,`name`),children:(e,t)=>{M();var n=V(`Name`);I(e,n)},$$slots:{default:!0}})}var a=g(D,2);{let e=v(()=>x(t)===`modified`);P(a,{get checked(){return x(e)},onSelect:()=>_(t,`modified`),children:(e,t)=>{M();var n=V(`Date modified`);I(e,n)},$$slots:{default:!0}})}var L=g(a,2);{let e=v(()=>x(t)===`size`);P(L,{get checked(){return x(e)},onSelect:()=>_(t,`size`),children:(e,t)=>{M();var n=V(`Size`);I(e,n)},$$slots:{default:!0}})}I(e,r)},$$slots:{default:!0}});var N=g(L,2);J(N,{});var $=g(N,2);A($,{label:`Show`,children:(e,t)=>{var r=ie(),a=Q(r);P(a,{get checked(){return x(n)},keepOpen:!0,onSelect:()=>_(n,!x(n)),children:(e,t)=>{M();var n=V(`Hidden files`);I(e,n)},$$slots:{default:!0}});var L=g(a,2);P(L,{get checked(){return x(D)},keepOpen:!0,onSelect:()=>_(D,!x(D)),children:(e,t)=>{M();var n=V(`File extensions`);I(e,n)},$$slots:{default:!0}}),I(e,r)},$$slots:{default:!0}}),I(e,a)},$$slots:{trigger:!0,default:!0}});var h=g(m,2),b=$(h);a(L),y(()=>N(b,`Sorted by ${x(t)??``}${x(n)?`, hidden files shown`:``}${x(D)?``:`, extensions hidden`}`)),I(e,L)}},{title:`Icon button trigger`,description:"The `trigger` snippet receives props to spread on any button, including an icon button named by its tooltip. Disabled items are skipped by the arrow keys.",source:`<script lang="ts">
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
`,component:function(e){let t=S(`No action yet`);var n=ne(),D=Z(n),L=g(Z(D),2);o(L,{placement:`bottom-end`,trigger:(e,t=r)=>{c(e,j(t,{variant:`plain`,get icon(){return F},tooltip:`More actions`}))},children:(e,n)=>{var r=te(),D=Q(r);P(D,{onSelect:()=>_(t,`Shared`),children:(e,t)=>{M();var n=V(`Share`);I(e,n)},$$slots:{default:!0}});var a=g(D,2);P(a,{onSelect:()=>_(t,`Archived`),children:(e,t)=>{M();var n=V(`Archive`);I(e,n)},$$slots:{default:!0}});var L=g(a,2);P(L,{disabled:!0,children:(e,t)=>{M();var n=V(`Move to…`);I(e,n)},$$slots:{default:!0}}),I(e,r)},$$slots:{trigger:!0,default:!0}}),a(D);var m=g(D,2),h=$(m,!0);a(n),y(()=>N(h,x(t))),I(e,n)}},{title:`From actions`,description:"`MenuActions` builds items from the same `Action` objects as the command palette, grouped by category, with their shortcuts and a check mark for selected actions.",source:`<script lang="ts">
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
`,component:function(e,t){h(t,!0);let n=S(`light`),m=S(``),b=[new k({id:`cut`,category:`Edit`,name:`Cut`,icon:G,shortcut:new d({key:`x`,mod:!0}),callback:()=>_(m,`Cut`)}),new k({id:`copy`,category:`Edit`,name:`Copy`,icon:R,shortcut:new d({key:`c`,mod:!0}),callback:()=>_(m,`Copied`)}),new k({id:`light`,category:`Theme`,name:`Light`,icon:f,selected:()=>x(n)===`light`,callback:()=>_(n,`light`)}),new k({id:`dark`,category:`Theme`,name:`Dark`,icon:z,selected:()=>x(n)===`dark`,callback:()=>_(n,`dark`)})];var E=ee(),u=Z(E);o(u,{trigger:(e,t=r)=>{c(e,j(t,{children:(e,t)=>{M();var n=V(`Actions`);I(e,n)},$$slots:{default:!0}}))},children:(e,t)=>{(function(e,t){h(t,!0);let n=v(()=>t.actions.reduce((e,t)=>{let n=e.at(-1);return n?.category!==t.category&&(n={category:t.category,actions:[],checkable:!1},e.push(n)),n.actions.push(t),n.checkable||=t.selected!==void 0,e},[]));var r=L(),a=Q(r);l(a,17,()=>x(n),w,(e,t,n)=>{var r=X(),a=Q(r),L=e=>{J(e,{})};D(a,e=>{n>0&&e(L)});var N=g(a,2),$=e=>{A(e,{get label(){return x(t).category},children:(e,n)=>{Y(e,()=>x(t))},$$slots:{default:!0}})},M=e=>{Y(e,()=>x(t))};D(N,e=>{x(t).category?e($):e(M,-1)}),I(e,r)}),I(e,r),O()})(e,{get actions(){return b}})},$$slots:{trigger:!0,default:!0}});var i=g(u,2),C=$(i);a(E),y(()=>N(C,`Theme: ${x(n)??``}${(x(m)&&` · ${x(m)}`)??``}`)),I(e,E),O()}}],accessibility:["The trigger gets `aria-haspopup` and `aria-expanded`, and the menu is named by the trigger. Give an icon-only trigger a name, for example with a tooltip.",`Enter, Space or Down Arrow on the trigger opens the menu on its first item, and Up Arrow on its last. A click opens it with focus on the menu, ready for the arrow keys.`,`In the menu, the arrow keys, Home and End move between items, skipping disabled ones, and typing a letter jumps to the next item that starts with it. Enter or Space chooses an item.`,"Choosing a `keepOpen` item leaves the menu open with focus on the item, so people can toggle several in a row.",`Escape closes the menu and returns focus to the trigger, and Tab closes it and moves on, as in the ARIA menu button pattern.`,"Checked items are `menuitemcheckbox` with `aria-checked`, and a `MenuGroup` is a `group` labelled by its heading."],api:[{name:`Menu`,rows:[{name:`trigger`,type:`Snippet<[MenuTriggerProps]>`,description:`The button that opens the menu. Spread the props it receives onto it.`},{name:`children`,type:`Snippet`,description:`Menu items, groups and dividers.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the menu is showing.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"bottom-start"`,description:`Where the menu sits next to the trigger. It flips when there isn't room.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"lg"`,description:`The corner radius. The first and last items follow it, inset by the menu's padding, as Material 3's menus do.`},{name:`el`,type:`HTMLDivElement`,description:`Bindable. The menu element.`}]},{name:`MenuItem`,rows:[{name:`onSelect`,type:`() => void`,description:"Called when the item is chosen, after the menu closes and focus returns to the trigger. With `keepOpen`, the menu stays open and focus stays on the item."},{name:`checked`,type:`boolean`,description:`Makes the item checkable, with a check mark when true. Leave it out for plain items.`},{name:`keepOpen`,type:`boolean`,default:`false`,description:`Keeps the menu open when the item is chosen, for checkable items people toggle several of in a row.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"plain"`,description:`The text color. Use error for destructive actions.`},{name:`disabled`,type:`boolean`,default:`false`,description:`Shows the item but can't be chosen or focused.`},{name:`el`,type:`HTMLButtonElement`,description:"Bindable. The item's `<button>`."}]},{name:`MenuGroup, MenuDivider and MenuActions`,rows:[{name:`MenuGroup label`,type:`string`,description:`The heading shown above the group, which names it.`},{name:`MenuDivider`,type:`HTMLAttributes<HTMLHRElement>`,description:`A separator line between items or groups.`},{name:`MenuActions actions`,type:`Action[]`,description:`Renders a group of items for each category, in order, with dividers between them.`}],note:"Other attributes and event handlers pass through to each component's element: the menu, the item's `<button>`, the group or the `<hr>`."}]};export{n,J as r,T as t};