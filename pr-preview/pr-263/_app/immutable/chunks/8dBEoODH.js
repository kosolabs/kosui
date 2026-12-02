import{n as e}from"./XKyaHtl9.js";import{B as t,C as n,E as r,G as i,H as a,O as o,P as s,St as c,T as l,Tt as u,V as d,W as f,Z as p,_t as m,a as h,bt as g,ct as _,d as v,dt as y,ft as b,j as x,k as ee,lt as S,mt as C,n as w,nt as T,ot as E,p as D,r as O,rt as te,st as k,t as A,xt as j,yt as M}from"./D64341MQ.js";import{t as N}from"./BmVdLSmM.js";import{_ as ne,c as P,g as F,i as re,m as I,n as L,v as R}from"./Cu2MsOBp.js";import{t as z}from"./Dh_g0bEq.js";import{n as B,t as V}from"./D5JAeLMS.js";import{n as ie,t as ae}from"./AtkmJd4U.js";import{n as H}from"./CZBaCoS3.js";var U={name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`}]]};U.node;var oe=new Set([`$$slots`,`$$events`,`$$legacy`]);function se(e,t){let n=w(t,oe);H(e,O(()=>n,{get icon(){return U}}))}var W={name:`ellipsis-vertical`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`1`}],[`circle`,{cx:`12`,cy:`5`,r:`1`}],[`circle`,{cx:`12`,cy:`19`,r:`1`}]],aliases:[`more-vertical`]};W.node;var ce=new Set([`$$slots`,`$$events`,`$$legacy`]);function le(e,t){let n=w(t,ce);H(e,O(()=>n,{get icon(){return W}}))}var G={name:`scissors`,size:24,node:[[`circle`,{cx:`6`,cy:`6`,r:`3`}],[`path`,{d:`M8.12 8.12 12 12`}],[`path`,{d:`M20 4 8.12 15.88`}],[`circle`,{cx:`6`,cy:`18`,r:`3`}],[`path`,{d:`M14.8 14.8 20 20`}]]};G.node;var ue=new Set([`$$slots`,`$$events`,`$$legacy`]);function de(e,t){let n=w(t,ue);H(e,O(()=>n,{get icon(){return G}}))}var fe=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`class`]),pe=a(`<hr/>`);function K(e,n){g(n,!0);let r=A(n,`el`,15),i=w(n,fe);var a=pe();v(a,e=>({class:e,...i}),[()=>R(`my-1`,n.class)]),h(a,e=>r(e),()=>r()),t(e,a),M()}var me=new Set([`$$slots`,`$$events`,`$$legacy`,`label`,`children`,`el`,`class`]),he=a(`<div><div class="px-3 pt-2 pb-1 text-xs font-medium text-m3-on-surface-variant"> </div> <!></div>`);function q(e,n){let r=f();g(n,!0);let i=A(n,`el`,15),a=w(n,me);var o=he();v(o,e=>({role:`group`,"aria-labelledby":`${r}-label`,class:e,...a}),[()=>R(n.class)]);var l=E(o),u=_(l,!0),d=S(l,2);x(d,()=>n.children),c(o),h(o,e=>i(e),()=>i()),T(()=>{D(l,`id`,`${r}-label`),s(u,n.label)}),t(e,o),M()}var[ge,_e]=m(),ve=new Set([`$$slots`,`$$events`,`$$legacy`,`onSelect`,`checked`,`keepOpen`,`children`,`el`,`color`,`class`]),ye=a(`<button><!> <!></button>`);function J(e,n){g(n,!0);let r=A(n,`keepOpen`,3,!1),i=A(n,`el`,15),a=A(n,`color`,3,`plain`),s=w(n,ve),l=ge();var u=ye();v(u,(e,t)=>({type:`button`,role:n.checked===void 0?`menuitem`:`menuitemcheckbox`,"aria-checked":n.checked,tabindex:-1,class:e,...t}),[()=>R(I({color:a()}),`m3-menu-item w-full text-left focus:bg-current/10`,n.class),()=>F({onclick:()=>{r()||l.close(),n.onSelect?.()},onpointermove:()=>{i()&&!i().disabled&&document.activeElement!==i()&&i().focus()}},s)]);var d=E(u),f=e=>{{let t=C(()=>R(`shrink-0`,!n.checked&&`invisible`));B(e,{size:16,get class(){return p(t)}})}};o(d,e=>{n.checked!==void 0&&e(f)});var m=S(d,2);x(m,()=>n.children),c(u),h(u,e=>i(e),()=>i()),t(e,u),M()}var Y=(e,r)=>{let i=()=>(r?.()).actions,a=()=>(r?.()).checkable;var c=d(),u=k(c);l(u,16,i,e=>e,(e,r)=>{{let i=C(()=>!r.enabled()),c=C(()=>a()?r.selected?.()??!1:void 0);J(e,{get onSelect(){return r.callback},get title(){return r.description},get disabled(){return p(i)},get checked(){return p(c)},children:(e,i)=>{var a=X(),c=k(a);n(c,()=>r.icon,(e,t)=>{t(e,{size:16,class:`shrink-0`})});var l=S(c),u=S(l),d=e=>{z(e,{get shortcut(){return r.shortcut},class:`ml-auto pl-4`})};o(u,e=>{r.shortcut&&e(d)}),T(()=>s(l,` ${r.name??``} `)),t(e,a)},$$slots:{default:!0}})}}),t(e,c)},X=a(`<!> <!>`,1);function be(e,n){g(n,!0);let i=C(()=>n.actions.reduce((e,t)=>{let n=e.at(-1);return n?.category!==t.category&&(n={category:t.category,actions:[],checkable:!1},e.push(n)),n.actions.push(t),n.checkable||=t.selected!==void 0,e},[]));var a=d(),s=k(a);l(s,17,()=>p(i),r,(e,n,r)=>{var i=X(),a=k(i),s=e=>{K(e,{})};o(a,e=>{r>0&&e(s)});var c=S(a,2),l=e=>{q(e,{get label(){return p(n).category},children:(e,t)=>{Y(e,()=>p(n))},$$slots:{default:!0}})},u=e=>{Y(e,()=>p(n))};o(c,e=>{p(n).category?e(l):e(u,-1)}),t(e,i)}),t(e,a),M()}var xe=new Set([`$$slots`,`$$events`,`$$legacy`,`open`,`el`,`trigger`,`placement`,`shape`,`class`,`children`]),Se=a(`<!> <!>`,1);function Z(e,n){let r=f();g(n,!0);let i=A(n,`open`,15,!1),a=A(n,`el`,15),o=A(n,`placement`,3,`bottom-start`),s=A(n,`shape`,3,`xs`),c=w(n,xe),l=ee(),u=new ne,m=b(void 0),h=`menu`;function _(e){h=e,i(!0)}function v(){i(!1),p(m)?.focus()}_e({close:v}),te(()=>{i()&&a()&&queueMicrotask(E)});function T(){return a()?[...a().querySelectorAll(`[role^="menuitem"]:not(:disabled)`)]:[]}function E(){let e=T();((h===`first`?e[0]:h===`last`?e.at(-1):a())??a())?.focus()}function D(e,t,n){let r=u.append(e).toLowerCase(),i=[...r].every(e=>e===r[0])?r[0]:r;return[...t.slice(n+1),...t.slice(0,n+1)].find(e=>e.textContent?.trim().toLowerCase().startsWith(i))}function j(e){if(P.TAB_FORWARD.matches(e)||P.TAB_BACKWARD.matches(e)){i(!1);return}let t=T(),n=t.indexOf(document.activeElement),r;if(P.ARROW_DOWN.matches(e))r=t[(n+1)%t.length];else if(P.ARROW_UP.matches(e))r=n<=0?t.at(-1):t[n-1];else if(P.HOME.matches(e))r=t[0];else if(P.END.matches(e))r=t.at(-1);else if(P.isChar(e)&&e.key!==` `)r=D(e.key,t,n);else if(!P.ENTER.matches(e)&&!P.SPACE.matches(e))return;r?.focus(),r&&e.preventDefault(),e.stopPropagation()}function N(){a()?.contains(document.activeElement)&&a().focus()}let L=C(()=>({[l]:e=>{y(m,e,!0)},id:`${r}-trigger`,"aria-haspopup":`menu`,"aria-expanded":i(),"aria-controls":i()?`${r}-menu`:void 0,onclick:e=>{i()?i(!1):_(e.detail===0?`first`:`menu`)},onkeydown:e=>{if(P.ARROW_DOWN.matches(e))_(`first`);else if(P.ARROW_UP.matches(e))_(`last`);else return;e.preventDefault()}}));var z=Se(),B=k(z);x(B,()=>n.trigger,()=>p(L));var V=S(B,2);{let e=C(()=>R(I({shape:s()}),`m3-menu min-w-40 outline-none`,n.class)),l=C(()=>F(c,{onkeydown:j,onpointerleave:N}));re(V,O({get anchorEl(){return p(m)},get placement(){return o()},get id(){return`${r}-menu`},role:`menu`,get"aria-labelledby"(){return`${r}-trigger`},tabindex:-1,get class(){return p(e)}},()=>p(l),{get open(){return i()},set open(e){i(e)},get el(){return a()},set el(e){a(e)},children:(e,r)=>{var i=d(),a=k(i);x(a,()=>n.children),t(e,i)},$$slots:{default:!0}}))}t(e,z),M()}var Ce=a(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`);function we(e,n){g(n,!0);let r=b(`light`),a=b(``),o=[new N({id:`cut`,category:`Edit`,name:`Cut`,icon:de,shortcut:new P({key:`x`,mod:!0}),callback:()=>y(a,`Cut`)}),new N({id:`copy`,category:`Edit`,name:`Copy`,icon:V,shortcut:new P({key:`c`,mod:!0}),callback:()=>y(a,`Copied`)}),new N({id:`light`,category:`Theme`,name:`Light`,icon:ae,selected:()=>p(r)===`light`,callback:()=>y(r,`light`)}),new N({id:`dark`,category:`Theme`,name:`Dark`,icon:ie,selected:()=>p(r)===`dark`,callback:()=>y(r,`dark`)})];var l=Ce(),d=E(l);Z(d,{trigger:(e,n=u)=>{L(e,O(n,{children:(e,n)=>{j();var r=i(`Actions`);t(e,r)},$$slots:{default:!0}}))},children:(e,t)=>{be(e,{get actions(){return o}})},$$slots:{trigger:!0,default:!0}});var f=S(d,2),m=_(f);c(l),T(()=>s(m,`Theme: ${p(r)??``}${(p(a)&&` · ${p(a)}`)??``}`)),t(e,l),M()}var Te=a(`<!> <!> <!>`,1),Ee=a(`<div class="flex flex-col items-center gap-3"><div class="flex items-center gap-1"><span class="text-sm">Quarterly plan</span> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`);function De(e){let n=b(`No action yet`);var r=Ee(),a=E(r);Z(S(E(a),2),{placement:`bottom-end`,trigger:(e,t=u)=>{L(e,O(t,{variant:`plain`,get icon(){return le},tooltip:`More actions`}))},children:(e,r)=>{var a=Te(),o=k(a);J(o,{onSelect:()=>y(n,`Shared`),children:(e,n)=>{j();var r=i(`Share`);t(e,r)},$$slots:{default:!0}});var s=S(o,2);J(s,{onSelect:()=>y(n,`Archived`),children:(e,n)=>{j();var r=i(`Archive`);t(e,r)},$$slots:{default:!0}}),J(S(s,2),{disabled:!0,children:(e,n)=>{j();var r=i(`Move to…`);t(e,r)},$$slots:{default:!0}}),t(e,a)},$$slots:{trigger:!0,default:!0}}),c(a);var o=S(a,2),l=_(o,!0);c(r),T(()=>s(l,p(n))),t(e,r)}var Oe=a(`View <!>`,1),Q=a(`<!> <!> <!>`,1),ke=a(`<!> <!>`,1),Ae=a(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`);function je(e){let n=b(`name`),r=b(!1),a=b(!0);var o=Ae(),l=E(o);Z(l,{trigger:(e,n=u)=>{L(e,O(n,{variant:`tonal`,children:(e,n)=>{j();var r=Oe();se(S(k(r)),{size:16}),t(e,r)},$$slots:{default:!0}}))},children:(e,o)=>{var s=Q(),c=k(s);q(c,{label:`Sort by`,children:(e,r)=>{var a=Q(),o=k(a);{let e=C(()=>p(n)===`name`);J(o,{get checked(){return p(e)},onSelect:()=>y(n,`name`),children:(e,n)=>{j();var r=i(`Name`);t(e,r)},$$slots:{default:!0}})}var s=S(o,2);{let e=C(()=>p(n)===`modified`);J(s,{get checked(){return p(e)},onSelect:()=>y(n,`modified`),children:(e,n)=>{j();var r=i(`Date modified`);t(e,r)},$$slots:{default:!0}})}var c=S(s,2);{let e=C(()=>p(n)===`size`);J(c,{get checked(){return p(e)},onSelect:()=>y(n,`size`),children:(e,n)=>{j();var r=i(`Size`);t(e,r)},$$slots:{default:!0}})}t(e,a)},$$slots:{default:!0}});var l=S(c,2);K(l,{}),q(S(l,2),{label:`Show`,children:(e,n)=>{var o=ke(),s=k(o);J(s,{get checked(){return p(r)},keepOpen:!0,onSelect:()=>y(r,!p(r)),children:(e,n)=>{j();var r=i(`Hidden files`);t(e,r)},$$slots:{default:!0}}),J(S(s,2),{get checked(){return p(a)},keepOpen:!0,onSelect:()=>y(a,!p(a)),children:(e,n)=>{j();var r=i(`File extensions`);t(e,r)},$$slots:{default:!0}}),t(e,o)},$$slots:{default:!0}}),t(e,s)},$$slots:{trigger:!0,default:!0}});var d=S(l,2),f=_(d);c(o),T(()=>s(f,`Sorted by ${p(n)??``}${p(r)?`, hidden files shown`:``}${p(a)?``:`, extensions hidden`}`)),t(e,o)}var Me=`<script lang="ts">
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
`,Ne=`<script lang="ts">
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
`,Pe=`<script lang="ts">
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
`,Fe=e({docs:()=>$}),$={intro:"Menus offer a list of actions or choices from a button. Pass the button as the `trigger` snippet and the items as children.",examples:[{title:`Checkable items and groups`,description:"A `checked` item shows a check mark and tells screen readers whether it's on. Choosing an item closes the menu; add `keepOpen` to items people toggle several of in a row, like the Show options here. `MenuGroup` labels a set of items, and `MenuDivider` separates groups.",source:Pe,component:je},{title:`Icon button trigger`,description:"The `trigger` snippet receives props to spread on any button, including an icon button named by its tooltip. Disabled items are skipped by the arrow keys.",source:Ne,component:De},{title:`From actions`,description:"`MenuActions` builds items from the same `Action` objects as the command palette, grouped by category, with their shortcuts and a check mark for selected actions.",source:Me,component:we}],accessibility:["The trigger gets `aria-haspopup` and `aria-expanded`, and the menu is named by the trigger. Give an icon-only trigger a name, for example with a tooltip.",`Enter, Space or Down Arrow on the trigger opens the menu on its first item, and Up Arrow on its last. A click opens it with focus on the menu, ready for the arrow keys.`,`In the menu, the arrow keys, Home and End move between items, skipping disabled ones, and typing a letter jumps to the next item that starts with it. Enter or Space chooses an item.`,"Choosing a `keepOpen` item leaves the menu open with focus on the item, so people can toggle several in a row.",`Escape closes the menu and returns focus to the trigger, and Tab closes it and moves on, as in the ARIA menu button pattern.`,"Checked items are `menuitemcheckbox` with `aria-checked`, and a `MenuGroup` is a `group` labelled by its heading."],api:[{name:`Menu`,rows:[{name:`trigger`,type:`Snippet<[MenuTriggerProps]>`,description:`The button that opens the menu. Spread the props it receives onto it.`},{name:`children`,type:`Snippet`,description:`Menu items, groups and dividers.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the menu is showing.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"bottom-start"`,description:`Where the menu sits next to the trigger. It flips when there isn't room.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`The corner radius.`},{name:`el`,type:`HTMLDivElement`,description:`Bindable. The menu element.`}]},{name:`MenuItem`,rows:[{name:`onSelect`,type:`() => void`,description:"Called when the item is chosen, after the menu closes and focus returns to the trigger. With `keepOpen`, the menu stays open and focus stays on the item."},{name:`checked`,type:`boolean`,description:`Makes the item checkable, with a check mark when true. Leave it out for plain items.`},{name:`keepOpen`,type:`boolean`,default:`false`,description:`Keeps the menu open when the item is chosen, for checkable items people toggle several of in a row.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"plain"`,description:`The text color. Use error for destructive actions.`},{name:`disabled`,type:`boolean`,default:`false`,description:`Shows the item but can't be chosen or focused.`},{name:`el`,type:`HTMLButtonElement`,description:"Bindable. The item's `<button>`."}]},{name:`MenuGroup, MenuDivider and MenuActions`,rows:[{name:`MenuGroup label`,type:`string`,description:`The heading shown above the group, which names it.`},{name:`MenuDivider`,type:`HTMLAttributes<HTMLHRElement>`,description:`A separator line between items or groups.`},{name:`MenuActions actions`,type:`Action[]`,description:`Renders a group of items for each category, in order, with dividers between them.`}],note:"Other attributes and event handlers pass through to each component's element: the menu, the item's `<button>`, the group or the `<hr>`."}]};export{K as a,J as i,Fe as n,Z as r,$ as t};