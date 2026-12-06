import{n as e}from"./XKyaHtl9.js";import{A as t,D as n,E as r,F as i,G as a,H as o,K as s,M as c,Q as l,St as u,Tt as d,U as f,V as p,_t as m,a as h,bt as g,ct as _,d as v,dt as y,ft as b,it as ee,k as x,lt as S,mt as C,n as w,ot as T,p as E,r as D,rt as O,st as k,t as A,w as j,xt as M,yt as N}from"./DE1w6tlj.js";import{t as P}from"./BOnposW7.js";import{b as F,g as I,i as te,l as L,n as R,v as z,y as ne}from"./CRQpPrUW.js";import{t as B}from"./DEFAW93O.js";import{n as V,t as H}from"./BY_CyA74.js";import{t as re}from"./J6m13OiC.js";import{n as U}from"./CPVBTvBZ.js";import{t as ie}from"./DYOYbcG3.js";import{t as ae}from"./BnNDtNOc.js";var W={name:`ellipsis-vertical`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`1`}],[`circle`,{cx:`12`,cy:`5`,r:`1`}],[`circle`,{cx:`12`,cy:`19`,r:`1`}]],aliases:[`more-vertical`]};W.node;var oe=new Set([`$$slots`,`$$events`,`$$legacy`]);function se(e,t){let n=w(t,oe);U(e,D(()=>n,{get icon(){return W}}))}var G={name:`scissors`,size:24,node:[[`circle`,{cx:`6`,cy:`6`,r:`3`}],[`path`,{d:`M8.12 8.12 12 12`}],[`path`,{d:`M20 4 8.12 15.88`}],[`circle`,{cx:`6`,cy:`18`,r:`3`}],[`path`,{d:`M14.8 14.8 20 20`}]]};G.node;var ce=new Set([`$$slots`,`$$events`,`$$legacy`]);function le(e,t){let n=w(t,ce);U(e,D(()=>n,{get icon(){return G}}))}var ue=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`class`]),de=f(`<hr/>`);function K(e,t){g(t,!0);let n=A(t,`el`,15),r=w(t,ue);var i=de();v(i,e=>({class:e,...r}),[()=>F(`my-1`,t.class)]),h(i,e=>n(e),()=>n()),p(e,i),N()}var fe=new Set([`$$slots`,`$$events`,`$$legacy`,`label`,`children`,`el`,`class`]),pe=f(`<div><div class="px-3 pt-2 pb-1 text-xs font-medium text-m3-on-surface-variant"> </div> <!></div>`);function q(e,t){let n=a();g(t,!0);let r=A(t,`el`,15),o=w(t,fe);var s=pe();v(s,e=>({role:`group`,"aria-labelledby":`${n}-label`,class:e,...o}),[()=>F(t.class)]);var l=T(s),d=_(l,!0),f=S(l,2);c(f,()=>t.children),u(s),h(s,e=>r(e),()=>r()),O(()=>{E(l,`id`,`${n}-label`),i(d,t.label)}),p(e,s),N()}var[me,he]=m(),ge=new Set([`$$slots`,`$$events`,`$$legacy`,`onSelect`,`checked`,`keepOpen`,`children`,`el`,`color`,`class`]),_e=f(`<button><!> <!></button>`);function J(e,t){g(t,!0);let n=A(t,`keepOpen`,3,!1),r=A(t,`el`,15),i=A(t,`color`,3,`plain`),a=w(t,ge),o=me();var s=_e();v(s,(e,n)=>({type:`button`,role:t.checked===void 0?`menuitem`:`menuitemcheckbox`,"aria-checked":t.checked,tabindex:-1,class:e,...n}),[()=>F(I({color:i()}),`m3-menu-item w-full text-left focus:bg-current/10`,t.class),()=>z({onclick:()=>{n()||o.close(),t.onSelect?.()},onpointermove:()=>{r()&&!r().disabled&&document.activeElement!==r()&&r().focus()}},a)]);var d=T(s),f=e=>{{let n=C(()=>F(`shrink-0`,!t.checked&&`invisible`));V(e,{size:16,get class(){return l(n)}})}};x(d,e=>{t.checked!==void 0&&e(f)});var m=S(d,2);c(m,()=>t.children),u(s),h(s,e=>r(e),()=>r()),p(e,s),N()}var Y=(e,t)=>{let n=()=>(t?.()).actions,a=()=>(t?.()).checkable;var s=o(),c=k(s);r(c,16,n,e=>e,(e,t)=>{{let n=C(()=>!t.enabled()),r=C(()=>a()?t.selected?.()??!1:void 0);J(e,{get onSelect(){return t.callback},get title(){return t.description},get disabled(){return l(n)},get checked(){return l(r)},children:(e,n)=>{var r=X(),a=k(r);j(a,()=>t.icon,(e,t)=>{t(e,{size:16,class:`shrink-0`})});var o=S(a),s=S(o),c=e=>{B(e,{get shortcut(){return t.shortcut},class:`ml-auto pl-4`})};x(s,e=>{t.shortcut&&e(c)}),O(()=>i(o,` ${t.name??``} `)),p(e,r)},$$slots:{default:!0}})}}),p(e,s)},X=f(`<!> <!>`,1);function ve(e,t){g(t,!0);let i=C(()=>t.actions.reduce((e,t)=>{let n=e.at(-1);return n?.category!==t.category&&(n={category:t.category,actions:[],checkable:!1},e.push(n)),n.actions.push(t),n.checkable||=t.selected!==void 0,e},[]));var a=o(),s=k(a);r(s,17,()=>l(i),n,(e,t,n)=>{var r=X(),i=k(r),a=e=>{K(e,{})};x(i,e=>{n>0&&e(a)});var o=S(i,2),s=e=>{q(e,{get label(){return l(t).category},children:(e,n)=>{Y(e,()=>l(t))},$$slots:{default:!0}})},c=e=>{Y(e,()=>l(t))};x(o,e=>{l(t).category?e(s):e(c,-1)}),p(e,r)}),p(e,a),N()}var ye=new Set([`$$slots`,`$$events`,`$$legacy`,`open`,`el`,`trigger`,`placement`,`shape`,`class`,`children`]),be=f(`<!> <!>`,1);function Z(e,n){let r=a();g(n,!0);let i=A(n,`open`,15,!1),s=A(n,`el`,15),u=A(n,`placement`,3,`bottom-start`),d=A(n,`shape`,3,`xs`),f=w(n,ye),m=t(),h=new ne,_=b(void 0),v=`menu`;function x(e){v=e,i(!0)}function T(){i(!1),l(_)?.focus()}he({close:T}),ee(()=>{i()&&s()&&queueMicrotask(O)});function E(){return s()?[...s().querySelectorAll(`[role^="menuitem"]:not(:disabled)`)]:[]}function O(){let e=E();((v===`first`?e[0]:v===`last`?e.at(-1):s())??s())?.focus()}function j(e,t,n){let r=h.append(e).toLowerCase(),i=[...r].every(e=>e===r[0])?r[0]:r;return[...t.slice(n+1),...t.slice(0,n+1)].find(e=>e.textContent?.trim().toLowerCase().startsWith(i))}function M(e){if(L.TAB_FORWARD.matches(e)||L.TAB_BACKWARD.matches(e)){i(!1);return}let t=E(),n=t.indexOf(document.activeElement),r;if(L.ARROW_DOWN.matches(e))r=t[(n+1)%t.length];else if(L.ARROW_UP.matches(e))r=n<=0?t.at(-1):t[n-1];else if(L.HOME.matches(e))r=t[0];else if(L.END.matches(e))r=t.at(-1);else if(L.isChar(e)&&e.key!==` `)r=j(e.key,t,n);else if(!L.ENTER.matches(e)&&!L.SPACE.matches(e))return;r?.focus(),r&&e.preventDefault(),e.stopPropagation()}function P(){s()?.contains(document.activeElement)&&s().focus()}let R=C(()=>({[m]:e=>{y(_,e,!0)},id:`${r}-trigger`,"aria-haspopup":`menu`,"aria-expanded":i(),"aria-controls":i()?`${r}-menu`:void 0,onclick:e=>{i()?i(!1):x(e.detail===0?`first`:`menu`)},onkeydown:e=>{if(L.ARROW_DOWN.matches(e))x(`first`);else if(L.ARROW_UP.matches(e))x(`last`);else return;e.preventDefault()}}));var B=be(),V=k(B);c(V,()=>n.trigger,()=>l(R));var H=S(V,2);{let e=C(()=>F(I({shape:d()}),`m3-menu min-w-40 outline-none`,n.class)),t=C(()=>z(f,{onkeydown:M,onpointerleave:P}));te(H,D({get anchorEl(){return l(_)},get placement(){return u()},get id(){return`${r}-menu`},role:`menu`,get"aria-labelledby"(){return`${r}-trigger`},tabindex:-1,get class(){return l(e)}},()=>l(t),{get open(){return i()},set open(e){i(e)},get el(){return s()},set el(e){s(e)},children:(e,t)=>{var r=o(),i=k(r);c(i,()=>n.children),p(e,r)},$$slots:{default:!0}}))}p(e,B),N()}var xe=f(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`);function Se(e,t){g(t,!0);let n=b(`light`),r=b(``),a=[new P({id:`cut`,category:`Edit`,name:`Cut`,icon:le,shortcut:new L({key:`x`,mod:!0}),callback:()=>y(r,`Cut`)}),new P({id:`copy`,category:`Edit`,name:`Copy`,icon:H,shortcut:new L({key:`c`,mod:!0}),callback:()=>y(r,`Copied`)}),new P({id:`light`,category:`Theme`,name:`Light`,icon:ie,selected:()=>l(n)===`light`,callback:()=>y(n,`light`)}),new P({id:`dark`,category:`Theme`,name:`Dark`,icon:re,selected:()=>l(n)===`dark`,callback:()=>y(n,`dark`)})];var o=xe(),c=T(o);Z(c,{trigger:(e,t=d)=>{R(e,D(t,{children:(e,t)=>{M();var n=s(`Actions`);p(e,n)},$$slots:{default:!0}}))},children:(e,t)=>{ve(e,{get actions(){return a}})},$$slots:{trigger:!0,default:!0}});var f=S(c,2),m=_(f);u(o),O(()=>i(m,`Theme: ${l(n)??``}${(l(r)&&` · ${l(r)}`)??``}`)),p(e,o),N()}var Ce=f(`<!> <!> <!>`,1),we=f(`<div class="flex flex-col items-center gap-3"><div class="flex items-center gap-1"><span class="text-sm">Quarterly plan</span> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`);function Te(e){let t=b(`No action yet`);var n=we(),r=T(n);Z(S(T(r),2),{placement:`bottom-end`,trigger:(e,t=d)=>{R(e,D(t,{variant:`plain`,get icon(){return se},tooltip:`More actions`}))},children:(e,n)=>{var r=Ce(),i=k(r);J(i,{onSelect:()=>y(t,`Shared`),children:(e,t)=>{M();var n=s(`Share`);p(e,n)},$$slots:{default:!0}});var a=S(i,2);J(a,{onSelect:()=>y(t,`Archived`),children:(e,t)=>{M();var n=s(`Archive`);p(e,n)},$$slots:{default:!0}}),J(S(a,2),{disabled:!0,children:(e,t)=>{M();var n=s(`Move to…`);p(e,n)},$$slots:{default:!0}}),p(e,r)},$$slots:{trigger:!0,default:!0}}),u(r);var a=S(r,2),o=_(a,!0);u(n),O(()=>i(o,l(t))),p(e,n)}var Ee=f(`View <!>`,1),Q=f(`<!> <!> <!>`,1),De=f(`<!> <!>`,1),Oe=f(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`);function ke(e){let t=b(`name`),n=b(!1),r=b(!0);var a=Oe(),o=T(a);Z(o,{trigger:(e,t=d)=>{R(e,D(t,{variant:`tonal`,children:(e,t)=>{M();var n=Ee(),r=S(k(n));ae(r,{size:16}),p(e,n)},$$slots:{default:!0}}))},children:(e,i)=>{var a=Q(),o=k(a);q(o,{label:`Sort by`,children:(e,n)=>{var r=Q(),i=k(r);{let e=C(()=>l(t)===`name`);J(i,{get checked(){return l(e)},onSelect:()=>y(t,`name`),children:(e,t)=>{M();var n=s(`Name`);p(e,n)},$$slots:{default:!0}})}var a=S(i,2);{let e=C(()=>l(t)===`modified`);J(a,{get checked(){return l(e)},onSelect:()=>y(t,`modified`),children:(e,t)=>{M();var n=s(`Date modified`);p(e,n)},$$slots:{default:!0}})}var o=S(a,2);{let e=C(()=>l(t)===`size`);J(o,{get checked(){return l(e)},onSelect:()=>y(t,`size`),children:(e,t)=>{M();var n=s(`Size`);p(e,n)},$$slots:{default:!0}})}p(e,r)},$$slots:{default:!0}});var c=S(o,2);K(c,{}),q(S(c,2),{label:`Show`,children:(e,t)=>{var i=De(),a=k(i);J(a,{get checked(){return l(n)},keepOpen:!0,onSelect:()=>y(n,!l(n)),children:(e,t)=>{M();var n=s(`Hidden files`);p(e,n)},$$slots:{default:!0}}),J(S(a,2),{get checked(){return l(r)},keepOpen:!0,onSelect:()=>y(r,!l(r)),children:(e,t)=>{M();var n=s(`File extensions`);p(e,n)},$$slots:{default:!0}}),p(e,i)},$$slots:{default:!0}}),p(e,a)},$$slots:{trigger:!0,default:!0}});var c=S(o,2),f=_(c);u(a),O(()=>i(f,`Sorted by ${l(t)??``}${l(n)?`, hidden files shown`:``}${l(r)?``:`, extensions hidden`}`)),p(e,a)}var Ae=`<script lang="ts">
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
`,je=`<script lang="ts">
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
`,Me=`<script lang="ts">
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
`,Ne=e({docs:()=>$}),$={intro:"Menus offer a list of actions or choices from a button. Pass the button as the `trigger` snippet and the items as children.",examples:[{title:`Checkable items and groups`,description:"A `checked` item shows a check mark and tells screen readers whether it's on. Choosing an item closes the menu; add `keepOpen` to items people toggle several of in a row, like the Show options here. `MenuGroup` labels a set of items, and `MenuDivider` separates groups.",source:Me,component:ke},{title:`Icon button trigger`,description:"The `trigger` snippet receives props to spread on any button, including an icon button named by its tooltip. Disabled items are skipped by the arrow keys.",source:je,component:Te},{title:`From actions`,description:"`MenuActions` builds items from the same `Action` objects as the command palette, grouped by category, with their shortcuts and a check mark for selected actions.",source:Ae,component:Se}],accessibility:["The trigger gets `aria-haspopup` and `aria-expanded`, and the menu is named by the trigger. Give an icon-only trigger a name, for example with a tooltip.",`Enter, Space or Down Arrow on the trigger opens the menu on its first item, and Up Arrow on its last. A click opens it with focus on the menu, ready for the arrow keys.`,`In the menu, the arrow keys, Home and End move between items, skipping disabled ones, and typing a letter jumps to the next item that starts with it. Enter or Space chooses an item.`,"Choosing a `keepOpen` item leaves the menu open with focus on the item, so people can toggle several in a row.",`Escape closes the menu and returns focus to the trigger, and Tab closes it and moves on, as in the ARIA menu button pattern.`,"Checked items are `menuitemcheckbox` with `aria-checked`, and a `MenuGroup` is a `group` labelled by its heading."],api:[{name:`Menu`,rows:[{name:`trigger`,type:`Snippet<[MenuTriggerProps]>`,description:`The button that opens the menu. Spread the props it receives onto it.`},{name:`children`,type:`Snippet`,description:`Menu items, groups and dividers.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the menu is showing.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"bottom-start"`,description:`Where the menu sits next to the trigger. It flips when there isn't room.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`The corner radius.`},{name:`el`,type:`HTMLDivElement`,description:`Bindable. The menu element.`}]},{name:`MenuItem`,rows:[{name:`onSelect`,type:`() => void`,description:"Called when the item is chosen, after the menu closes and focus returns to the trigger. With `keepOpen`, the menu stays open and focus stays on the item."},{name:`checked`,type:`boolean`,description:`Makes the item checkable, with a check mark when true. Leave it out for plain items.`},{name:`keepOpen`,type:`boolean`,default:`false`,description:`Keeps the menu open when the item is chosen, for checkable items people toggle several of in a row.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"plain"`,description:`The text color. Use error for destructive actions.`},{name:`disabled`,type:`boolean`,default:`false`,description:`Shows the item but can't be chosen or focused.`},{name:`el`,type:`HTMLButtonElement`,description:"Bindable. The item's `<button>`."}]},{name:`MenuGroup, MenuDivider and MenuActions`,rows:[{name:`MenuGroup label`,type:`string`,description:`The heading shown above the group, which names it.`},{name:`MenuDivider`,type:`HTMLAttributes<HTMLHRElement>`,description:`A separator line between items or groups.`},{name:`MenuActions actions`,type:`Action[]`,description:`Renders a group of items for each category, in order, with dividers between them.`}],note:"Other attributes and event handlers pass through to each component's element: the menu, the item's `<button>`, the group or the `<hr>`."}]};export{K as a,J as i,Ne as n,Z as r,$ as t};