import{n as e}from"./BLXQ4ufn.js";import{A,B,C as l,D as i,Et as c,I,L,N,Q,R as t,T,Tt as f,V,Z,_t as n,a,b,bt as v,et as y,ft as _,g,gt as S,lt as j,n as w,nt as M,pt as E,r as D,t as O,u,yt as k}from"./5qOUCoW0.js";import{C,d,l as ee,x}from"./CDzUtwvK.js";import{t as P}from"./BTmhJeIi.js";function F(e){let t=e-1;return t*t*t+1}var o={name:`eighth-notes`,size:24,node:[[`path`,{d:`M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19`}],[`circle`,{cx:`18`,cy:`16`,r:`3`}],[`circle`,{cx:`6`,cy:`19`,r:`3`}]],aliases:[`music`]};o.node;var te=new Set([`$$slots`,`$$events`,`$$legacy`]),s={name:`image`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`}],[`circle`,{cx:`9`,cy:`9`,r:`2`}],[`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`}]]};s.node;var ne=new Set([`$$slots`,`$$events`,`$$legacy`]),R={name:`video`,size:24,node:[[`path`,{d:`m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5`}],[`rect`,{x:`2`,y:`6`,width:`14`,height:`12`,rx:`2`}]]};R.node;var re=new Set([`$$slots`,`$$events`,`$$legacy`]),[z,ie]=n(),ae={xs:`h-8 px-3 text-xs`,sm:`h-10 px-4 text-sm`,md:`h-12 px-4 text-sm`,lg:`h-14 px-5 text-base`,xl:`h-16 px-6 text-lg`},oe={primary:`aria-selected:text-m3-primary`,secondary:`aria-selected:text-m3-secondary`,tertiary:`aria-selected:text-m3-tertiary`,error:`aria-selected:text-m3-error`,plain:`aria-selected:text-m3-on-surface`,inherit:`text-current/70 aria-selected:text-inherit`},h={primary:`bg-m3-primary`,secondary:`bg-m3-secondary`,tertiary:`bg-m3-tertiary`,error:`bg-m3-error`,plain:`bg-m3-on-surface`,inherit:`bg-current`},p=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`children`,`el`,`class`]),H=t(`<span></span>`),U=t(`<button><span><!> <!></span></button>`);function W(e,t){v(t,!0);let n=O(t,`el`,15),r=w(t,p),L=z(),N=S(()=>L.value===t.value),Q=S(()=>L.level===`primary`),{leave:f,arrive:V}=L.indicator;var B=U();u(B,(e,t,n,r)=>({type:`button`,role:`tab`,id:e,"aria-selected":M(N),"aria-controls":t,tabindex:M(N)?0:-1,class:n,...r}),[()=>L.tabId(t.value),()=>L.panelId(t.value),()=>C(`relative flex flex-1 shrink-0 cursor-pointer justify-center font-medium whitespace-nowrap text-m3-on-surface-variant select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current enabled:hover:bg-current/8 disabled:cursor-not-allowed disabled:opacity-38`,ae[L.size],M(Q)||L.color===`inherit`?oe[L.color]:`aria-selected:text-m3-on-surface`,t.class),()=>x(r,{onclick:()=>L.select(t.value)})]);var _=Z(B),E=Z(_);A(E,()=>t.children);var D=y(E,2),d=e=>{var t=H();j(e=>g(t,1,e),[()=>T(C(`indicator absolute inset-x-0 bottom-0`,M(Q)?`h-[3px] rounded-t-full`:`h-0.5`,h[L.color]))]),b(1,t,()=>V),b(2,t,()=>f),I(e,t)};i(D,e=>{M(N)&&e(d)}),c(_),c(B),a(B,e=>n(e),()=>n()),j(e=>g(_,1,e),[()=>T(C(`flex items-center gap-2`,M(Q)&&`relative`))]),I(e,B),k()}function G(e){let t=[...e.currentTarget.querySelectorAll(`[role="tab"]:not(:disabled)`)],n=t.indexOf(e.target);if(n<0)return;let r=d.ARROW_RIGHT.matches(e)?t[(n+1)%t.length]:d.ARROW_LEFT.matches(e)?t.at(n-1):d.HOME.matches(e)?t[0]:d.END.matches(e)?t.at(-1):void 0;r&&(e.preventDefault(),r.focus(),r.click())}var K=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`el`,`class`]),se=t(`<div><!></div>`);function q(e,t){v(t,!0);let n=O(t,`el`,15),r=w(t,K);var i=se();u(i,(e,t)=>({role:`tablist`,class:e,...t}),[()=>C(`flex overflow-x-auto shadow-[inset_0_-1px_0_var(--color-m3-outline-variant)]`,t.class),()=>x(r,{onkeydown:G})]);var L=Z(i);A(L,()=>t.children),c(i),a(i,e=>n(e),()=>n()),I(e,i),k()}var ce=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`children`,`el`]),le=t(`<div><!></div>`);function J(e,t){v(t,!0);let n=O(t,`el`,15),r=w(t,ce),i=z();var L=le();u(L,(e,n)=>({role:`tabpanel`,id:e,"aria-labelledby":n,tabindex:`0`,hidden:i.value!==t.value,...r}),[()=>i.panelId(t.value),()=>i.tabId(t.value)]);var N=Z(L);A(N,()=>t.children),c(L),a(L,e=>n(e),()=>n()),I(e,L),k()}var ue=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`onChange`,`level`,`children`,`el`,`color`,`size`]),de=t(`<div><!></div>`);function Y(e,t){let n=B();v(t,!0);let r=O(t,`value`,15),i=O(t,`level`,3,`primary`),L=O(t,`el`,15),N=O(t,`color`,3,`primary`),Q=O(t,`size`,3,`md`),T=w(t,ue),f=e=>encodeURIComponent(String(e));ie({get value(){return r()},get color(){return N()},get size(){return Q()},get level(){return i()},indicator:function(){let e;return{leave(t){return e=t.getBoundingClientRect(),{duration:0}},arrive(t){return()=>{let n=e;if(e=void 0,!n||ee.current)return{};let r=t.getBoundingClientRect(),i=n.left-r.left,c=n.width/r.width;return{duration:250,easing:F,css:(e,t)=>`transform-origin: left; translate: ${t*i}px; scale: ${e+t*c} 1;`}}}}}(),select(e){e!==r()&&(r(e),t.onChange?.(e))},tabId:e=>`${n}-tab-${f(e)}`,panelId:e=>`${n}-panel-${f(e)}`});var V=de();u(V,()=>({...T}));var b=Z(V);A(b,()=>t.children),c(V),a(V,e=>L(e),()=>L()),I(e,V),k()}var et=t(`<!>Photos`,1),tt=t(`<!>Videos`,1),nt=t(`<!>Music`,1),rt=t(`<!> <!> <!>`,1),it=t(`<!> <!> <!> <!>`,1),X=t(`<!> <!>`,1),m=t(`<!> <!> <!>`,1),at=t(`<!> <!> <!> <!>`,1),ot=t(`<!> <!>`,1),r=e({docs:()=>$}),$={intro:`Tabs switch between sections of related content on the same page, showing one at a time. To change how the same content is shown, like a calendar's day or week view, use a [Button Group](/button-group); to go to another page, use links.`,examples:[{title:`With icons`,description:`Put an icon before a tab's label. Tabs share the list's width equally.`,source:`<script lang="ts">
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
`,component:function(e){let t=E(`photos`);Y(e,{class:`w-full max-w-md`,get value(){return M(t)},set value(e){_(t,e,!0)},children:(e,t)=>{var n=it(),r=Q(n);q(r,{"aria-label":`Media`,children:(e,t)=>{var n=rt(),r=Q(n);W(r,{value:`photos`,children:(e,t)=>{var n=et();(function(e,t){let n=w(t,ne);P(e,D(()=>n,{get icon(){return s}}))})(Q(n),{size:18}),f(),I(e,n)},$$slots:{default:!0}});var i=y(r,2);W(i,{value:`videos`,children:(e,t)=>{var n=tt();(function(e,t){let n=w(t,re);P(e,D(()=>n,{get icon(){return R}}))})(Q(n),{size:18}),f(),I(e,n)},$$slots:{default:!0}}),W(y(i,2),{value:`music`,children:(e,t)=>{var n=nt();(function(e,t){let n=w(t,te);P(e,D(()=>n,{get icon(){return o}}))})(Q(n),{size:18}),f(),I(e,n)},$$slots:{default:!0}}),I(e,n)},$$slots:{default:!0}});var i=y(r,2);J(i,{value:`photos`,class:`py-4 text-sm`,children:(e,t)=>{f();var n=V(`128 photos`);I(e,n)},$$slots:{default:!0}});var c=y(i,2);J(c,{value:`videos`,class:`py-4 text-sm`,children:(e,t)=>{f();var n=V(`12 videos`);I(e,n)},$$slots:{default:!0}}),J(y(c,2),{value:`music`,class:`py-4 text-sm`,children:(e,t)=>{f();var n=V(`40 songs`);I(e,n)},$$slots:{default:!0}}),I(e,n)},$$slots:{default:!0}})}},{title:`Secondary tabs`,description:'Primary tabs sit at the top of a page and split it into its main sections. Use `level="secondary"` for tabs within one of those sections.',source:`<script lang="ts">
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
`,component:function(e){let t=E(`movies`),n=E(`popular`);Y(e,{class:`w-full max-w-md`,get value(){return M(t)},set value(e){_(t,e,!0)},children:(e,t)=>{var r=m(),i=Q(r);q(i,{"aria-label":`Library`,children:(e,t)=>{var n=X(),r=Q(n);W(r,{value:`movies`,children:(e,t)=>{f();var n=V(`Movies`);I(e,n)},$$slots:{default:!0}}),W(y(r,2),{value:`shows`,children:(e,t)=>{f();var n=V(`Shows`);I(e,n)},$$slots:{default:!0}}),I(e,n)},$$slots:{default:!0}});var c=y(i,2);J(c,{value:`movies`,children:(e,t)=>{Y(e,{level:`secondary`,get value(){return M(n)},set value(e){_(n,e,!0)},children:(e,t)=>{var n=at(),r=Q(n);q(r,{"aria-label":`Movies`,children:(e,t)=>{var n=m(),r=Q(n);W(r,{value:`popular`,children:(e,t)=>{f();var n=V(`Popular`);I(e,n)},$$slots:{default:!0}});var i=y(r,2);W(i,{value:`new`,children:(e,t)=>{f();var n=V(`New`);I(e,n)},$$slots:{default:!0}}),W(y(i,2),{value:`watchlist`,children:(e,t)=>{f();var n=V(`Watchlist`);I(e,n)},$$slots:{default:!0}}),I(e,n)},$$slots:{default:!0}});var i=y(r,2);J(i,{value:`popular`,class:`py-4 text-sm`,children:(e,t)=>{f();var n=V(`The most watched movies this month.`);I(e,n)},$$slots:{default:!0}});var c=y(i,2);J(c,{value:`new`,class:`py-4 text-sm`,children:(e,t)=>{f();var n=V(`Movies added this week.`);I(e,n)},$$slots:{default:!0}}),J(y(c,2),{value:`watchlist`,class:`py-4 text-sm`,children:(e,t)=>{f();var n=V(`Movies you saved for later.`);I(e,n)},$$slots:{default:!0}}),I(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}}),J(y(c,2),{value:`shows`,class:`py-4 text-sm`,children:(e,t)=>{f();var n=V(`Shows you're watching.`);I(e,n)},$$slots:{default:!0}}),I(e,r)},$$slots:{default:!0}})}},{title:`Many tabs`,description:`When the tabs don't fit, the list scrolls sideways, and choosing a tab with the keyboard scrolls it into view.`,source:`<script lang="ts">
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
`,component:function(e){let t=[`Top stories`,`World`,`Business`,`Technology`,`Science`,`Health`,`Sports`,`Entertainment`],n=E(`Top stories`);Y(e,{class:`w-full max-w-sm`,get value(){return M(n)},set value(e){_(n,e,!0)},children:(e,n)=>{var r=ot(),i=Q(r);q(i,{"aria-label":`Topics`,children:(e,n)=>{var r=L(),i=Q(r);l(i,16,()=>t,e=>e,(e,t)=>{W(e,{get value(){return t},children:(e,n)=>{f();var r=V();j(()=>N(r,t)),I(e,r)},$$slots:{default:!0}})}),I(e,r)},$$slots:{default:!0}});var c=y(i,2);l(c,16,()=>t,e=>e,(e,t)=>{J(e,{get value(){return t},class:`py-4 text-sm`,children:(e,n)=>{f();var r=V();j(()=>N(r,`Stories about ${t??``}.`)),I(e,r)},$$slots:{default:!0}})}),I(e,r)},$$slots:{default:!0}})}}],accessibility:["Tabs follow the ARIA tabs pattern: a `tablist` of `tab` buttons, each controlling the `tabpanel` it shows, and each panel named by its tab.",`Tab moves into the list once, onto the chosen tab, and then into its panel. The left and right arrow keys move between tabs and choose them, and Home and End jump to the first and last.`,"Name the list with `aria-label`, unless a heading right above it already says what the tabs are for.",`The chosen tab has an indicator under it as well as a different label color, so it doesn't rely on color alone.`,`The arrow keys skip a disabled tab. Panels that aren't chosen are hidden, not removed, so what's in them keeps its state.`],api:[{name:`Tabs`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen tab's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a different tab.`},{name:`level`,type:`"primary" | "secondary"`,default:`"primary"`,description:`Primary tabs split a page into its main sections, with a short, thick indicator under the label. Secondary tabs work within a section, with a thin indicator across the whole tab.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the indicator, and of the chosen label for primary tabs. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:`Each tab fills the shared row of this size.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The `<div>` around the list and its panels."}],note:"Every other attribute, event handler and attachment passes through to the `<div>`."},{name:`TabList`,rows:[{name:`el`,type:`HTMLDivElement`,description:"Bindable. The `tablist`."},{name:`class`,type:`ClassValue`,description:`Classes for the list, a row by default.`}],note:"Every other attribute, event handler and attachment passes through to the `<div>`, including `aria-label`."},{name:`Tab`,rows:[{name:`value`,type:`T`,description:`The value the tabs take when this tab is chosen.`},{name:`el`,type:`HTMLButtonElement`,description:"Bindable. The tab's `<button>`."},{name:`class`,type:`ClassValue`,description:`Classes for the tab. Your classes override the tab's.`}],note:"Every other attribute, event handler and attachment passes through to the `<button>`, including `disabled`."},{name:`TabPanel`,rows:[{name:`value`,type:`T`,description:`The value of the tab that shows this panel.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The `tabpanel`."}],note:"Every other attribute, event handler and attachment passes through to the `<div>`, including `class`."}]};export{q as a,J as i,r as n,W as o,Y as r,$ as t};