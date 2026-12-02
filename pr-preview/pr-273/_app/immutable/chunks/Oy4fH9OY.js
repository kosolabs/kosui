import{n as e}from"./XKyaHtl9.js";import{B as t,C as n,E as r,G as i,H as a,O as o,P as s,T as c,V as l,W as u,Z as d,a as f,at as p,bt as m,ct as h,d as g,dt as _,gt as v,j as y,k as ee,n as b,nt as x,ot as S,p as C,pt as w,r as T,rt as te,st as E,t as D,ut as O,vt as k,wt as A,xt as j,yt as M}from"./CLlS_O9K.js";import{t as N}from"./ehxvKauW.js";import{_ as P,h as F,i as ne,l as I,n as L,v as re,y as R}from"./C5FeLgoE.js";import{t as z}from"./Wb2KsoKr.js";import{n as B,t as V}from"./BB2Jp8iW.js";import{n as ie,t as ae}from"./Cjhw6iU-.js";import{n as H}from"./D8OTIuCN.js";import{t as oe}from"./BNAKKmr3.js";var U={name:`ellipsis-vertical`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`1`}],[`circle`,{cx:`12`,cy:`5`,r:`1`}],[`circle`,{cx:`12`,cy:`19`,r:`1`}]],aliases:[`more-vertical`]};U.node;var se=new Set([`$$slots`,`$$events`,`$$legacy`]);function ce(e,t){let n=b(t,se);H(e,T(()=>n,{get icon(){return U}}))}var W={name:`scissors`,size:24,node:[[`circle`,{cx:`6`,cy:`6`,r:`3`}],[`path`,{d:`M8.12 8.12 12 12`}],[`path`,{d:`M20 4 8.12 15.88`}],[`circle`,{cx:`6`,cy:`18`,r:`3`}],[`path`,{d:`M14.8 14.8 20 20`}]]};W.node;var le=new Set([`$$slots`,`$$events`,`$$legacy`]);function ue(e,t){let n=b(t,le);H(e,T(()=>n,{get icon(){return W}}))}var de=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`class`]),fe=a(`<hr/>`);function G(e,n){M(n,!0);let r=D(n,`el`,15),i=b(n,de);var a=fe();g(a,e=>({class:e,...i}),[()=>R(`my-1`,n.class)]),f(a,e=>r(e),()=>r()),t(e,a),k()}var pe=new Set([`$$slots`,`$$events`,`$$legacy`,`label`,`children`,`el`,`class`]),me=a(`<div><div class="px-3 pt-2 pb-1 text-xs font-medium text-m3-on-surface-variant"> </div> <!></div>`);function K(e,n){let r=u();M(n,!0);let i=D(n,`el`,15),a=b(n,pe);var o=me();g(o,e=>({role:`group`,"aria-labelledby":`${r}-label`,class:e,...a}),[()=>R(n.class)]);var c=p(o),l=E(c,!0),d=h(c,2);y(d,()=>n.children),j(o),f(o,e=>i(e),()=>i()),x(()=>{C(c,`id`,`${r}-label`),s(l,n.label)}),t(e,o),k()}var[he,ge]=v(),q=new Set([`$$slots`,`$$events`,`$$legacy`,`onSelect`,`checked`,`keepOpen`,`children`,`el`,`color`,`class`]),_e=a(`<button><!> <!></button>`);function J(e,n){M(n,!0);let r=D(n,`keepOpen`,3,!1),i=D(n,`el`,15),a=D(n,`color`,3,`plain`),s=b(n,q),c=he();var l=_e();g(l,(e,t)=>({type:`button`,role:n.checked===void 0?`menuitem`:`menuitemcheckbox`,"aria-checked":n.checked,tabindex:-1,class:e,...t}),[()=>R(F({color:a()}),`m3-menu-item w-full text-left focus:bg-current/10`,n.class),()=>P({onclick:()=>{r()||c.close(),n.onSelect?.()},onpointermove:()=>{i()&&!i().disabled&&document.activeElement!==i()&&i().focus()}},s)]);var u=p(l),m=e=>{{let t=w(()=>R(`shrink-0`,!n.checked&&`invisible`));B(e,{size:16,get class(){return d(t)}})}};o(u,e=>{n.checked!==void 0&&e(m)});var _=h(u,2);y(_,()=>n.children),j(l),f(l,e=>i(e),()=>i()),t(e,l),k()}var Y=(e,r)=>{let i=()=>(r?.()).actions,a=()=>(r?.()).checkable;var u=l(),f=S(u);c(f,16,i,e=>e,(e,r)=>{{let i=w(()=>!r.enabled()),c=w(()=>a()?r.selected?.()??!1:void 0);J(e,{get onSelect(){return r.callback},get title(){return r.description},get disabled(){return d(i)},get checked(){return d(c)},children:(e,i)=>{var a=X(),c=S(a);n(c,()=>r.icon,(e,t)=>{t(e,{size:16,class:`shrink-0`})});var l=h(c),u=h(l),d=e=>{z(e,{get shortcut(){return r.shortcut},class:`ml-auto pl-4`})};o(u,e=>{r.shortcut&&e(d)}),x(()=>s(l,` ${r.name??``} `)),t(e,a)},$$slots:{default:!0}})}}),t(e,u)},X=a(`<!> <!>`,1);function ve(e,n){M(n,!0);let i=w(()=>n.actions.reduce((e,t)=>{let n=e.at(-1);return n?.category!==t.category&&(n={category:t.category,actions:[],checkable:!1},e.push(n)),n.actions.push(t),n.checkable||=t.selected!==void 0,e},[]));var a=l(),s=S(a);c(s,17,()=>d(i),r,(e,n,r)=>{var i=X(),a=S(i),s=e=>{G(e,{})};o(a,e=>{r>0&&e(s)});var c=h(a,2),l=e=>{K(e,{get label(){return d(n).category},children:(e,t)=>{Y(e,()=>d(n))},$$slots:{default:!0}})},u=e=>{Y(e,()=>d(n))};o(c,e=>{d(n).category?e(l):e(u,-1)}),t(e,i)}),t(e,a),k()}var ye=new Set([`$$slots`,`$$events`,`$$legacy`,`open`,`el`,`trigger`,`placement`,`shape`,`class`,`children`]),be=a(`<!> <!>`,1);function Z(e,n){let r=u();M(n,!0);let i=D(n,`open`,15,!1),a=D(n,`el`,15),o=D(n,`placement`,3,`bottom-start`),s=D(n,`shape`,3,`xs`),c=b(n,ye),f=ee(),p=new re,m=_(void 0),g=`menu`;function v(e){g=e,i(!0)}function x(){i(!1),d(m)?.focus()}ge({close:x}),te(()=>{i()&&a()&&queueMicrotask(E)});function C(){return a()?[...a().querySelectorAll(`[role^="menuitem"]:not(:disabled)`)]:[]}function E(){let e=C();((g===`first`?e[0]:g===`last`?e.at(-1):a())??a())?.focus()}function A(e,t,n){let r=p.append(e).toLowerCase(),i=[...r].every(e=>e===r[0])?r[0]:r;return[...t.slice(n+1),...t.slice(0,n+1)].find(e=>e.textContent?.trim().toLowerCase().startsWith(i))}function j(e){if(I.TAB_FORWARD.matches(e)||I.TAB_BACKWARD.matches(e)){i(!1);return}let t=C(),n=t.indexOf(document.activeElement),r;if(I.ARROW_DOWN.matches(e))r=t[(n+1)%t.length];else if(I.ARROW_UP.matches(e))r=n<=0?t.at(-1):t[n-1];else if(I.HOME.matches(e))r=t[0];else if(I.END.matches(e))r=t.at(-1);else if(I.isChar(e)&&e.key!==` `)r=A(e.key,t,n);else if(!I.ENTER.matches(e)&&!I.SPACE.matches(e))return;r?.focus(),r&&e.preventDefault(),e.stopPropagation()}function N(){a()?.contains(document.activeElement)&&a().focus()}let L=w(()=>({[f]:e=>{O(m,e,!0)},id:`${r}-trigger`,"aria-haspopup":`menu`,"aria-expanded":i(),"aria-controls":i()?`${r}-menu`:void 0,onclick:e=>{i()?i(!1):v(e.detail===0?`first`:`menu`)},onkeydown:e=>{if(I.ARROW_DOWN.matches(e))v(`first`);else if(I.ARROW_UP.matches(e))v(`last`);else return;e.preventDefault()}}));var z=be(),B=S(z);y(B,()=>n.trigger,()=>d(L));var V=h(B,2);{let e=w(()=>R(F({shape:s()}),`m3-menu min-w-40 outline-none`,n.class)),u=w(()=>P(c,{onkeydown:j,onpointerleave:N}));ne(V,T({get anchorEl(){return d(m)},get placement(){return o()},get id(){return`${r}-menu`},role:`menu`,get"aria-labelledby"(){return`${r}-trigger`},tabindex:-1,get class(){return d(e)}},()=>d(u),{get open(){return i()},set open(e){i(e)},get el(){return a()},set el(e){a(e)},children:(e,r)=>{var i=l(),a=S(i);y(a,()=>n.children),t(e,i)},$$slots:{default:!0}}))}t(e,z),k()}var xe=a(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`);function Se(e,n){M(n,!0);let r=_(`light`),a=_(``),o=[new N({id:`cut`,category:`Edit`,name:`Cut`,icon:ue,shortcut:new I({key:`x`,mod:!0}),callback:()=>O(a,`Cut`)}),new N({id:`copy`,category:`Edit`,name:`Copy`,icon:V,shortcut:new I({key:`c`,mod:!0}),callback:()=>O(a,`Copied`)}),new N({id:`light`,category:`Theme`,name:`Light`,icon:ae,selected:()=>d(r)===`light`,callback:()=>O(r,`light`)}),new N({id:`dark`,category:`Theme`,name:`Dark`,icon:ie,selected:()=>d(r)===`dark`,callback:()=>O(r,`dark`)})];var c=xe(),l=p(c);Z(l,{trigger:(e,n=A)=>{L(e,T(n,{children:(e,n)=>{m();var r=i(`Actions`);t(e,r)},$$slots:{default:!0}}))},children:(e,t)=>{ve(e,{get actions(){return o}})},$$slots:{trigger:!0,default:!0}});var u=h(l,2),f=E(u);j(c),x(()=>s(f,`Theme: ${d(r)??``}${(d(a)&&` · ${d(a)}`)??``}`)),t(e,c),k()}var Ce=a(`<!> <!> <!>`,1),we=a(`<div class="flex flex-col items-center gap-3"><div class="flex items-center gap-1"><span class="text-sm">Quarterly plan</span> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`);function Te(e){let n=_(`No action yet`);var r=we(),a=p(r);Z(h(p(a),2),{placement:`bottom-end`,trigger:(e,t=A)=>{L(e,T(t,{variant:`plain`,get icon(){return ce},tooltip:`More actions`}))},children:(e,r)=>{var a=Ce(),o=S(a);J(o,{onSelect:()=>O(n,`Shared`),children:(e,n)=>{m();var r=i(`Share`);t(e,r)},$$slots:{default:!0}});var s=h(o,2);J(s,{onSelect:()=>O(n,`Archived`),children:(e,n)=>{m();var r=i(`Archive`);t(e,r)},$$slots:{default:!0}}),J(h(s,2),{disabled:!0,children:(e,n)=>{m();var r=i(`Move to…`);t(e,r)},$$slots:{default:!0}}),t(e,a)},$$slots:{trigger:!0,default:!0}}),j(a);var o=h(a,2),c=E(o,!0);j(r),x(()=>s(c,d(n))),t(e,r)}var Ee=a(`View <!>`,1),Q=a(`<!> <!> <!>`,1),De=a(`<!> <!>`,1),Oe=a(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`);function ke(e){let n=_(`name`),r=_(!1),a=_(!0);var o=Oe(),c=p(o);Z(c,{trigger:(e,n=A)=>{L(e,T(n,{variant:`tonal`,children:(e,n)=>{m();var r=Ee(),i=h(S(r));oe(i,{size:16}),t(e,r)},$$slots:{default:!0}}))},children:(e,o)=>{var s=Q(),c=S(s);K(c,{label:`Sort by`,children:(e,r)=>{var a=Q(),o=S(a);{let e=w(()=>d(n)===`name`);J(o,{get checked(){return d(e)},onSelect:()=>O(n,`name`),children:(e,n)=>{m();var r=i(`Name`);t(e,r)},$$slots:{default:!0}})}var s=h(o,2);{let e=w(()=>d(n)===`modified`);J(s,{get checked(){return d(e)},onSelect:()=>O(n,`modified`),children:(e,n)=>{m();var r=i(`Date modified`);t(e,r)},$$slots:{default:!0}})}var c=h(s,2);{let e=w(()=>d(n)===`size`);J(c,{get checked(){return d(e)},onSelect:()=>O(n,`size`),children:(e,n)=>{m();var r=i(`Size`);t(e,r)},$$slots:{default:!0}})}t(e,a)},$$slots:{default:!0}});var l=h(c,2);G(l,{}),K(h(l,2),{label:`Show`,children:(e,n)=>{var o=De(),s=S(o);J(s,{get checked(){return d(r)},keepOpen:!0,onSelect:()=>O(r,!d(r)),children:(e,n)=>{m();var r=i(`Hidden files`);t(e,r)},$$slots:{default:!0}}),J(h(s,2),{get checked(){return d(a)},keepOpen:!0,onSelect:()=>O(a,!d(a)),children:(e,n)=>{m();var r=i(`File extensions`);t(e,r)},$$slots:{default:!0}}),t(e,o)},$$slots:{default:!0}}),t(e,s)},$$slots:{trigger:!0,default:!0}});var l=h(c,2),u=E(l);j(o),x(()=>s(u,`Sorted by ${d(n)??``}${d(r)?`, hidden files shown`:``}${d(a)?``:`, extensions hidden`}`)),t(e,o)}var Ae=`<script lang="ts">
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
`,Ne=e({docs:()=>$}),$={intro:"Menus offer a list of actions or choices from a button. Pass the button as the `trigger` snippet and the items as children.",examples:[{title:`Checkable items and groups`,description:"A `checked` item shows a check mark and tells screen readers whether it's on. Choosing an item closes the menu; add `keepOpen` to items people toggle several of in a row, like the Show options here. `MenuGroup` labels a set of items, and `MenuDivider` separates groups.",source:Me,component:ke},{title:`Icon button trigger`,description:"The `trigger` snippet receives props to spread on any button, including an icon button named by its tooltip. Disabled items are skipped by the arrow keys.",source:je,component:Te},{title:`From actions`,description:"`MenuActions` builds items from the same `Action` objects as the command palette, grouped by category, with their shortcuts and a check mark for selected actions.",source:Ae,component:Se}],accessibility:["The trigger gets `aria-haspopup` and `aria-expanded`, and the menu is named by the trigger. Give an icon-only trigger a name, for example with a tooltip.",`Enter, Space or Down Arrow on the trigger opens the menu on its first item, and Up Arrow on its last. A click opens it with focus on the menu, ready for the arrow keys.`,`In the menu, the arrow keys, Home and End move between items, skipping disabled ones, and typing a letter jumps to the next item that starts with it. Enter or Space chooses an item.`,"Choosing a `keepOpen` item leaves the menu open with focus on the item, so people can toggle several in a row.",`Escape closes the menu and returns focus to the trigger, and Tab closes it and moves on, as in the ARIA menu button pattern.`,"Checked items are `menuitemcheckbox` with `aria-checked`, and a `MenuGroup` is a `group` labelled by its heading."],api:[{name:`Menu`,rows:[{name:`trigger`,type:`Snippet<[MenuTriggerProps]>`,description:`The button that opens the menu. Spread the props it receives onto it.`},{name:`children`,type:`Snippet`,description:`Menu items, groups and dividers.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the menu is showing.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"bottom-start"`,description:`Where the menu sits next to the trigger. It flips when there isn't room.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`The corner radius.`},{name:`el`,type:`HTMLDivElement`,description:`Bindable. The menu element.`}]},{name:`MenuItem`,rows:[{name:`onSelect`,type:`() => void`,description:"Called when the item is chosen, after the menu closes and focus returns to the trigger. With `keepOpen`, the menu stays open and focus stays on the item."},{name:`checked`,type:`boolean`,description:`Makes the item checkable, with a check mark when true. Leave it out for plain items.`},{name:`keepOpen`,type:`boolean`,default:`false`,description:`Keeps the menu open when the item is chosen, for checkable items people toggle several of in a row.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"plain"`,description:`The text color. Use error for destructive actions.`},{name:`disabled`,type:`boolean`,default:`false`,description:`Shows the item but can't be chosen or focused.`},{name:`el`,type:`HTMLButtonElement`,description:"Bindable. The item's `<button>`."}]},{name:`MenuGroup, MenuDivider and MenuActions`,rows:[{name:`MenuGroup label`,type:`string`,description:`The heading shown above the group, which names it.`},{name:`MenuDivider`,type:`HTMLAttributes<HTMLHRElement>`,description:`A separator line between items or groups.`},{name:`MenuActions actions`,type:`Action[]`,description:`Renders a group of items for each category, in order, with dividers between them.`}],note:"Other attributes and event handlers pass through to each component's element: the menu, the item's `<button>`, the group or the `<hr>`."}]};export{G as a,J as i,Ne as n,Z as r,$ as t};