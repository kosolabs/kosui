import{n as e}from"./XKyaHtl9.js";import{E as t,F as n,G as r,H as i,K as a,M as o,Q as s,St as c,U as l,V as u,_ as d,_t as f,a as p,bt as m,d as h,dt as g,ft as _,lt as v,mt as y,n as b,ot as x,r as S,rt as C,st as w,t as T,v as E,xt as D,yt as O}from"./DE1w6tlj.js";import{_ as k,l as A,y as j}from"./k9SR-AZJ.js";import{n as M}from"./BmRuMube.js";var N={name:`eighth-notes`,size:24,node:[[`path`,{d:`M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19`}],[`circle`,{cx:`18`,cy:`16`,r:`3`}],[`circle`,{cx:`6`,cy:`19`,r:`3`}]],aliases:[`music`]};N.node;var ee=new Set([`$$slots`,`$$events`,`$$legacy`]);function te(e,t){let n=b(t,ee);M(e,S(()=>n,{get icon(){return N}}))}var P={name:`image`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`}],[`circle`,{cx:`9`,cy:`9`,r:`2`}],[`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`}]]};P.node;var F=new Set([`$$slots`,`$$events`,`$$legacy`]);function ne(e,t){let n=b(t,F);M(e,S(()=>n,{get icon(){return P}}))}var I={name:`video`,size:24,node:[[`path`,{d:`m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5`}],[`rect`,{x:`2`,y:`6`,width:`14`,height:`12`,rx:`2`}]]};I.node;var re=new Set([`$$slots`,`$$events`,`$$legacy`]);function ie(e,t){let n=b(t,re);M(e,S(()=>n,{get icon(){return I}}))}var[L,ae]=f(),R={xs:`h-7 px-3 text-xs`,sm:`h-9 px-4 text-sm`,md:`h-11 px-4 text-sm`,lg:`h-13 px-5 text-base`,xl:`h-15 px-6 text-lg`},z={primary:`aria-selected:text-m3-primary`,secondary:`aria-selected:text-m3-secondary`,tertiary:`aria-selected:text-m3-tertiary`,error:`aria-selected:text-m3-error`,plain:`aria-selected:text-m3-on-surface`,inherit:`text-current/70 aria-selected:text-inherit`},B={primary:`after:bg-m3-primary`,secondary:`after:bg-m3-secondary`,tertiary:`after:bg-m3-tertiary`,error:`after:bg-m3-error`,plain:`after:bg-m3-on-surface`,inherit:`after:bg-current`},V=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`children`,`el`,`class`]),H=l(`<button><span><!></span></button>`);function U(e,t){m(t,!0);let n=T(t,`el`,15),r=b(t,V),i=L(),a=y(()=>i.value===t.value),l=y(()=>i.level===`primary`);var f=H();h(f,(e,t,n,r)=>({type:`button`,role:`tab`,id:e,"aria-selected":s(a),"aria-controls":t,tabindex:s(a)?0:-1,class:n,...r}),[()=>i.tabId(t.value),()=>i.panelId(t.value),()=>j(`relative flex flex-1 shrink-0 cursor-pointer justify-center font-medium whitespace-nowrap text-m3-on-surface-variant select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current enabled:hover:bg-current/8 disabled:cursor-not-allowed disabled:opacity-38`,R[i.size],s(l)||i.color===`inherit`?z[i.color]:`aria-selected:text-m3-on-surface`,t.class),()=>k(r,{onclick:()=>i.select(t.value)})]);var g=x(f),_=x(g);o(_,()=>t.children),c(g),c(f),p(f,e=>n(e),()=>n()),C(e=>d(g,1,e),[()=>E(j(`flex items-center gap-2`,s(l)&&`relative`,s(a)&&[`after:absolute after:inset-x-0 after:bottom-0`,s(l)?`after:h-[3px] after:rounded-t-full`:`after:h-0.5`,B[i.color]]))]),u(e,f),O()}function W(e){let t=[...e.currentTarget.querySelectorAll(`[role="tab"]:not(:disabled)`)],n=t.indexOf(e.target);if(n<0)return;let r=A.ARROW_RIGHT.matches(e)?t[(n+1)%t.length]:A.ARROW_LEFT.matches(e)?t.at(n-1):A.HOME.matches(e)?t[0]:A.END.matches(e)?t.at(-1):void 0;r&&(e.preventDefault(),r.focus(),r.click())}var G=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`el`,`class`]),K=l(`<div><!></div>`);function q(e,t){m(t,!0);let n=T(t,`el`,15),r=b(t,G);var i=K();h(i,(e,t)=>({role:`tablist`,class:e,...t}),[()=>j(`flex overflow-x-auto shadow-[inset_0_-1px_0_var(--color-m3-outline-variant)]`,t.class),()=>k(r,{onkeydown:W})]);var a=x(i);o(a,()=>t.children),c(i),p(i,e=>n(e),()=>n()),u(e,i),O()}var J=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`children`,`el`]),oe=l(`<div><!></div>`);function Y(e,t){m(t,!0);let n=T(t,`el`,15),r=b(t,J),i=L();var a=oe();h(a,(e,n)=>({role:`tabpanel`,id:e,"aria-labelledby":n,tabindex:`0`,hidden:i.value!==t.value,...r}),[()=>i.panelId(t.value),()=>i.tabId(t.value)]);var s=x(a);o(s,()=>t.children),c(a),p(a,e=>n(e),()=>n()),u(e,a),O()}var se=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`onChange`,`level`,`children`,`el`,`color`,`size`]),ce=l(`<div><!></div>`);function X(e,t){let n=r();m(t,!0);let i=T(t,`value`,15),a=T(t,`level`,3,`primary`),s=T(t,`el`,15),l=T(t,`color`,3,`primary`),d=T(t,`size`,3,`md`),f=b(t,se),g=e=>encodeURIComponent(String(e));ae({get value(){return i()},get color(){return l()},get size(){return d()},get level(){return a()},select(e){e!==i()&&(i(e),t.onChange?.(e))},tabId:e=>`${n}-tab-${g(e)}`,panelId:e=>`${n}-panel-${g(e)}`});var _=ce();h(_,()=>({...f}));var v=x(_);o(v,()=>t.children),c(_),p(_,e=>s(e),()=>s()),u(e,_),O()}var le=l(`<!>Photos`,1),ue=l(`<!>Videos`,1),de=l(`<!>Music`,1),fe=l(`<!> <!> <!>`,1),pe=l(`<!> <!> <!> <!>`,1);function me(e){let t=_(`photos`);X(e,{class:`w-full max-w-md`,get value(){return s(t)},set value(e){g(t,e,!0)},children:(e,t)=>{var n=pe(),r=w(n);q(r,{"aria-label":`Media`,children:(e,t)=>{var n=fe(),r=w(n);U(r,{value:`photos`,children:(e,t)=>{var n=le();ne(w(n),{size:18}),D(),u(e,n)},$$slots:{default:!0}});var i=v(r,2);U(i,{value:`videos`,children:(e,t)=>{var n=ue();ie(w(n),{size:18}),D(),u(e,n)},$$slots:{default:!0}}),U(v(i,2),{value:`music`,children:(e,t)=>{var n=de();te(w(n),{size:18}),D(),u(e,n)},$$slots:{default:!0}}),u(e,n)},$$slots:{default:!0}});var i=v(r,2);Y(i,{value:`photos`,class:`py-4 text-sm`,children:(e,t)=>{D();var n=a(`128 photos`);u(e,n)},$$slots:{default:!0}});var o=v(i,2);Y(o,{value:`videos`,class:`py-4 text-sm`,children:(e,t)=>{D();var n=a(`12 videos`);u(e,n)},$$slots:{default:!0}}),Y(v(o,2),{value:`music`,class:`py-4 text-sm`,children:(e,t)=>{D();var n=a(`40 songs`);u(e,n)},$$slots:{default:!0}}),u(e,n)},$$slots:{default:!0}})}var he=l(`<!> <!>`,1),Z=l(`<!> <!> <!>`,1),ge=l(`<!> <!> <!> <!>`,1);function _e(e){let t=_(`movies`),n=_(`popular`);X(e,{class:`w-full max-w-md`,get value(){return s(t)},set value(e){g(t,e,!0)},children:(e,t)=>{var r=Z(),i=w(r);q(i,{"aria-label":`Library`,children:(e,t)=>{var n=he(),r=w(n);U(r,{value:`movies`,children:(e,t)=>{D();var n=a(`Movies`);u(e,n)},$$slots:{default:!0}}),U(v(r,2),{value:`shows`,children:(e,t)=>{D();var n=a(`Shows`);u(e,n)},$$slots:{default:!0}}),u(e,n)},$$slots:{default:!0}});var o=v(i,2);Y(o,{value:`movies`,children:(e,t)=>{X(e,{level:`secondary`,get value(){return s(n)},set value(e){g(n,e,!0)},children:(e,t)=>{var n=ge(),r=w(n);q(r,{"aria-label":`Movies`,children:(e,t)=>{var n=Z(),r=w(n);U(r,{value:`popular`,children:(e,t)=>{D();var n=a(`Popular`);u(e,n)},$$slots:{default:!0}});var i=v(r,2);U(i,{value:`new`,children:(e,t)=>{D();var n=a(`New`);u(e,n)},$$slots:{default:!0}}),U(v(i,2),{value:`watchlist`,children:(e,t)=>{D();var n=a(`Watchlist`);u(e,n)},$$slots:{default:!0}}),u(e,n)},$$slots:{default:!0}});var i=v(r,2);Y(i,{value:`popular`,class:`py-4 text-sm`,children:(e,t)=>{D();var n=a(`The most watched movies this month.`);u(e,n)},$$slots:{default:!0}});var o=v(i,2);Y(o,{value:`new`,class:`py-4 text-sm`,children:(e,t)=>{D();var n=a(`Movies added this week.`);u(e,n)},$$slots:{default:!0}}),Y(v(o,2),{value:`watchlist`,class:`py-4 text-sm`,children:(e,t)=>{D();var n=a(`Movies you saved for later.`);u(e,n)},$$slots:{default:!0}}),u(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}}),Y(v(o,2),{value:`shows`,class:`py-4 text-sm`,children:(e,t)=>{D();var n=a(`Shows you're watching.`);u(e,n)},$$slots:{default:!0}}),u(e,r)},$$slots:{default:!0}})}var Q=l(`<!> <!>`,1);function ve(e){let r=[`Top stories`,`World`,`Business`,`Technology`,`Science`,`Health`,`Sports`,`Entertainment`],o=_(`Top stories`);X(e,{class:`w-full max-w-sm`,get value(){return s(o)},set value(e){g(o,e,!0)},children:(e,o)=>{var s=Q(),c=w(s);q(c,{"aria-label":`Topics`,children:(e,o)=>{var s=i(),c=w(s);t(c,16,()=>r,e=>e,(e,t)=>{U(e,{get value(){return t},children:(e,r)=>{D();var i=a();C(()=>n(i,t)),u(e,i)},$$slots:{default:!0}})}),u(e,s)},$$slots:{default:!0}});var l=v(c,2);t(l,16,()=>r,e=>e,(e,t)=>{Y(e,{get value(){return t},class:`py-4 text-sm`,children:(e,r)=>{D();var i=a();C(()=>n(i,`Stories about ${t??``}.`)),u(e,i)},$$slots:{default:!0}})}),u(e,s)},$$slots:{default:!0}})}var ye=`<script lang="ts">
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