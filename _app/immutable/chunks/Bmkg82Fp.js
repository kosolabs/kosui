import{n as e}from"./BLXQ4ufn.js";import{$ as t,C as n,Et as r,H as i,L as a,O as o,P as s,Q as c,R as l,T as u,Tt as d,V as f,_t as p,a as m,b as h,bt as g,g as _,gt as v,j as y,mt as b,n as x,pt as S,r as C,rt as w,t as T,tt as E,u as D,ut as O,yt as k,z as A}from"./ItJrAwJh.js";import{C as j,d as M,l as ee,x as N}from"./axD4XGDC.js";import{t as P}from"./r2QD1KzZ.js";function F(e){let t=e-1;return t*t*t+1}var I={name:`eighth-notes`,size:24,node:[[`path`,{d:`M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19`}],[`circle`,{cx:`18`,cy:`16`,r:`3`}],[`circle`,{cx:`6`,cy:`19`,r:`3`}]],aliases:[`music`]};I.node;var te=new Set([`$$slots`,`$$events`,`$$legacy`]),L={name:`image`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`}],[`circle`,{cx:`9`,cy:`9`,r:`2`}],[`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`}]]};L.node;var ne=new Set([`$$slots`,`$$events`,`$$legacy`]),R={name:`video`,size:24,node:[[`path`,{d:`m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5`}],[`rect`,{x:`2`,y:`6`,width:`14`,height:`12`,rx:`2`}]]};R.node;var re=new Set([`$$slots`,`$$events`,`$$legacy`]),[z,ie]=p(),ae={xs:`h-8 px-3 text-xs`,sm:`h-10 px-4 text-sm`,md:`h-12 px-4 text-sm`,lg:`h-14 px-5 text-base`,xl:`h-16 px-6 text-lg`},B={primary:`aria-selected:text-m3-primary`,secondary:`aria-selected:text-m3-secondary`,tertiary:`aria-selected:text-m3-tertiary`,error:`aria-selected:text-m3-error`,plain:`aria-selected:text-m3-on-surface`,inherit:`text-current/70 aria-selected:text-inherit`},V={primary:`bg-m3-primary`,secondary:`bg-m3-secondary`,tertiary:`bg-m3-tertiary`,error:`bg-m3-error`,plain:`bg-m3-on-surface`,inherit:`bg-current`},H=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`children`,`el`,`class`]),U=A(`<span></span>`),W=A(`<button><span><!> <!></span></button>`);function G(e,t){g(t,!0);let n=T(t,`el`,15),i=x(t,H),s=z(),l=v(()=>s.value===t.value),d=v(()=>s.level===`primary`),{leave:f,arrive:p}=s.indicator;var b=W();D(b,(e,t,n,r)=>({type:`button`,role:`tab`,id:e,"aria-selected":w(l),"aria-controls":t,tabindex:w(l)?0:-1,class:n,...r}),[()=>s.tabId(t.value),()=>s.panelId(t.value),()=>j(`relative flex flex-1 shrink-0 cursor-pointer justify-center font-medium whitespace-nowrap text-m3-on-surface-variant select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current enabled:hover:bg-current/8 disabled:cursor-not-allowed disabled:opacity-38`,ae[s.size],w(d)||s.color===`inherit`?B[s.color]:`aria-selected:text-m3-on-surface`,t.class),()=>N(i,{onclick:()=>s.select(t.value)})]);var S=c(b),C=c(S);y(C,()=>t.children);var A=E(C,2),M=e=>{var t=U();O(e=>_(t,1,e),[()=>u(j(`indicator absolute inset-x-0 bottom-0`,w(d)?`h-[3px] rounded-t-full`:`h-0.5`,V[s.color]))]),h(1,t,()=>p),h(2,t,()=>f),a(e,t)};o(A,e=>{w(l)&&e(M)}),r(S),r(b),m(b,e=>n(e),()=>n()),O(e=>_(S,1,e),[()=>u(j(`flex items-center gap-2`,w(d)&&`relative`))]),a(e,b),k()}function K(e){let t=[...e.currentTarget.querySelectorAll(`[role="tab"]:not(:disabled)`)],n=t.indexOf(e.target);if(n<0)return;let r=M.ARROW_RIGHT.matches(e)?t[(n+1)%t.length]:M.ARROW_LEFT.matches(e)?t.at(n-1):M.HOME.matches(e)?t[0]:M.END.matches(e)?t.at(-1):void 0;r&&(e.preventDefault(),r.focus(),r.click())}var q=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`el`,`class`]),oe=A(`<div><!></div>`);function J(e,t){g(t,!0);let n=T(t,`el`,15),i=x(t,q);var o=oe();D(o,(e,t)=>({role:`tablist`,class:e,...t}),[()=>j(`flex overflow-x-auto shadow-[inset_0_-1px_0_var(--color-m3-outline-variant)]`,t.class),()=>N(i,{onkeydown:K})]);var s=c(o);y(s,()=>t.children),r(o),m(o,e=>n(e),()=>n()),a(e,o),k()}var se=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`children`,`el`]),ce=A(`<div><!></div>`);function Y(e,t){g(t,!0);let n=T(t,`el`,15),i=x(t,se),o=z();var s=ce();D(s,(e,n)=>({role:`tabpanel`,id:e,"aria-labelledby":n,tabindex:`0`,hidden:o.value!==t.value,...i}),[()=>o.panelId(t.value),()=>o.tabId(t.value)]);var l=c(s);y(l,()=>t.children),r(s),m(s,e=>n(e),()=>n()),a(e,s),k()}function le(){let e;return{leave(t){return e=t.getBoundingClientRect(),{duration:0}},arrive(t){return()=>{let n=e;if(e=void 0,!n||ee.current)return{};let r=t.getBoundingClientRect(),i=n.left-r.left,a=n.width/r.width;return{duration:250,easing:F,css:(e,t)=>`transform-origin: left; translate: ${t*i}px; scale: ${e+t*a} 1;`}}}}}var ue=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`onChange`,`level`,`children`,`el`,`color`,`size`]),de=A(`<div><!></div>`);function X(e,t){let n=f();g(t,!0);let i=T(t,`value`,15),o=T(t,`level`,3,`primary`),s=T(t,`el`,15),l=T(t,`color`,3,`primary`),u=T(t,`size`,3,`md`),d=x(t,ue),p=e=>encodeURIComponent(String(e));ie({get value(){return i()},get color(){return l()},get size(){return u()},get level(){return o()},indicator:le(),select(e){e!==i()&&(i(e),t.onChange?.(e))},tabId:e=>`${n}-tab-${p(e)}`,panelId:e=>`${n}-panel-${p(e)}`});var h=de();D(h,()=>({...d}));var _=c(h);y(_,()=>t.children),r(h),m(h,e=>s(e),()=>s()),a(e,h),k()}var et=A(`<!>Photos`,1),tt=A(`<!>Videos`,1),nt=A(`<!>Music`,1),rt=A(`<!> <!> <!>`,1),Z=A(`<!> <!> <!> <!>`,1),it=A(`<!> <!>`,1),Q=A(`<!> <!> <!>`,1),at=A(`<!> <!> <!> <!>`,1),ot=A(`<!> <!>`,1),st=e({docs:()=>$}),$={intro:`Tabs switch between sections of related content on the same page, showing one at a time. To change how the same content is shown, like a calendar's day or week view, use a [Button Group](/button-group); to go to another page, use links.`,examples:[{title:`With icons`,description:`Put an icon before a tab's label. Tabs share the list's width equally.`,source:`<script lang="ts">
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
`,component:function(e){let n=b(`photos`);X(e,{class:`w-full max-w-md`,get value(){return w(n)},set value(e){S(n,e,!0)},children:(e,n)=>{var r=Z(),o=t(r);J(o,{"aria-label":`Media`,children:(e,n)=>{var r=rt(),i=t(r);G(i,{value:`photos`,children:(e,n)=>{var r=et();(function(e,t){let n=x(t,ne);P(e,C(()=>n,{get icon(){return L}}))})(t(r),{size:18}),d(),a(e,r)},$$slots:{default:!0}});var o=E(i,2);G(o,{value:`videos`,children:(e,n)=>{var r=tt();(function(e,t){let n=x(t,re);P(e,C(()=>n,{get icon(){return R}}))})(t(r),{size:18}),d(),a(e,r)},$$slots:{default:!0}}),G(E(o,2),{value:`music`,children:(e,n)=>{var r=nt();(function(e,t){let n=x(t,te);P(e,C(()=>n,{get icon(){return I}}))})(t(r),{size:18}),d(),a(e,r)},$$slots:{default:!0}}),a(e,r)},$$slots:{default:!0}});var s=E(o,2);Y(s,{value:`photos`,class:`py-4 text-sm`,children:(e,t)=>{d();var n=i(`128 photos`);a(e,n)},$$slots:{default:!0}});var c=E(s,2);Y(c,{value:`videos`,class:`py-4 text-sm`,children:(e,t)=>{d();var n=i(`12 videos`);a(e,n)},$$slots:{default:!0}}),Y(E(c,2),{value:`music`,class:`py-4 text-sm`,children:(e,t)=>{d();var n=i(`40 songs`);a(e,n)},$$slots:{default:!0}}),a(e,r)},$$slots:{default:!0}})}},{title:`Secondary tabs`,description:'Primary tabs sit at the top of a page and split it into its main sections. Use `level="secondary"` for tabs within one of those sections.',source:`<script lang="ts">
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
`,component:function(e){let n=b(`movies`),r=b(`popular`);X(e,{class:`w-full max-w-md`,get value(){return w(n)},set value(e){S(n,e,!0)},children:(e,n)=>{var o=Q(),s=t(o);J(s,{"aria-label":`Library`,children:(e,n)=>{var r=it(),o=t(r);G(o,{value:`movies`,children:(e,t)=>{d();var n=i(`Movies`);a(e,n)},$$slots:{default:!0}}),G(E(o,2),{value:`shows`,children:(e,t)=>{d();var n=i(`Shows`);a(e,n)},$$slots:{default:!0}}),a(e,r)},$$slots:{default:!0}});var c=E(s,2);Y(c,{value:`movies`,children:(e,n)=>{X(e,{level:`secondary`,get value(){return w(r)},set value(e){S(r,e,!0)},children:(e,n)=>{var r=at(),o=t(r);J(o,{"aria-label":`Movies`,children:(e,n)=>{var r=Q(),o=t(r);G(o,{value:`popular`,children:(e,t)=>{d();var n=i(`Popular`);a(e,n)},$$slots:{default:!0}});var s=E(o,2);G(s,{value:`new`,children:(e,t)=>{d();var n=i(`New`);a(e,n)},$$slots:{default:!0}}),G(E(s,2),{value:`watchlist`,children:(e,t)=>{d();var n=i(`Watchlist`);a(e,n)},$$slots:{default:!0}}),a(e,r)},$$slots:{default:!0}});var s=E(o,2);Y(s,{value:`popular`,class:`py-4 text-sm`,children:(e,t)=>{d();var n=i(`The most watched movies this month.`);a(e,n)},$$slots:{default:!0}});var c=E(s,2);Y(c,{value:`new`,class:`py-4 text-sm`,children:(e,t)=>{d();var n=i(`Movies added this week.`);a(e,n)},$$slots:{default:!0}}),Y(E(c,2),{value:`watchlist`,class:`py-4 text-sm`,children:(e,t)=>{d();var n=i(`Movies you saved for later.`);a(e,n)},$$slots:{default:!0}}),a(e,r)},$$slots:{default:!0}})},$$slots:{default:!0}}),Y(E(c,2),{value:`shows`,class:`py-4 text-sm`,children:(e,t)=>{d();var n=i(`Shows you're watching.`);a(e,n)},$$slots:{default:!0}}),a(e,o)},$$slots:{default:!0}})}},{title:`Many tabs`,description:`When the tabs don't fit, the list scrolls sideways, and choosing a tab with the keyboard scrolls it into view.`,source:`<script lang="ts">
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
`,component:function(e){let r=[`Top stories`,`World`,`Business`,`Technology`,`Science`,`Health`,`Sports`,`Entertainment`],o=b(`Top stories`);X(e,{class:`w-full max-w-sm`,get value(){return w(o)},set value(e){S(o,e,!0)},children:(e,o)=>{var c=ot(),u=t(c);J(u,{"aria-label":`Topics`,children:(e,o)=>{var c=l(),u=t(c);n(u,16,()=>r,e=>e,(e,t)=>{G(e,{get value(){return t},children:(e,n)=>{d();var r=i();O(()=>s(r,t)),a(e,r)},$$slots:{default:!0}})}),a(e,c)},$$slots:{default:!0}});var f=E(u,2);n(f,16,()=>r,e=>e,(e,t)=>{Y(e,{get value(){return t},class:`py-4 text-sm`,children:(e,n)=>{d();var r=i();O(()=>s(r,`Stories about ${t??``}.`)),a(e,r)},$$slots:{default:!0}})}),a(e,c)},$$slots:{default:!0}})}}],accessibility:["Tabs follow the ARIA tabs pattern: a `tablist` of `tab` buttons, each controlling the `tabpanel` it shows, and each panel named by its tab.",`Tab moves into the list once, onto the chosen tab, and then into its panel. The left and right arrow keys move between tabs and choose them, and Home and End jump to the first and last.`,"Name the list with `aria-label`, unless a heading right above it already says what the tabs are for.",`The chosen tab has an indicator under it as well as a different label color, so it doesn't rely on color alone.`,`The arrow keys skip a disabled tab. Panels that aren't chosen are hidden, not removed, so what's in them keeps its state.`],api:[{name:`Tabs`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen tab's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a different tab.`},{name:`level`,type:`"primary" | "secondary"`,default:`"primary"`,description:`Primary tabs split a page into its main sections, with a short, thick indicator under the label. Secondary tabs work within a section, with a thin indicator across the whole tab.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the indicator, and of the chosen label for primary tabs. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:`Each tab fills the shared row of this size.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The `<div>` around the list and its panels."}],note:"Every other attribute, event handler and attachment passes through to the `<div>`."},{name:`TabList`,rows:[{name:`el`,type:`HTMLDivElement`,description:"Bindable. The `tablist`."},{name:`class`,type:`ClassValue`,description:`Classes for the list, a row by default.`}],note:"Every other attribute, event handler and attachment passes through to the `<div>`, including `aria-label`."},{name:`Tab`,rows:[{name:`value`,type:`T`,description:`The value the tabs take when this tab is chosen.`},{name:`el`,type:`HTMLButtonElement`,description:"Bindable. The tab's `<button>`."},{name:`class`,type:`ClassValue`,description:`Classes for the tab. Your classes override the tab's.`}],note:"Every other attribute, event handler and attachment passes through to the `<button>`, including `disabled`."},{name:`TabPanel`,rows:[{name:`value`,type:`T`,description:`The value of the tab that shows this panel.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The `tabpanel`."}],note:"Every other attribute, event handler and attachment passes through to the `<div>`, including `class`."}]};export{J as a,Y as i,st as n,G as o,X as r,$ as t};