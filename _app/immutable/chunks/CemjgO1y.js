import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,E as i,Et as a,F as o,H as s,M as c,R as l,U as u,_ as d,_t as f,a as p,bt as m,d as h,dt as g,et as _,ht as v,it as y,k as ee,mt as b,n as x,nt as S,r as C,t as w,vt as T,w as E,x as D,xt as O,z as k}from"./DaaopOMg.js";import{S as A,b as j,c as M,u as N}from"./Dtu5FW1l.js";import{t as P}from"./BQzMcDga.js";function te(e){let t=e-1;return t*t*t+1}var F={name:`eighth-notes`,size:24,node:[[`path`,{d:`M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19`}],[`circle`,{cx:`18`,cy:`16`,r:`3`}],[`circle`,{cx:`6`,cy:`19`,r:`3`}]],aliases:[`music`]};F.node;var ne=new Set([`$$slots`,`$$events`,`$$legacy`]);function I(e,t){let n=x(t,ne);P(e,C(()=>n,{get icon(){return F}}))}var L={name:`image`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`}],[`circle`,{cx:`9`,cy:`9`,r:`2`}],[`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`}]]};L.node;var re=new Set([`$$slots`,`$$events`,`$$legacy`]);function ie(e,t){let n=x(t,re);P(e,C(()=>n,{get icon(){return L}}))}var R={name:`video`,size:24,node:[[`path`,{d:`m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5`}],[`rect`,{x:`2`,y:`6`,width:`14`,height:`12`,rx:`2`}]]};R.node;var ae=new Set([`$$slots`,`$$events`,`$$legacy`]);function oe(e,t){let n=x(t,ae);P(e,C(()=>n,{get icon(){return R}}))}var[z,B]=T(),V={xs:`h-8 px-3 text-xs`,sm:`h-10 px-4 text-sm`,md:`h-12 px-4 text-sm`,lg:`h-14 px-5 text-base`,xl:`h-16 px-6 text-lg`},H={primary:`aria-selected:text-m3-primary`,secondary:`aria-selected:text-m3-secondary`,tertiary:`aria-selected:text-m3-tertiary`,error:`aria-selected:text-m3-error`,plain:`aria-selected:text-m3-on-surface`,inherit:`text-current/70 aria-selected:text-inherit`},U={primary:`bg-m3-primary`,secondary:`bg-m3-secondary`,tertiary:`bg-m3-tertiary`,error:`bg-m3-error`,plain:`bg-m3-on-surface`,inherit:`bg-current`},W=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`children`,`el`,`class`]),G=n(`<span></span>`),K=n(`<button><span><!> <!></span></button>`);function q(e,n){O(n,!0);let a=w(n,`el`,15),o=x(n,W),s=z(),u=f(()=>s.value===n.value),_=f(()=>s.level===`primary`),{leave:v,arrive:b}=s.indicator;var C=K();h(C,(e,t,n,r)=>({type:`button`,role:`tab`,id:e,"aria-selected":y(u),"aria-controls":t,tabindex:y(u)?0:-1,class:n,...r}),[()=>s.tabId(n.value),()=>s.panelId(n.value),()=>A(`relative flex flex-1 shrink-0 cursor-pointer justify-center font-medium whitespace-nowrap text-m3-on-surface-variant select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current enabled:hover:bg-current/8 disabled:cursor-not-allowed disabled:opacity-38`,V[s.size],y(_)||s.color===`inherit`?H[s.color]:`aria-selected:text-m3-on-surface`,n.class),()=>j(o,{onclick:()=>s.select(n.value)})]);var T=t(C),E=t(T);c(E,()=>n.children);var k=S(E,2),M=e=>{var t=G();g(e=>d(t,1,e),[()=>i(A(`indicator absolute inset-x-0 bottom-0`,y(_)?`h-[3px] rounded-t-full`:`h-0.5`,U[s.color]))]),D(1,t,()=>b),D(2,t,()=>v),l(e,t)};ee(k,e=>{y(u)&&e(M)}),r(T),r(C),p(C,e=>a(e),()=>a()),g(e=>d(T,1,e),[()=>i(A(`flex items-center gap-2`,y(_)&&`relative`))]),l(e,C),m()}function se(e){let t=[...e.currentTarget.querySelectorAll(`[role="tab"]:not(:disabled)`)],n=t.indexOf(e.target);if(n<0)return;let r=N.ARROW_RIGHT.matches(e)?t[(n+1)%t.length]:N.ARROW_LEFT.matches(e)?t.at(n-1):N.HOME.matches(e)?t[0]:N.END.matches(e)?t.at(-1):void 0;r&&(e.preventDefault(),r.focus(),r.click())}var ce=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`el`,`class`]),le=n(`<div><!></div>`);function J(e,n){O(n,!0);let i=w(n,`el`,15),a=x(n,ce);var o=le();h(o,(e,t)=>({role:`tablist`,class:e,...t}),[()=>A(`flex overflow-x-auto shadow-[inset_0_-1px_0_var(--color-m3-outline-variant)]`,n.class),()=>j(a,{onkeydown:se})]);var s=t(o);c(s,()=>n.children),r(o),p(o,e=>i(e),()=>i()),l(e,o),m()}var ue=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`children`,`el`]),de=n(`<div><!></div>`);function Y(e,n){O(n,!0);let i=w(n,`el`,15),a=x(n,ue),o=z();var s=de();h(s,(e,t)=>({role:`tabpanel`,id:e,"aria-labelledby":t,tabindex:`0`,hidden:o.value!==n.value,...a}),[()=>o.panelId(n.value),()=>o.tabId(n.value)]);var u=t(s);c(u,()=>n.children),r(s),p(s,e=>i(e),()=>i()),l(e,s),m()}function fe(){let e;return{leave(t){return e=t.getBoundingClientRect(),{duration:0}},arrive(t){return()=>{let n=e;if(e=void 0,!n||M.current)return{};let r=t.getBoundingClientRect(),i=n.left-r.left,a=n.width/r.width;return{duration:250,easing:te,css:(e,t)=>`transform-origin: left; translate: ${t*i}px; scale: ${e+t*a} 1;`}}}}}var pe=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`onChange`,`level`,`children`,`el`,`color`,`size`]),me=n(`<div><!></div>`);function X(e,n){let i=s();O(n,!0);let a=w(n,`value`,15),o=w(n,`level`,3,`primary`),u=w(n,`el`,15),d=w(n,`color`,3,`primary`),f=w(n,`size`,3,`md`),g=x(n,pe),_=e=>encodeURIComponent(String(e));B({get value(){return a()},get color(){return d()},get size(){return f()},get level(){return o()},indicator:fe(),select(e){e!==a()&&(a(e),n.onChange?.(e))},tabId:e=>`${i}-tab-${_(e)}`,panelId:e=>`${i}-panel-${_(e)}`});var v=me();h(v,()=>({...g}));var y=t(v);c(y,()=>n.children),r(v),p(v,e=>u(e),()=>u()),l(e,v),m()}var he=n(`<!>Photos`,1),ge=n(`<!>Videos`,1),_e=n(`<!>Music`,1),ve=n(`<!> <!> <!>`,1),ye=n(`<!> <!> <!> <!>`,1);function be(e){let t=v(`photos`);X(e,{class:`w-full max-w-md`,get value(){return y(t)},set value(e){b(t,e,!0)},children:(e,t)=>{var n=ye(),r=_(n);J(r,{"aria-label":`Media`,children:(e,t)=>{var n=ve(),r=_(n);q(r,{value:`photos`,children:(e,t)=>{var n=he();ie(_(n),{size:18}),a(),l(e,n)},$$slots:{default:!0}});var i=S(r,2);q(i,{value:`videos`,children:(e,t)=>{var n=ge();oe(_(n),{size:18}),a(),l(e,n)},$$slots:{default:!0}}),q(S(i,2),{value:`music`,children:(e,t)=>{var n=_e();I(_(n),{size:18}),a(),l(e,n)},$$slots:{default:!0}}),l(e,n)},$$slots:{default:!0}});var i=S(r,2);Y(i,{value:`photos`,class:`py-4 text-sm`,children:(e,t)=>{a();var n=u(`128 photos`);l(e,n)},$$slots:{default:!0}});var o=S(i,2);Y(o,{value:`videos`,class:`py-4 text-sm`,children:(e,t)=>{a();var n=u(`12 videos`);l(e,n)},$$slots:{default:!0}}),Y(S(o,2),{value:`music`,class:`py-4 text-sm`,children:(e,t)=>{a();var n=u(`40 songs`);l(e,n)},$$slots:{default:!0}}),l(e,n)},$$slots:{default:!0}})}var xe=n(`<!> <!>`,1),Z=n(`<!> <!> <!>`,1),Q=n(`<!> <!> <!> <!>`,1);function Se(e){let t=v(`movies`),n=v(`popular`);X(e,{class:`w-full max-w-md`,get value(){return y(t)},set value(e){b(t,e,!0)},children:(e,t)=>{var r=Z(),i=_(r);J(i,{"aria-label":`Library`,children:(e,t)=>{var n=xe(),r=_(n);q(r,{value:`movies`,children:(e,t)=>{a();var n=u(`Movies`);l(e,n)},$$slots:{default:!0}}),q(S(r,2),{value:`shows`,children:(e,t)=>{a();var n=u(`Shows`);l(e,n)},$$slots:{default:!0}}),l(e,n)},$$slots:{default:!0}});var o=S(i,2);Y(o,{value:`movies`,children:(e,t)=>{X(e,{level:`secondary`,get value(){return y(n)},set value(e){b(n,e,!0)},children:(e,t)=>{var n=Q(),r=_(n);J(r,{"aria-label":`Movies`,children:(e,t)=>{var n=Z(),r=_(n);q(r,{value:`popular`,children:(e,t)=>{a();var n=u(`Popular`);l(e,n)},$$slots:{default:!0}});var i=S(r,2);q(i,{value:`new`,children:(e,t)=>{a();var n=u(`New`);l(e,n)},$$slots:{default:!0}}),q(S(i,2),{value:`watchlist`,children:(e,t)=>{a();var n=u(`Watchlist`);l(e,n)},$$slots:{default:!0}}),l(e,n)},$$slots:{default:!0}});var i=S(r,2);Y(i,{value:`popular`,class:`py-4 text-sm`,children:(e,t)=>{a();var n=u(`The most watched movies this month.`);l(e,n)},$$slots:{default:!0}});var o=S(i,2);Y(o,{value:`new`,class:`py-4 text-sm`,children:(e,t)=>{a();var n=u(`Movies added this week.`);l(e,n)},$$slots:{default:!0}}),Y(S(o,2),{value:`watchlist`,class:`py-4 text-sm`,children:(e,t)=>{a();var n=u(`Movies you saved for later.`);l(e,n)},$$slots:{default:!0}}),l(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}}),Y(S(o,2),{value:`shows`,class:`py-4 text-sm`,children:(e,t)=>{a();var n=u(`Shows you're watching.`);l(e,n)},$$slots:{default:!0}}),l(e,r)},$$slots:{default:!0}})}var Ce=n(`<!> <!>`,1);function we(e){let t=[`Top stories`,`World`,`Business`,`Technology`,`Science`,`Health`,`Sports`,`Entertainment`],n=v(`Top stories`);X(e,{class:`w-full max-w-sm`,get value(){return y(n)},set value(e){b(n,e,!0)},children:(e,n)=>{var r=Ce(),i=_(r);J(i,{"aria-label":`Topics`,children:(e,n)=>{var r=k(),i=_(r);E(i,16,()=>t,e=>e,(e,t)=>{q(e,{get value(){return t},children:(e,n)=>{a();var r=u();g(()=>o(r,t)),l(e,r)},$$slots:{default:!0}})}),l(e,r)},$$slots:{default:!0}});var s=S(i,2);E(s,16,()=>t,e=>e,(e,t)=>{Y(e,{get value(){return t},class:`py-4 text-sm`,children:(e,n)=>{a();var r=u();g(()=>o(r,`Stories about ${t??``}.`)),l(e,r)},$$slots:{default:!0}})}),l(e,r)},$$slots:{default:!0}})}var Te=`<script lang="ts">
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
`,Ee=`<script lang="ts">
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
`,De=`<script lang="ts">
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
`,Oe=e({docs:()=>$}),$={intro:`Tabs switch between sections of related content on the same page, showing one at a time. To change how the same content is shown, like a calendar's day or week view, use a [Button Group](/button-group); to go to another page, use links.`,examples:[{title:`With icons`,description:`Put an icon before a tab's label. Tabs share the list's width equally.`,source:Te,component:be},{title:`Secondary tabs`,description:'Primary tabs sit at the top of a page and split it into its main sections. Use `level="secondary"` for tabs within one of those sections.',source:Ee,component:Se},{title:`Many tabs`,description:`When the tabs don't fit, the list scrolls sideways, and choosing a tab with the keyboard scrolls it into view.`,source:De,component:we}],accessibility:["Tabs follow the ARIA tabs pattern: a `tablist` of `tab` buttons, each controlling the `tabpanel` it shows, and each panel named by its tab.",`Tab moves into the list once, onto the chosen tab, and then into its panel. The left and right arrow keys move between tabs and choose them, and Home and End jump to the first and last.`,"Name the list with `aria-label`, unless a heading right above it already says what the tabs are for.",`The chosen tab has an indicator under it as well as a different label color, so it doesn't rely on color alone.`,`The arrow keys skip a disabled tab. Panels that aren't chosen are hidden, not removed, so what's in them keeps its state.`],api:[{name:`Tabs`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen tab's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a different tab.`},{name:`level`,type:`"primary" | "secondary"`,default:`"primary"`,description:`Primary tabs split a page into its main sections, with a short, thick indicator under the label. Secondary tabs work within a section, with a thin indicator across the whole tab.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the indicator, and of the chosen label for primary tabs. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:`Each tab fills the shared row of this size.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The `<div>` around the list and its panels."}],note:"Every other attribute, event handler and attachment passes through to the `<div>`."},{name:`TabList`,rows:[{name:`el`,type:`HTMLDivElement`,description:"Bindable. The `tablist`."},{name:`class`,type:`ClassValue`,description:`Classes for the list, a row by default.`}],note:"Every other attribute, event handler and attachment passes through to the `<div>`, including `aria-label`."},{name:`Tab`,rows:[{name:`value`,type:`T`,description:`The value the tabs take when this tab is chosen.`},{name:`el`,type:`HTMLButtonElement`,description:"Bindable. The tab's `<button>`."},{name:`class`,type:`ClassValue`,description:`Classes for the tab. Your classes override the tab's.`}],note:"Every other attribute, event handler and attachment passes through to the `<button>`, including `disabled`."},{name:`TabPanel`,rows:[{name:`value`,type:`T`,description:`The value of the tab that shows this panel.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The `tabpanel`."}],note:"Every other attribute, event handler and attachment passes through to the `<div>`, including `class`."}]};export{J as a,Y as i,Oe as n,q as o,X as r,$ as t};