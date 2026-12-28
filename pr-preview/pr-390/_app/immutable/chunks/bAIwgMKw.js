import{n as e}from"./BLXQ4ufn.js";import{$,Dt as c,Et as r,H as i,L,O as o,P,Q,R as l,S,T,V,_t as x,a,bt as h,d,et as _,j,mt as y,n as b,p,pt as u,r as N,rt as O,t as g,tt as E,ut as D,w,wt as k,xt as A,z as t}from"./Cbzvd-rd.js";import{t as M}from"./MQictOQp.js";import{C,d as s,n as F}from"./B8bGonwP.js";import{n as I,r as ee,t as m}from"./CqVkjdTa.js";import{t as R}from"./DS7ahujN.js";import{t as te}from"./Ba1ex3d2.js";import{t as ne}from"./CI_nQLeC.js";import{t as re}from"./sp4MCs4t.js";import{t as ie}from"./BnylE5nm.js";import{t as ae}from"./CPpY5w9N.js";var z={name:`scissors`,size:24,node:[[`circle`,{cx:`6`,cy:`6`,r:`3`}],[`path`,{d:`M8.12 8.12 12 12`}],[`path`,{d:`M20 4 8.12 15.88`}],[`circle`,{cx:`6`,cy:`18`,r:`3`}],[`path`,{d:`M14.8 14.8 20 20`}]]};z.node;var B=new Set([`$$slots`,`$$events`,`$$legacy`]);function f(e,t){let n=b(t,B);re(e,N(()=>n,{get icon(){return z}}))}var H=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`class`]),U=t(`<hr/>`);function W(e,t){A(t,!0);let n=g(t,`el`,15),r=b(t,H);var i=U();d(i,e=>({class:e,...r}),[()=>C(`my-1`,t.class)]),a(i,e=>n(e),()=>n()),L(e,i),h()}var G=new Set([`$$slots`,`$$events`,`$$legacy`,`label`,`children`,`el`,`class`]),K=t(`<div><div class="px-4 pt-2 pb-1 text-xs font-medium text-m3-on-surface-variant"> </div> <!></div>`);function q(e,t){let n=V();A(t,!0);let r=g(t,`el`,15),i=b(t,G);var o=K();d(o,e=>({role:`group`,"aria-labelledby":`${n}-label`,class:e,...i}),[()=>C(`not-last:[--menu-radius:0px]`,t.class)]);var l=Q(o),S=_(l,!0),T=E(l,2);j(T,()=>t.children),c(o),a(o,e=>r(e),()=>r()),D(()=>{p(l,`id`,`${n}-label`),P(S,t.label)}),L(e,o),h()}var J=(e,t)=>{let n=()=>(t?.()).actions;var r=l(),i=$(r);w(i,16,n,e=>e,(e,n)=>{{let r=x(()=>!n.enabled()),i=x(()=>(t?.()).checkable?n.selected?.()??!1:void 0);I(e,{get onSelect(){return n.callback},get title(){return n.description},get disabled(){return O(r)},get checked(){return O(i)},children:(e,t)=>{var r=Y(),i=$(r);S(i,()=>n.icon,(e,t)=>{t(e,{size:20,class:`shrink-0`})});var Q=E(i),l=E(Q),T=e=>{R(e,{get shortcut(){return n.shortcut},class:`ml-auto pl-4`})};o(l,e=>{n.shortcut&&e(T)}),D(()=>P(Q,` ${n.name??``} `)),L(e,r)},$$slots:{default:!0}})}}),L(e,r)},Y=t(`<!> <!>`,1),oe=t(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),se=t(`<!> <!> <!>`,1),X=t(`<div class="flex flex-col items-center gap-3"><div class="flex items-center gap-1"><span class="text-sm">Quarterly plan</span> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`),ce=t(`View <!>`,1),Z=t(`<!> <!> <!>`,1),le=t(`<!> <!>`,1),ue=t(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),n=e({docs:()=>v}),v={intro:"Menus offer a list of actions or choices from a button. Pass the button as the `trigger` snippet and the items as children.",examples:[{title:`Checkable items and groups`,description:"A `checked` item shows a check mark and tells screen readers whether it's on. Choosing an item closes the menu; add `keepOpen` to items people toggle several of in a row, like the Show options here. `MenuGroup` labels a set of items, and `MenuDivider` separates groups.",source:`<script lang="ts">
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
`,component:function(e){let t=y(`name`),n=y(!1),o=y(!0);var l=ue(),S=Q(l);m(S,{trigger:(e,t=k)=>{F(e,N(t,{variant:`tonal`,children:(e,t)=>{r();var n=ce(),i=E($(n));ae(i,{size:20}),L(e,n)},$$slots:{default:!0}}))},children:(e,P)=>{var Q=Z(),l=$(Q);q(l,{label:`Sort by`,children:(e,n)=>{var o=Z(),P=$(o);{let e=x(()=>O(t)===`name`);I(P,{get checked(){return O(e)},onSelect:()=>u(t,`name`),children:(e,t)=>{r();var n=i(`Name`);L(e,n)},$$slots:{default:!0}})}var Q=E(P,2);{let e=x(()=>O(t)===`modified`);I(Q,{get checked(){return O(e)},onSelect:()=>u(t,`modified`),children:(e,t)=>{r();var n=i(`Date modified`);L(e,n)},$$slots:{default:!0}})}var l=E(Q,2);{let e=x(()=>O(t)===`size`);I(l,{get checked(){return O(e)},onSelect:()=>u(t,`size`),children:(e,t)=>{r();var n=i(`Size`);L(e,n)},$$slots:{default:!0}})}L(e,o)},$$slots:{default:!0}});var S=E(l,2);W(S,{}),q(E(S,2),{label:`Show`,children:(e,t)=>{var P=le(),Q=$(P);I(Q,{get checked(){return O(n)},keepOpen:!0,onSelect:()=>u(n,!O(n)),children:(e,t)=>{r();var n=i(`Hidden files`);L(e,n)},$$slots:{default:!0}});var l=E(Q,2);I(l,{get checked(){return O(o)},keepOpen:!0,onSelect:()=>u(o,!O(o)),children:(e,t)=>{r();var n=i(`File extensions`);L(e,n)},$$slots:{default:!0}}),L(e,P)},$$slots:{default:!0}}),L(e,Q)},$$slots:{trigger:!0,default:!0}});var T=E(S,2),V=_(T);c(l),D(()=>P(V,`Sorted by ${O(t)??``}${O(n)?`, hidden files shown`:``}${O(o)?``:`, extensions hidden`}`)),L(e,l)}},{title:`Icon button trigger`,description:"The `trigger` snippet receives props to spread on any button, including an icon button named by its tooltip. Disabled items are skipped by the arrow keys.",source:`<script lang="ts">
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
`,component:function(e){let t=y(`No action yet`);var n=X(),o=Q(n),l=E(Q(o),2);m(l,{placement:`bottom-end`,trigger:(e,t=k)=>{F(e,N(t,{variant:`plain`,get icon(){return ee},tooltip:`More actions`}))},children:(e,n)=>{var o=se(),P=$(o);I(P,{onSelect:()=>u(t,`Shared`),children:(e,t)=>{r();var n=i(`Share`);L(e,n)},$$slots:{default:!0}});var Q=E(P,2);I(Q,{onSelect:()=>u(t,`Archived`),children:(e,t)=>{r();var n=i(`Archive`);L(e,n)},$$slots:{default:!0}});var l=E(Q,2);I(l,{disabled:!0,children:(e,t)=>{r();var n=i(`Move to…`);L(e,n)},$$slots:{default:!0}}),L(e,o)},$$slots:{trigger:!0,default:!0}}),c(o);var S=E(o,2),T=_(S,!0);c(n),D(()=>P(T,O(t))),L(e,n)}},{title:`From actions`,description:"`MenuActions` builds items from the same `Action` objects as the command palette, grouped by category, with their shortcuts and a check mark for selected actions.",source:`<script lang="ts">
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
`,component:function(e,t){A(t,!0);let n=y(`light`),S=y(``),V=[new M({id:`cut`,category:`Edit`,name:`Cut`,icon:f,shortcut:new s({key:`x`,mod:!0}),callback:()=>u(S,`Cut`)}),new M({id:`copy`,category:`Edit`,name:`Copy`,icon:te,shortcut:new s({key:`c`,mod:!0}),callback:()=>u(S,`Copied`)}),new M({id:`light`,category:`Theme`,name:`Light`,icon:ie,selected:()=>O(n)===`light`,callback:()=>u(n,`light`)}),new M({id:`dark`,category:`Theme`,name:`Dark`,icon:ne,selected:()=>O(n)===`dark`,callback:()=>u(n,`dark`)})];var a=oe(),d=Q(a);m(d,{trigger:(e,t=k)=>{F(e,N(t,{children:(e,t)=>{r();var n=i(`Actions`);L(e,n)},$$slots:{default:!0}}))},children:(e,t)=>{(function(e,t){A(t,!0);let n=x(()=>t.actions.reduce((e,t)=>{let n=e.at(-1);return n?.category!==t.category&&(n={category:t.category,actions:[],checkable:!1},e.push(n)),n.actions.push(t),n.checkable||=t.selected!==void 0,e},[]));var r=l(),i=$(r);w(i,17,()=>O(n),T,(e,t,n)=>{var r=Y(),i=$(r),P=e=>{W(e,{})};o(i,e=>{n>0&&e(P)});var Q=E(i,2),l=e=>{q(e,{get label(){return O(t).category},children:(e,n)=>{J(e,()=>O(t))},$$slots:{default:!0}})},S=e=>{J(e,()=>O(t))};o(Q,e=>{O(t).category?e(l):e(S,-1)}),L(e,r)}),L(e,r),h()})(e,{get actions(){return V}})},$$slots:{trigger:!0,default:!0}});var j=E(d,2),b=_(j);c(a),D(()=>P(b,`Theme: ${O(n)??``}${(O(S)&&` · ${O(S)}`)??``}`)),L(e,a),h()}}],accessibility:["The trigger gets `aria-haspopup` and `aria-expanded`, and the menu is named by the trigger. Give an icon-only trigger a name, for example with a tooltip.",`Enter, Space or Down Arrow on the trigger opens the menu on its first item, and Up Arrow on its last. A click opens it with focus on the menu, ready for the arrow keys.`,`In the menu, the arrow keys, Home and End move between items, skipping disabled ones, and typing a letter jumps to the next item that starts with it. Enter or Space chooses an item.`,"Choosing a `keepOpen` item leaves the menu open with focus on the item, so people can toggle several in a row.",`Escape closes the menu and returns focus to the trigger, and Tab closes it and moves on, as in the ARIA menu button pattern.`,"Checked items are `menuitemcheckbox` with `aria-checked`, and a `MenuGroup` is a `group` labelled by its heading."],api:[{name:`Menu`,rows:[{name:`trigger`,type:`Snippet<[MenuTriggerProps]>`,description:`The button that opens the menu. Spread the props it receives onto it.`},{name:`children`,type:`Snippet`,description:`Menu items, groups and dividers.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the menu is showing.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"bottom-start"`,description:`Where the menu sits next to the trigger. It flips when there isn't room.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"lg"`,description:`The corner radius. The first and last items follow it, inset by the menu's padding, as Material 3's menus do.`},{name:`el`,type:`HTMLDivElement`,description:`Bindable. The menu element.`}]},{name:`MenuItem`,rows:[{name:`onSelect`,type:`() => void`,description:"Called when the item is chosen, after the menu closes and focus returns to the trigger. With `keepOpen`, the menu stays open and focus stays on the item."},{name:`checked`,type:`boolean`,description:`Makes the item checkable, with a check mark when true. Leave it out for plain items.`},{name:`keepOpen`,type:`boolean`,default:`false`,description:`Keeps the menu open when the item is chosen, for checkable items people toggle several of in a row.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"plain"`,description:`The text color. Use error for destructive actions.`},{name:`disabled`,type:`boolean`,default:`false`,description:`Shows the item but can't be chosen or focused.`},{name:`el`,type:`HTMLButtonElement`,description:"Bindable. The item's `<button>`."}]},{name:`MenuGroup, MenuDivider and MenuActions`,rows:[{name:`MenuGroup label`,type:`string`,description:`The heading shown above the group, which names it.`},{name:`MenuDivider`,type:`HTMLAttributes<HTMLHRElement>`,description:`A separator line between items or groups.`},{name:`MenuActions actions`,type:`Action[]`,description:`Renders a group of items for each category, in order, with dividers between them.`}],note:"Other attributes and event handlers pass through to each component's element: the menu, the item's `<button>`, the group or the `<hr>`."}]};export{n,W as r,v as t};