import{n as e}from"./BLXQ4ufn.js";import{$,C,D as ot,Dt as i,Et as a,H as o,L,P,Q,R,T,V,_t as p,a as m,b,bt as _,g,j,mt as y,n as h,pt as N,r as S,rt as A,t as w,tt as M,u,ut as D,vt as t,xt as k,z as n}from"./BfAz6tnD.js";import{C as v,d,l as ee,x}from"./gkDgEVcP.js";import{t as c}from"./o8BwM5Yy.js";function F(e){let t=e-1;return t*t*t+1}var I={name:`eighth-notes`,size:24,node:[[`path`,{d:`M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19`}],[`circle`,{cx:`18`,cy:`16`,r:`3`}],[`circle`,{cx:`6`,cy:`19`,r:`3`}]],aliases:[`music`]};I.node;var te=new Set([`$$slots`,`$$events`,`$$legacy`]),s={name:`image`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`}],[`circle`,{cx:`9`,cy:`9`,r:`2`}],[`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`}]]};s.node;var ne=new Set([`$$slots`,`$$events`,`$$legacy`]),E={name:`video`,size:24,node:[[`path`,{d:`m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5`}],[`rect`,{x:`2`,y:`6`,width:`14`,height:`12`,rx:`2`}]]};E.node;var re=new Set([`$$slots`,`$$events`,`$$legacy`]),[z,ie]=t(),ae={xs:`h-8 px-3 text-xs`,sm:`h-10 px-4 text-sm`,md:`h-12 px-4 text-sm`,lg:`h-14 px-5 text-base`,xl:`h-16 px-6 text-lg`},B={primary:`aria-selected:text-m3-primary`,secondary:`aria-selected:text-m3-secondary`,tertiary:`aria-selected:text-m3-tertiary`,error:`aria-selected:text-m3-error`,plain:`aria-selected:text-m3-on-surface`,inherit:`text-current/70 aria-selected:text-inherit`},f={primary:`bg-m3-primary`,secondary:`bg-m3-secondary`,tertiary:`bg-m3-tertiary`,error:`bg-m3-error`,plain:`bg-m3-on-surface`,inherit:`bg-current`},H=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`children`,`el`,`class`]),U=n(`<span></span>`),W=n(`<button><span><!> <!></span></button>`);function G(e,t){k(t,!0);let n=w(t,`el`,15),r=h(t,H),a=z(),o=p(()=>a.value===t.value),P=p(()=>a.level===`primary`),{leave:R,arrive:V}=a.indicator;var y=W();u(y,(e,t,n,r)=>({type:`button`,role:`tab`,id:e,"aria-selected":A(o),"aria-controls":t,tabindex:A(o)?0:-1,class:n,...r}),[()=>a.tabId(t.value),()=>a.panelId(t.value),()=>v(`relative flex flex-1 shrink-0 cursor-pointer justify-center font-medium whitespace-nowrap text-m3-on-surface-variant select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current enabled:hover:bg-current/8 disabled:cursor-not-allowed disabled:opacity-38`,ae[a.size],A(P)||a.color===`inherit`?B[a.color]:`aria-selected:text-m3-on-surface`,t.class),()=>x(r,{onclick:()=>a.select(t.value)})]);var N=Q(y),S=Q(N);j(S,()=>t.children);var $=M(S,2),C=e=>{var t=U();D(e=>g(t,1,e),[()=>T(v(`indicator absolute inset-x-0 bottom-0`,A(P)?`h-[3px] rounded-t-full`:`h-0.5`,f[a.color]))]),b(1,t,()=>V),b(2,t,()=>R),L(e,t)};ot($,e=>{A(o)&&e(C)}),i(N),i(y),m(y,e=>n(e),()=>n()),D(e=>g(N,1,e),[()=>T(v(`flex items-center gap-2`,A(P)&&`relative`))]),L(e,y),_()}function K(e){let t=[...e.currentTarget.querySelectorAll(`[role="tab"]:not(:disabled)`)],n=t.indexOf(e.target);if(n<0)return;let r=d.ARROW_RIGHT.matches(e)?t[(n+1)%t.length]:d.ARROW_LEFT.matches(e)?t.at(n-1):d.HOME.matches(e)?t[0]:d.END.matches(e)?t.at(-1):void 0;r&&(e.preventDefault(),r.focus(),r.click())}var q=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`el`,`class`]),oe=n(`<div><!></div>`);function J(e,t){k(t,!0);let n=w(t,`el`,15),r=h(t,q);var a=oe();u(a,(e,t)=>({role:`tablist`,class:e,...t}),[()=>v(`flex overflow-x-auto shadow-[inset_0_-1px_0_var(--color-m3-outline-variant)]`,t.class),()=>x(r,{onkeydown:K})]);var o=Q(a);j(o,()=>t.children),i(a),m(a,e=>n(e),()=>n()),L(e,a),_()}var se=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`children`,`el`]),ce=n(`<div><!></div>`);function Y(e,t){k(t,!0);let n=w(t,`el`,15),r=h(t,se),a=z();var o=ce();u(o,(e,n)=>({role:`tabpanel`,id:e,"aria-labelledby":n,tabindex:`0`,hidden:a.value!==t.value,...r}),[()=>a.panelId(t.value),()=>a.tabId(t.value)]);var P=Q(o);j(P,()=>t.children),i(o),m(o,e=>n(e),()=>n()),L(e,o),_()}var le=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`onChange`,`level`,`children`,`el`,`color`,`size`]),ue=n(`<div><!></div>`);function X(e,t){let n=V();k(t,!0);let r=w(t,`value`,15),a=w(t,`level`,3,`primary`),o=w(t,`el`,15),P=w(t,`color`,3,`primary`),R=w(t,`size`,3,`md`),T=h(t,le),p=e=>encodeURIComponent(String(e));ie({get value(){return r()},get color(){return P()},get size(){return R()},get level(){return a()},indicator:function(){let e;return{leave(t){return e=t.getBoundingClientRect(),{duration:0}},arrive(t){return()=>{let n=e;if(e=void 0,!n||ee.current)return{};let r=t.getBoundingClientRect(),i=n.left-r.left,a=n.width/r.width;return{duration:250,easing:F,css:(e,t)=>`transform-origin: left; translate: ${t*i}px; scale: ${e+t*a} 1;`}}}}}(),select(e){e!==r()&&(r(e),t.onChange?.(e))},tabId:e=>`${n}-tab-${p(e)}`,panelId:e=>`${n}-panel-${p(e)}`});var b=ue();u(b,()=>({...T}));var g=Q(b);j(g,()=>t.children),i(b),m(b,e=>o(e),()=>o()),L(e,b),_()}var de=n(`<!>Photos`,1),et=n(`<!>Videos`,1),tt=n(`<!>Music`,1),nt=n(`<!> <!> <!>`,1),rt=n(`<!> <!> <!> <!>`,1),Z=n(`<!> <!>`,1),l=n(`<!> <!> <!>`,1),it=n(`<!> <!> <!> <!>`,1),at=n(`<!> <!>`,1),r=e({docs:()=>O}),O={intro:`Tabs switch between sections of related content on the same page, showing one at a time. To change how the same content is shown, like a calendar's day or week view, use a [Button Group](/button-group); to go to another page, use links.`,examples:[{title:`With icons`,description:`Put an icon before a tab's label. Tabs share the list's width equally.`,source:`<script lang="ts">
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
`,component:function(e){let t=y(`photos`);X(e,{class:`w-full max-w-md`,get value(){return A(t)},set value(e){N(t,e,!0)},children:(e,t)=>{var n=rt(),r=$(n);J(r,{"aria-label":`Media`,children:(e,t)=>{var n=nt(),r=$(n);G(r,{value:`photos`,children:(e,t)=>{var n=de();(function(e,t){let n=h(t,ne);c(e,S(()=>n,{get icon(){return s}}))})($(n),{size:18}),a(),L(e,n)},$$slots:{default:!0}});var i=M(r,2);G(i,{value:`videos`,children:(e,t)=>{var n=et();(function(e,t){let n=h(t,re);c(e,S(()=>n,{get icon(){return E}}))})($(n),{size:18}),a(),L(e,n)},$$slots:{default:!0}}),G(M(i,2),{value:`music`,children:(e,t)=>{var n=tt();(function(e,t){let n=h(t,te);c(e,S(()=>n,{get icon(){return I}}))})($(n),{size:18}),a(),L(e,n)},$$slots:{default:!0}}),L(e,n)},$$slots:{default:!0}});var i=M(r,2);Y(i,{value:`photos`,class:`py-4 text-sm`,children:(e,t)=>{a();var n=o(`128 photos`);L(e,n)},$$slots:{default:!0}});var P=M(i,2);Y(P,{value:`videos`,class:`py-4 text-sm`,children:(e,t)=>{a();var n=o(`12 videos`);L(e,n)},$$slots:{default:!0}}),Y(M(P,2),{value:`music`,class:`py-4 text-sm`,children:(e,t)=>{a();var n=o(`40 songs`);L(e,n)},$$slots:{default:!0}}),L(e,n)},$$slots:{default:!0}})}},{title:`Secondary tabs`,description:'Primary tabs sit at the top of a page and split it into its main sections. Use `level="secondary"` for tabs within one of those sections.',source:`<script lang="ts">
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
`,component:function(e){let t=y(`movies`),n=y(`popular`);X(e,{class:`w-full max-w-md`,get value(){return A(t)},set value(e){N(t,e,!0)},children:(e,t)=>{var r=l(),i=$(r);J(i,{"aria-label":`Library`,children:(e,t)=>{var n=Z(),r=$(n);G(r,{value:`movies`,children:(e,t)=>{a();var n=o(`Movies`);L(e,n)},$$slots:{default:!0}}),G(M(r,2),{value:`shows`,children:(e,t)=>{a();var n=o(`Shows`);L(e,n)},$$slots:{default:!0}}),L(e,n)},$$slots:{default:!0}});var P=M(i,2);Y(P,{value:`movies`,children:(e,t)=>{X(e,{level:`secondary`,get value(){return A(n)},set value(e){N(n,e,!0)},children:(e,t)=>{var n=it(),r=$(n);J(r,{"aria-label":`Movies`,children:(e,t)=>{var n=l(),r=$(n);G(r,{value:`popular`,children:(e,t)=>{a();var n=o(`Popular`);L(e,n)},$$slots:{default:!0}});var i=M(r,2);G(i,{value:`new`,children:(e,t)=>{a();var n=o(`New`);L(e,n)},$$slots:{default:!0}}),G(M(i,2),{value:`watchlist`,children:(e,t)=>{a();var n=o(`Watchlist`);L(e,n)},$$slots:{default:!0}}),L(e,n)},$$slots:{default:!0}});var i=M(r,2);Y(i,{value:`popular`,class:`py-4 text-sm`,children:(e,t)=>{a();var n=o(`The most watched movies this month.`);L(e,n)},$$slots:{default:!0}});var P=M(i,2);Y(P,{value:`new`,class:`py-4 text-sm`,children:(e,t)=>{a();var n=o(`Movies added this week.`);L(e,n)},$$slots:{default:!0}}),Y(M(P,2),{value:`watchlist`,class:`py-4 text-sm`,children:(e,t)=>{a();var n=o(`Movies you saved for later.`);L(e,n)},$$slots:{default:!0}}),L(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}}),Y(M(P,2),{value:`shows`,class:`py-4 text-sm`,children:(e,t)=>{a();var n=o(`Shows you're watching.`);L(e,n)},$$slots:{default:!0}}),L(e,r)},$$slots:{default:!0}})}},{title:`Many tabs`,description:`When the tabs don't fit, the list scrolls sideways, and choosing a tab with the keyboard scrolls it into view.`,source:`<script lang="ts">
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
`,component:function(e){let t=[`Top stories`,`World`,`Business`,`Technology`,`Science`,`Health`,`Sports`,`Entertainment`],n=y(`Top stories`);X(e,{class:`w-full max-w-sm`,get value(){return A(n)},set value(e){N(n,e,!0)},children:(e,n)=>{var r=at(),i=$(r);J(i,{"aria-label":`Topics`,children:(e,n)=>{var r=R(),i=$(r);C(i,16,()=>t,e=>e,(e,t)=>{G(e,{get value(){return t},children:(e,n)=>{a();var r=o();D(()=>P(r,t)),L(e,r)},$$slots:{default:!0}})}),L(e,r)},$$slots:{default:!0}});var Q=M(i,2);C(Q,16,()=>t,e=>e,(e,t)=>{Y(e,{get value(){return t},class:`py-4 text-sm`,children:(e,n)=>{a();var r=o();D(()=>P(r,`Stories about ${t??``}.`)),L(e,r)},$$slots:{default:!0}})}),L(e,r)},$$slots:{default:!0}})}}],accessibility:["Tabs follow the ARIA tabs pattern: a `tablist` of `tab` buttons, each controlling the `tabpanel` it shows, and each panel named by its tab.",`Tab moves into the list once, onto the chosen tab, and then into its panel. The left and right arrow keys move between tabs and choose them, and Home and End jump to the first and last.`,"Name the list with `aria-label`, unless a heading right above it already says what the tabs are for.",`The chosen tab has an indicator under it as well as a different label color, so it doesn't rely on color alone.`,`The arrow keys skip a disabled tab. Panels that aren't chosen are hidden, not removed, so what's in them keeps its state.`],api:[{name:`Tabs`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen tab's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a different tab.`},{name:`level`,type:`"primary" | "secondary"`,default:`"primary"`,description:`Primary tabs split a page into its main sections, with a short, thick indicator under the label. Secondary tabs work within a section, with a thin indicator across the whole tab.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the indicator, and of the chosen label for primary tabs. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:`Each tab fills the shared row of this size.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The `<div>` around the list and its panels."}],note:"Every other attribute, event handler and attachment passes through to the `<div>`."},{name:`TabList`,rows:[{name:`el`,type:`HTMLDivElement`,description:"Bindable. The `tablist`."},{name:`class`,type:`ClassValue`,description:`Classes for the list, a row by default.`}],note:"Every other attribute, event handler and attachment passes through to the `<div>`, including `aria-label`."},{name:`Tab`,rows:[{name:`value`,type:`T`,description:`The value the tabs take when this tab is chosen.`},{name:`el`,type:`HTMLButtonElement`,description:"Bindable. The tab's `<button>`."},{name:`class`,type:`ClassValue`,description:`Classes for the tab. Your classes override the tab's.`}],note:"Every other attribute, event handler and attachment passes through to the `<button>`, including `disabled`."},{name:`TabPanel`,rows:[{name:`value`,type:`T`,description:`The value of the tab that shows this panel.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The `tabpanel`."}],note:"Every other attribute, event handler and attachment passes through to the `<div>`, including `class`."}]};export{J as a,Y as i,r as n,G as o,X as r,O as t};