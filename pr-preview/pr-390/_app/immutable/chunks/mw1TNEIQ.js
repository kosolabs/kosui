import{n as e}from"./BLXQ4ufn.js";import{$,Dt as A,E,Et as i,H as a,L,O,P,Q,R,V,_,_t as p,a as m,bt as h,d,j,mt as v,n as y,pt as b,r as s,rt as S,t as f,tt as D,ut as T,vt as t,w,x,xt as k,z as n}from"./Cbzvd-rd.js";import{C,d as M,l as ee,x as N}from"./B8bGonwP.js";import{t as c}from"./sp4MCs4t.js";function F(e){let t=e-1;return t*t*t+1}var I={name:`eighth-notes`,size:24,node:[[`path`,{d:`M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19`}],[`circle`,{cx:`18`,cy:`16`,r:`3`}],[`circle`,{cx:`6`,cy:`19`,r:`3`}]],aliases:[`music`]};I.node;var te=new Set([`$$slots`,`$$events`,`$$legacy`]),o={name:`image`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`}],[`circle`,{cx:`9`,cy:`9`,r:`2`}],[`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`}]]};o.node;var ne=new Set([`$$slots`,`$$events`,`$$legacy`]),u={name:`video`,size:24,node:[[`path`,{d:`m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5`}],[`rect`,{x:`2`,y:`6`,width:`14`,height:`12`,rx:`2`}]]};u.node;var re=new Set([`$$slots`,`$$events`,`$$legacy`]),[z,ie]=t(),ae={xs:`h-8 px-3 text-xs`,sm:`h-10 px-4 text-sm`,md:`h-12 px-4 text-sm`,lg:`h-14 px-5 text-base`,xl:`h-16 px-6 text-lg`},oe={primary:`aria-selected:text-m3-primary`,secondary:`aria-selected:text-m3-secondary`,tertiary:`aria-selected:text-m3-tertiary`,error:`aria-selected:text-m3-error`,plain:`aria-selected:text-m3-on-surface`,inherit:`text-current/70 aria-selected:text-inherit`},B={primary:`bg-m3-primary`,secondary:`bg-m3-secondary`,tertiary:`bg-m3-tertiary`,error:`bg-m3-error`,plain:`bg-m3-on-surface`,inherit:`bg-current`},g=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`children`,`el`,`class`]),H=n(`<span></span>`),U=n(`<button><span><!> <!></span></button>`);function W(e,t){k(t,!0);let n=f(t,`el`,15),r=y(t,g),i=z(),a=p(()=>i.value===t.value),P=p(()=>i.level===`primary`),{leave:R,arrive:V}=i.indicator;var v=U();d(v,(e,t,n,r)=>({type:`button`,role:`tab`,id:e,"aria-selected":S(a),"aria-controls":t,tabindex:S(a)?0:-1,class:n,...r}),[()=>i.tabId(t.value),()=>i.panelId(t.value),()=>C(`relative flex flex-1 shrink-0 cursor-pointer justify-center font-medium whitespace-nowrap text-m3-on-surface-variant select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current enabled:hover:bg-current/8 disabled:cursor-not-allowed disabled:opacity-38`,ae[i.size],S(P)||i.color===`inherit`?oe[i.color]:`aria-selected:text-m3-on-surface`,t.class),()=>N(r,{onclick:()=>i.select(t.value)})]);var b=Q(v),s=Q(b);j(s,()=>t.children);var $=D(s,2),w=e=>{var t=H();T(e=>_(t,1,e),[()=>E(C(`indicator absolute inset-x-0 bottom-0`,S(P)?`h-[3px] rounded-t-full`:`h-0.5`,B[i.color]))]),x(1,t,()=>V),x(2,t,()=>R),L(e,t)};O($,e=>{S(a)&&e(w)}),A(b),A(v),m(v,e=>n(e),()=>n()),T(e=>_(b,1,e),[()=>E(C(`flex items-center gap-2`,S(P)&&`relative`))]),L(e,v),h()}function G(e){let t=[...e.currentTarget.querySelectorAll(`[role="tab"]:not(:disabled)`)],n=t.indexOf(e.target);if(n<0)return;let r=M.ARROW_RIGHT.matches(e)?t[(n+1)%t.length]:M.ARROW_LEFT.matches(e)?t.at(n-1):M.HOME.matches(e)?t[0]:M.END.matches(e)?t.at(-1):void 0;r&&(e.preventDefault(),r.focus(),r.click())}var K=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`el`,`class`]),se=n(`<div><!></div>`);function q(e,t){k(t,!0);let n=f(t,`el`,15),r=y(t,K);var i=se();d(i,(e,t)=>({role:`tablist`,class:e,...t}),[()=>C(`flex overflow-x-auto shadow-[inset_0_-1px_0_var(--color-m3-outline-variant)]`,t.class),()=>N(r,{onkeydown:G})]);var a=Q(i);j(a,()=>t.children),A(i),m(i,e=>n(e),()=>n()),L(e,i),h()}var ce=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`children`,`el`]),le=n(`<div><!></div>`);function J(e,t){k(t,!0);let n=f(t,`el`,15),r=y(t,ce),i=z();var a=le();d(a,(e,n)=>({role:`tabpanel`,id:e,"aria-labelledby":n,tabindex:`0`,hidden:i.value!==t.value,...r}),[()=>i.panelId(t.value),()=>i.tabId(t.value)]);var O=Q(a);j(O,()=>t.children),A(a),m(a,e=>n(e),()=>n()),L(e,a),h()}var ue=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`onChange`,`level`,`children`,`el`,`color`,`size`]),de=n(`<div><!></div>`);function Y(e,t){let n=V();k(t,!0);let r=f(t,`value`,15),i=f(t,`level`,3,`primary`),a=f(t,`el`,15),O=f(t,`color`,3,`primary`),P=f(t,`size`,3,`md`),R=y(t,ue),_=e=>encodeURIComponent(String(e));ie({get value(){return r()},get color(){return O()},get size(){return P()},get level(){return i()},indicator:function(){let e;return{leave(t){return e=t.getBoundingClientRect(),{duration:0}},arrive(t){return()=>{let n=e;if(e=void 0,!n||ee.current)return{};let r=t.getBoundingClientRect(),i=n.left-r.left,a=n.width/r.width;return{duration:250,easing:F,css:(e,t)=>`transform-origin: left; translate: ${t*i}px; scale: ${e+t*a} 1;`}}}}}(),select(e){e!==r()&&(r(e),t.onChange?.(e))},tabId:e=>`${n}-tab-${_(e)}`,panelId:e=>`${n}-panel-${_(e)}`});var p=de();d(p,()=>({...R}));var v=Q(p);j(v,()=>t.children),A(p),m(p,e=>a(e),()=>a()),L(e,p),h()}var et=n(`<!>Photos`,1),tt=n(`<!>Videos`,1),nt=n(`<!>Music`,1),rt=n(`<!> <!> <!>`,1),it=n(`<!> <!> <!> <!>`,1),X=n(`<!> <!>`,1),Z=n(`<!> <!> <!>`,1),at=n(`<!> <!> <!> <!>`,1),ot=n(`<!> <!>`,1),r=e({docs:()=>l}),l={intro:`Tabs switch between sections of related content on the same page, showing one at a time. To change how the same content is shown, like a calendar's day or week view, use a [Button Group](/button-group); to go to another page, use links.`,examples:[{title:`With icons`,description:`Put an icon before a tab's label. Tabs share the list's width equally.`,source:`<script lang="ts">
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
`,component:function(e){let t=v(`photos`);Y(e,{class:`w-full max-w-md`,get value(){return S(t)},set value(e){b(t,e,!0)},children:(e,t)=>{var n=it(),r=$(n);q(r,{"aria-label":`Media`,children:(e,t)=>{var n=rt(),r=$(n);W(r,{value:`photos`,children:(e,t)=>{var n=et();(function(e,t){let n=y(t,ne);c(e,s(()=>n,{get icon(){return o}}))})($(n),{size:18}),i(),L(e,n)},$$slots:{default:!0}});var a=D(r,2);W(a,{value:`videos`,children:(e,t)=>{var n=tt();(function(e,t){let n=y(t,re);c(e,s(()=>n,{get icon(){return u}}))})($(n),{size:18}),i(),L(e,n)},$$slots:{default:!0}}),W(D(a,2),{value:`music`,children:(e,t)=>{var n=nt();(function(e,t){let n=y(t,te);c(e,s(()=>n,{get icon(){return I}}))})($(n),{size:18}),i(),L(e,n)},$$slots:{default:!0}}),L(e,n)},$$slots:{default:!0}});var O=D(r,2);J(O,{value:`photos`,class:`py-4 text-sm`,children:(e,t)=>{i();var n=a(`128 photos`);L(e,n)},$$slots:{default:!0}});var P=D(O,2);J(P,{value:`videos`,class:`py-4 text-sm`,children:(e,t)=>{i();var n=a(`12 videos`);L(e,n)},$$slots:{default:!0}}),J(D(P,2),{value:`music`,class:`py-4 text-sm`,children:(e,t)=>{i();var n=a(`40 songs`);L(e,n)},$$slots:{default:!0}}),L(e,n)},$$slots:{default:!0}})}},{title:`Secondary tabs`,description:'Primary tabs sit at the top of a page and split it into its main sections. Use `level="secondary"` for tabs within one of those sections.',source:`<script lang="ts">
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
`,component:function(e){let t=v(`movies`),n=v(`popular`);Y(e,{class:`w-full max-w-md`,get value(){return S(t)},set value(e){b(t,e,!0)},children:(e,t)=>{var r=Z(),O=$(r);q(O,{"aria-label":`Library`,children:(e,t)=>{var n=X(),r=$(n);W(r,{value:`movies`,children:(e,t)=>{i();var n=a(`Movies`);L(e,n)},$$slots:{default:!0}}),W(D(r,2),{value:`shows`,children:(e,t)=>{i();var n=a(`Shows`);L(e,n)},$$slots:{default:!0}}),L(e,n)},$$slots:{default:!0}});var P=D(O,2);J(P,{value:`movies`,children:(e,t)=>{Y(e,{level:`secondary`,get value(){return S(n)},set value(e){b(n,e,!0)},children:(e,t)=>{var n=at(),r=$(n);q(r,{"aria-label":`Movies`,children:(e,t)=>{var n=Z(),r=$(n);W(r,{value:`popular`,children:(e,t)=>{i();var n=a(`Popular`);L(e,n)},$$slots:{default:!0}});var O=D(r,2);W(O,{value:`new`,children:(e,t)=>{i();var n=a(`New`);L(e,n)},$$slots:{default:!0}}),W(D(O,2),{value:`watchlist`,children:(e,t)=>{i();var n=a(`Watchlist`);L(e,n)},$$slots:{default:!0}}),L(e,n)},$$slots:{default:!0}});var O=D(r,2);J(O,{value:`popular`,class:`py-4 text-sm`,children:(e,t)=>{i();var n=a(`The most watched movies this month.`);L(e,n)},$$slots:{default:!0}});var P=D(O,2);J(P,{value:`new`,class:`py-4 text-sm`,children:(e,t)=>{i();var n=a(`Movies added this week.`);L(e,n)},$$slots:{default:!0}}),J(D(P,2),{value:`watchlist`,class:`py-4 text-sm`,children:(e,t)=>{i();var n=a(`Movies you saved for later.`);L(e,n)},$$slots:{default:!0}}),L(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}}),J(D(P,2),{value:`shows`,class:`py-4 text-sm`,children:(e,t)=>{i();var n=a(`Shows you're watching.`);L(e,n)},$$slots:{default:!0}}),L(e,r)},$$slots:{default:!0}})}},{title:`Many tabs`,description:`When the tabs don't fit, the list scrolls sideways, and choosing a tab with the keyboard scrolls it into view.`,source:`<script lang="ts">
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
`,component:function(e){let t=[`Top stories`,`World`,`Business`,`Technology`,`Science`,`Health`,`Sports`,`Entertainment`],n=v(`Top stories`);Y(e,{class:`w-full max-w-sm`,get value(){return S(n)},set value(e){b(n,e,!0)},children:(e,n)=>{var r=ot(),O=$(r);q(O,{"aria-label":`Topics`,children:(e,n)=>{var r=R(),O=$(r);w(O,16,()=>t,e=>e,(e,t)=>{W(e,{get value(){return t},children:(e,n)=>{i();var r=a();T(()=>P(r,t)),L(e,r)},$$slots:{default:!0}})}),L(e,r)},$$slots:{default:!0}});var Q=D(O,2);w(Q,16,()=>t,e=>e,(e,t)=>{J(e,{get value(){return t},class:`py-4 text-sm`,children:(e,n)=>{i();var r=a();T(()=>P(r,`Stories about ${t??``}.`)),L(e,r)},$$slots:{default:!0}})}),L(e,r)},$$slots:{default:!0}})}}],accessibility:["Tabs follow the ARIA tabs pattern: a `tablist` of `tab` buttons, each controlling the `tabpanel` it shows, and each panel named by its tab.",`Tab moves into the list once, onto the chosen tab, and then into its panel. The left and right arrow keys move between tabs and choose them, and Home and End jump to the first and last.`,"Name the list with `aria-label`, unless a heading right above it already says what the tabs are for.",`The chosen tab has an indicator under it as well as a different label color, so it doesn't rely on color alone.`,`The arrow keys skip a disabled tab. Panels that aren't chosen are hidden, not removed, so what's in them keeps its state.`],api:[{name:`Tabs`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen tab's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a different tab.`},{name:`level`,type:`"primary" | "secondary"`,default:`"primary"`,description:`Primary tabs split a page into its main sections, with a short, thick indicator under the label. Secondary tabs work within a section, with a thin indicator across the whole tab.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the indicator, and of the chosen label for primary tabs. Plain uses your theme's neutral text color, and inherit the surrounding text color.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:`Each tab fills the shared row of this size.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The `<div>` around the list and its panels."}],note:"Every other attribute, event handler and attachment passes through to the `<div>`."},{name:`TabList`,rows:[{name:`el`,type:`HTMLDivElement`,description:"Bindable. The `tablist`."},{name:`class`,type:`ClassValue`,description:`Classes for the list, a row by default.`}],note:"Every other attribute, event handler and attachment passes through to the `<div>`, including `aria-label`."},{name:`Tab`,rows:[{name:`value`,type:`T`,description:`The value the tabs take when this tab is chosen.`},{name:`el`,type:`HTMLButtonElement`,description:"Bindable. The tab's `<button>`."},{name:`class`,type:`ClassValue`,description:`Classes for the tab. Your classes override the tab's.`}],note:"Every other attribute, event handler and attachment passes through to the `<button>`, including `disabled`."},{name:`TabPanel`,rows:[{name:`value`,type:`T`,description:`The value of the tab that shows this panel.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The `tabpanel`."}],note:"Every other attribute, event handler and attachment passes through to the `<div>`, including `class`."}]};export{q as a,J as i,r as n,W as o,Y as r,l as t};