import{n as e}from"./BLXQ4ufn.js";import{$ as t,C as n,Et as r,H as i,L as a,O as o,P as s,Q as c,R as l,Tt as u,a as d,bt as f,gt as p,j as m,n as h,rt as g,t as _,tt as v,u as y,ut as b,w as x,yt as S,z as C}from"./ItJrAwJh.js";import{n as w}from"./lmapcXTW.js";import{t as T}from"./CgBJC3EK.js";var E=new Set([`$$slots`,`$$events`,`$$legacy`,`path`,`separator`,`color`,`el`,`aria-label`]),D=C(`<span aria-hidden="true"><!></span>`),O=C(`<li class="flex items-center gap-2"><!> <!></li>`),k=C(`<nav><ol class="flex flex-wrap items-center gap-x-2 gap-y-1"></ol></nav>`);function A(e,C){f(C,!0);let T=_(C,`separator`,3,`›`),A=_(C,`color`,3,`primary`),j=_(C,`el`,15),M=_(C,`aria-label`,3,`Breadcrumb`),N=h(C,E);var P=k();y(P,()=>({"aria-label":M(),...N}));var F=c(P);n(F,21,()=>C.path,x,(e,n,d)=>{let f=()=>g(n).title,h=()=>g(n).href,_=p(()=>d===C.path.length-1);var y=O(),x=c(y),S=e=>{var n=D(),u=c(n),d=e=>{var n=l(),r=t(n);m(r,T),a(e,n)},f=e=>{var t=i();b(()=>s(t,T())),a(e,t)};o(u,e=>{typeof T()==`function`?e(d):e(f,-1)}),r(n),a(e,n)};o(x,e=>{d!==0&&e(S)});var E=v(x,2);{let e=p(()=>g(_)?`inherit`:A()),t=p(()=>g(_)?`page`:void 0);w(E,{get href(){return h()},underline:`hover`,get color(){return g(e)},get"aria-current"(){return g(t)},children:(e,t)=>{u();var n=i();b(()=>s(n,f())),a(e,n)},$$slots:{default:!0}})}r(y),a(e,y)}),r(F),r(P),d(P,e=>j(e),()=>j()),a(e,P),S()}var j=C(`<div class="w-64 rounded-md border p-3"><!></div>`),M=e({docs:()=>N}),N={intro:`Breadcrumbs show where a page sits in a hierarchy, with a link to each level above it.`,examples:[{title:`Folders`,description:"A `separator` snippet can hold an icon. Long trails wrap between levels, and levels can share a name.",source:`<script lang="ts">
  import { Breadcrumbs } from "#lib/index.js";
  import { ChevronRight } from "@lucide/svelte";
<\/script>

<div class="w-64 rounded-md border p-3">
  <Breadcrumbs
    path={[
      { title: "My Drive", href: "#drive" },
      { title: "Archive", href: "#archive" },
      { title: "2025", href: "#archive-2025" },
      { title: "Archive", href: "#archive-2025-archive" },
    ]}
  >
    {#snippet separator()}
      <ChevronRight size={14} />
    {/snippet}
  </Breadcrumbs>
</div>
`,component:function(e){var t=j();A(c(t),{path:[{title:`My Drive`,href:`#drive`},{title:`Archive`,href:`#archive`},{title:`2025`,href:`#archive-2025`},{title:`Archive`,href:`#archive-2025-archive`}],separator:e=>{T(e,{size:14})},$$slots:{separator:!0}}),r(t),a(e,t)}}],accessibility:['Breadcrumbs are a navigation landmark named "Breadcrumb", so screen reader users can jump to them. Pass `aria-label` to rename it.',`Levels are an ordered list, so screen readers announce how many there are. Separators are hidden from them.`,'The last crumb is the current page: it\'s marked `aria-current="page"` and shown in the surrounding text color.'],api:[{rows:[{name:`path`,type:`{ title: string; href: string }[]`,description:`The levels, from the top of the hierarchy to the current page.`},{name:`separator`,type:`string | Snippet`,default:`"›"`,description:`Shown between levels, and hidden from screen readers.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The links' theme color. The current page uses the surrounding text color.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The breadcrumbs' `<nav>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<nav>`."}],note:"Every other attribute, event handler and attachment passes through to the `<nav>`."}]};export{M as n,A as r,N as t};