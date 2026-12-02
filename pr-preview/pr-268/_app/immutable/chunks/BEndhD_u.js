import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,P as i,St as a,T as o,V as s,W as c,Z as l,_ as u,_t as d,a as f,bt as p,d as m,dt as h,ft as g,j as _,lt as v,mt as y,n as b,nt as x,ot as S,r as C,st as w,t as T,v as E,xt as D,yt as O}from"./D64341MQ.js";import{c as k,g as A,v as j}from"./Cu2MsOBp.js";import{n as M}from"./CZBaCoS3.js";var N={name:`eighth-notes`,size:24,node:[[`path`,{d:`M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19`}],[`circle`,{cx:`18`,cy:`16`,r:`3`}],[`circle`,{cx:`6`,cy:`19`,r:`3`}]],aliases:[`music`]};N.node;var ee=new Set([`$$slots`,`$$events`,`$$legacy`]);function te(e,t){let n=b(t,ee);M(e,C(()=>n,{get icon(){return N}}))}var P={name:`image`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`}],[`circle`,{cx:`9`,cy:`9`,r:`2`}],[`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`}]]};P.node;var F=new Set([`$$slots`,`$$events`,`$$legacy`]);function ne(e,t){let n=b(t,F);M(e,C(()=>n,{get icon(){return P}}))}var I={name:`video`,size:24,node:[[`path`,{d:`m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5`}],[`rect`,{x:`2`,y:`6`,width:`14`,height:`12`,rx:`2`}]]};I.node;var re=new Set([`$$slots`,`$$events`,`$$legacy`]);function ie(e,t){let n=b(t,re);M(e,C(()=>n,{get icon(){return I}}))}var[L,ae]=d(),R={xs:`h-7 px-3 text-xs`,sm:`h-9 px-4 text-sm`,md:`h-11 px-4 text-sm`,lg:`h-13 px-5 text-base`,xl:`h-15 px-6 text-lg`},z={primary:`aria-selected:text-m3-primary`,secondary:`aria-selected:text-m3-secondary`,tertiary:`aria-selected:text-m3-tertiary`,error:`aria-selected:text-m3-error`,plain:`aria-selected:text-m3-on-surface`,inherit:`text-current/70 aria-selected:text-inherit`},B={primary:`after:bg-m3-primary`,secondary:`after:bg-m3-secondary`,tertiary:`after:bg-m3-tertiary`,error:`after:bg-m3-error`,plain:`after:bg-m3-on-surface`,inherit:`after:bg-current`},V=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`children`,`el`,`class`]),H=r(`<button><span><!></span></button>`);function U(e,n){p(n,!0);let r=T(n,`el`,15),i=b(n,V),o=L(),s=y(()=>o.value===n.value),c=y(()=>o.level===`primary`);var d=H();m(d,(e,t,n,r)=>({type:`button`,role:`tab`,id:e,"aria-selected":l(s),"aria-controls":t,tabindex:l(s)?0:-1,class:n,...r}),[()=>o.tabId(n.value),()=>o.panelId(n.value),()=>j(`relative flex flex-1 shrink-0 cursor-pointer justify-center font-medium whitespace-nowrap text-m3-on-surface-variant select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current enabled:hover:bg-current/8 disabled:cursor-not-allowed disabled:opacity-38`,R[o.size],l(c)||o.color===`inherit`?z[o.color]:`aria-selected:text-m3-on-surface`,n.class),()=>A(i,{onclick:()=>o.select(n.value)})]);var h=S(d),g=S(h);_(g,()=>n.children),a(h),a(d),f(d,e=>r(e),()=>r()),x(e=>u(h,1,e),[()=>E(j(`flex items-center gap-2`,l(c)&&`relative`,l(s)&&[`after:absolute after:inset-x-0 after:bottom-0`,l(c)?`after:h-[3px] after:rounded-t-full`:`after:h-0.5`,B[o.color]]))]),t(e,d),O()}function W(e){let t=[...e.currentTarget.querySelectorAll(`[role="tab"]:not(:disabled)`)],n=t.indexOf(e.target);if(n<0)return;let r=k.ARROW_RIGHT.matches(e)?t[(n+1)%t.length]:k.ARROW_LEFT.matches(e)?t.at(n-1):k.HOME.matches(e)?t[0]:k.END.matches(e)?t.at(-1):void 0;r&&(e.preventDefault(),r.focus(),r.click())}var G=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`el`,`class`]),K=r(`<div><!></div>`);function q(e,n){p(n,!0);let r=T(n,`el`,15),i=b(n,G);var o=K();m(o,(e,t)=>({role:`tablist`,class:e,...t}),[()=>j(`flex overflow-x-auto shadow-[inset_0_-1px_0_var(--color-m3-outline-variant)]`,n.class),()=>A(i,{onkeydown:W})]);var s=S(o);_(s,()=>n.children),a(o),f(o,e=>r(e),()=>r()),t(e,o),O()}var J=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`children`,`el`]),oe=r(`<div><!></div>`);function Y(e,n){p(n,!0);let r=T(n,`el`,15),i=b(n,J),o=L();var s=oe();m(s,(e,t)=>({role:`tabpanel`,id:e,"aria-labelledby":t,tabindex:`0`,hidden:o.value!==n.value,...i}),[()=>o.panelId(n.value),()=>o.tabId(n.value)]);var c=S(s);_(c,()=>n.children),a(s),f(s,e=>r(e),()=>r()),t(e,s),O()}var se=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`onChange`,`level`,`children`,`el`,`color`,`size`]),ce=r(`<div><!></div>`);function X(e,n){let r=c();p(n,!0);let i=T(n,`value`,15),o=T(n,`level`,3,`primary`),s=T(n,`el`,15),l=T(n,`color`,3,`primary`),u=T(n,`size`,3,`md`),d=b(n,se),h=e=>encodeURIComponent(String(e));ae({get value(){return i()},get color(){return l()},get size(){return u()},get level(){return o()},select(e){e!==i()&&(i(e),n.onChange?.(e))},tabId:e=>`${r}-tab-${h(e)}`,panelId:e=>`${r}-panel-${h(e)}`});var g=ce();m(g,()=>({...d}));var v=S(g);_(v,()=>n.children),a(g),f(g,e=>s(e),()=>s()),t(e,g),O()}var le=r(`<!>Photos`,1),ue=r(`<!>Videos`,1),de=r(`<!>Music`,1),fe=r(`<!> <!> <!>`,1),pe=r(`<!> <!> <!> <!>`,1);function me(e){let r=g(`photos`);X(e,{class:`w-full max-w-md`,get value(){return l(r)},set value(e){h(r,e,!0)},children:(e,r)=>{var i=pe(),a=w(i);q(a,{"aria-label":`Media`,children:(e,n)=>{var r=fe(),i=w(r);U(i,{value:`photos`,children:(e,n)=>{var r=le();ne(w(r),{size:18}),D(),t(e,r)},$$slots:{default:!0}});var a=v(i,2);U(a,{value:`videos`,children:(e,n)=>{var r=ue();ie(w(r),{size:18}),D(),t(e,r)},$$slots:{default:!0}}),U(v(a,2),{value:`music`,children:(e,n)=>{var r=de();te(w(r),{size:18}),D(),t(e,r)},$$slots:{default:!0}}),t(e,r)},$$slots:{default:!0}});var o=v(a,2);Y(o,{value:`photos`,class:`py-4 text-sm`,children:(e,r)=>{D();var i=n(`128 photos`);t(e,i)},$$slots:{default:!0}});var s=v(o,2);Y(s,{value:`videos`,class:`py-4 text-sm`,children:(e,r)=>{D();var i=n(`12 videos`);t(e,i)},$$slots:{default:!0}}),Y(v(s,2),{value:`music`,class:`py-4 text-sm`,children:(e,r)=>{D();var i=n(`40 songs`);t(e,i)},$$slots:{default:!0}}),t(e,i)},$$slots:{default:!0}})}var he=r(`<!> <!>`,1),Z=r(`<!> <!> <!>`,1),ge=r(`<!> <!> <!> <!>`,1);function _e(e){let r=g(`movies`),i=g(`popular`);X(e,{class:`w-full max-w-md`,get value(){return l(r)},set value(e){h(r,e,!0)},children:(e,r)=>{var a=Z(),o=w(a);q(o,{"aria-label":`Library`,children:(e,r)=>{var i=he(),a=w(i);U(a,{value:`movies`,children:(e,r)=>{D();var i=n(`Movies`);t(e,i)},$$slots:{default:!0}}),U(v(a,2),{value:`shows`,children:(e,r)=>{D();var i=n(`Shows`);t(e,i)},$$slots:{default:!0}}),t(e,i)},$$slots:{default:!0}});var s=v(o,2);Y(s,{value:`movies`,children:(e,r)=>{X(e,{level:`secondary`,get value(){return l(i)},set value(e){h(i,e,!0)},children:(e,r)=>{var i=ge(),a=w(i);q(a,{"aria-label":`Movies`,children:(e,r)=>{var i=Z(),a=w(i);U(a,{value:`popular`,children:(e,r)=>{D();var i=n(`Popular`);t(e,i)},$$slots:{default:!0}});var o=v(a,2);U(o,{value:`new`,children:(e,r)=>{D();var i=n(`New`);t(e,i)},$$slots:{default:!0}}),U(v(o,2),{value:`watchlist`,children:(e,r)=>{D();var i=n(`Watchlist`);t(e,i)},$$slots:{default:!0}}),t(e,i)},$$slots:{default:!0}});var o=v(a,2);Y(o,{value:`popular`,class:`py-4 text-sm`,children:(e,r)=>{D();var i=n(`The most watched movies this month.`);t(e,i)},$$slots:{default:!0}});var s=v(o,2);Y(s,{value:`new`,class:`py-4 text-sm`,children:(e,r)=>{D();var i=n(`Movies added this week.`);t(e,i)},$$slots:{default:!0}}),Y(v(s,2),{value:`watchlist`,class:`py-4 text-sm`,children:(e,r)=>{D();var i=n(`Movies you saved for later.`);t(e,i)},$$slots:{default:!0}}),t(e,i)},$$slots:{default:!0}})},$$slots:{default:!0}}),Y(v(s,2),{value:`shows`,class:`py-4 text-sm`,children:(e,r)=>{D();var i=n(`Shows you're watching.`);t(e,i)},$$slots:{default:!0}}),t(e,a)},$$slots:{default:!0}})}var Q=r(`<!> <!>`,1);function ve(e){let r=[`Top stories`,`World`,`Business`,`Technology`,`Science`,`Health`,`Sports`,`Entertainment`],a=g(`Top stories`);X(e,{class:`w-full max-w-sm`,get value(){return l(a)},set value(e){h(a,e,!0)},children:(e,a)=>{var c=Q(),l=w(c);q(l,{"aria-label":`Topics`,children:(e,a)=>{var c=s(),l=w(c);o(l,16,()=>r,e=>e,(e,r)=>{U(e,{get value(){return r},children:(e,a)=>{D();var o=n();x(()=>i(o,r)),t(e,o)},$$slots:{default:!0}})}),t(e,c)},$$slots:{default:!0}});var u=v(l,2);o(u,16,()=>r,e=>e,(e,r)=>{Y(e,{get value(){return r},class:`py-4 text-sm`,children:(e,a)=>{D();var o=n();x(()=>i(o,`Stories about ${r??``}.`)),t(e,o)},$$slots:{default:!0}})}),t(e,c)},$$slots:{default:!0}})}var ye=`<script lang="ts">
  import { Tab, TabList, TabPanel, Tabs } from "#lib/index.js";
  import { Image, Music, Video } from "@lucide/svelte";

  let media = $state("photos");
<\/script>

<Tabs bind:value={media} class="w-full max-w-md">
  <TabList aria-label="Media">
    <Tab value="photos"><Image size={18} />Photos</Tab>
    <Tab value="videos"><Video size={18} />Videos</Tab>
    <Tab value="music"><Music size={18} />Music</Tab>
  </TabList>
  <TabPanel value="photos" class="py-4 text-sm">128 photos</TabPanel>
  <TabPanel value="videos" class="py-4 text-sm">12 videos</TabPanel>
  <TabPanel value="music" class="py-4 text-sm">40 songs</TabPanel>
</Tabs>
`,be=`<script lang="ts">
  import { Tab, TabList, TabPanel, Tabs } from "#lib/index.js";

  let section = $state("movies");
  let list = $state("popular");
<\/script>

<Tabs bind:value={section} class="w-full max-w-md">
  <TabList aria-label="Library">
    <Tab value="movies">Movies</Tab>
    <Tab value="shows">Shows</Tab>
  </TabList>
  <TabPanel value="movies">
    <Tabs bind:value={list} level="secondary">
      <TabList aria-label="Movies">
        <Tab value="popular">Popular</Tab>
        <Tab value="new">New</Tab>
        <Tab value="watchlist">Watchlist</Tab>
      </TabList>
      <TabPanel value="popular" class="py-4 text-sm">
        The most watched movies this month.
      </TabPanel>
      <TabPanel value="new" class="py-4 text-sm">
        Movies added this week.
      </TabPanel>
      <TabPanel value="watchlist" class="py-4 text-sm">
        Movies you saved for later.
      </TabPanel>
    </Tabs>
  </TabPanel>
  <TabPanel value="shows" class="py-4 text-sm">Shows you're watching.</TabPanel>
</Tabs>
`,xe=`<script lang="ts">
  import { Tab, TabList, TabPanel, Tabs } from "#lib/index.js";

  const TOPICS = [
    "Top stories",
    "World",
    "Business",
    "Technology",
    "Science",
    "Health",
    "Sports",
    "Entertainment",
  ];

  let topic = $state("Top stories");
<\/script>

<Tabs bind:value={topic} class="w-full max-w-sm">
  <TabList aria-label="Topics">
    {#each TOPICS as name (name)}
      <Tab value={name}>{name}</Tab>
    {/each}
  </TabList>
  {#each TOPICS as name (name)}
    <TabPanel value={name} class="py-4 text-sm">Stories about {name}.</TabPanel>
  {/each}
</Tabs>
`,Se=e({docs:()=>$}),$={intro:`Tabs switch between sections of related content on the same page, showing one at a time. To change how the same content is shown, like a calendar's day or week view, use a [Toggle Group](/toggles); to go to another page, use links.`,examples:[{title:`With icons`,description:`Put an icon before a tab's label. Tabs share the list's width equally.`,source:ye,component:me},{title:`Secondary tabs`,description:'Primary tabs sit at the top of a page and split it into its main sections. Use `level="secondary"` for tabs within one of those sections.',source:be,component:_e},{title:`Many tabs`,description:`When the tabs don't fit, the list scrolls sideways, and choosing a tab with the keyboard scrolls it into view.`,source:xe,component:ve}],accessibility:["Tabs follow the ARIA tabs pattern: a `tablist` of `tab` buttons, each controlling the `tabpanel` it shows, and each panel named by its tab.",`Tab moves into the list once, onto the chosen tab, and then into its panel. The left and right arrow keys move between tabs and choose them, and Home and End jump to the first and last.`,"Name the list with `aria-label`, unless a heading right above it already says what the tabs are for.",`The chosen tab has an indicator under it as well as a different label color, so it doesn't rely on color alone.`,`The arrow keys skip a disabled tab. Panels that aren't chosen are hidden, not removed, so what's in them keeps its state.`],api:[{name:`Tabs`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen tab's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a different tab.`},{name:`level`,type:`"primary" | "secondary"`,default:`"primary"`,description:`Primary tabs split a page into its main sections, with a short, thick indicator under the label. Secondary tabs work within a section, with a thin indicator across the whole tab.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the indicator, and of the chosen label for primary tabs. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:`Each tab fills the shared row of this size.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The `<div>` around the list and its panels."}],note:"Every other attribute, event handler and attachment passes through to the `<div>`."},{name:`TabList`,rows:[{name:`el`,type:`HTMLDivElement`,description:"Bindable. The `tablist`."},{name:`class`,type:`ClassValue`,description:`Classes for the list, a row by default.`}],note:"Every other attribute, event handler and attachment passes through to the `<div>`, including `aria-label`."},{name:`Tab`,rows:[{name:`value`,type:`T`,description:`The value the tabs take when this tab is chosen.`},{name:`el`,type:`HTMLButtonElement`,description:"Bindable. The tab's `<button>`."},{name:`class`,type:`ClassValue`,description:`Classes for the tab. Your classes override the tab's.`}],note:"Every other attribute, event handler and attachment passes through to the `<button>`, including `disabled`."},{name:`TabPanel`,rows:[{name:`value`,type:`T`,description:`The value of the tab that shows this panel.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The `tabpanel`."}],note:"Every other attribute, event handler and attachment passes through to the `<div>`, including `class`."}]};export{q as a,Y as i,Se as n,U as o,X as r,$ as t};