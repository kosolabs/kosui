import{n as e}from"./BLXQ4ufn.js";import{$ as _,C,D,Dt as i,Et as f,H as o,L as s,P,Q as l,R as y,_t as d,a,bt as p,j,n,rt as g,t,tt as v,u,ut as b,w,xt as S,z as h}from"./BfAz6tnD.js";import{n as x}from"./BE41KDeC.js";import{t as T}from"./DEBUheIO.js";var E=new Set([`$$slots`,`$$events`,`$$legacy`,`path`,`separator`,`color`,`el`,`aria-label`]),r=h(`<span aria-hidden="true"><!></span>`),O=h(`<li class="flex items-center gap-2"><!> <!></li>`),k=h(`<nav><ol class="flex flex-wrap items-center gap-x-2 gap-y-1"></ol></nav>`);function A(e,h){S(h,!0);let T=t(h,`separator`,3,`›`),A=t(h,`color`,3,`primary`),m=t(h,`el`,15),M=t(h,`aria-label`,3,`Breadcrumb`),N=n(h,E);var c=k();u(c,()=>({"aria-label":M(),...N}));var F=l(c);C(F,21,()=>h.path,w,(e,C,a)=>{let p=d(()=>a===h.path.length-1);var n=O(),t=l(n),u=e=>{var C=r(),f=l(C),d=e=>{var C=y(),D=_(C);j(D,T),s(e,C)},a=e=>{var _=o();b(()=>P(_,T())),s(e,_)};D(f,e=>{typeof T()==`function`?e(d):e(a,-1)}),i(C),s(e,C)};D(t,e=>{a!==0&&e(u)});var w=v(t,2);{let e=d(()=>g(p)?`inherit`:A()),_=d(()=>g(p)?`page`:void 0);x(w,{get href(){return g(C).href},underline:`hover`,get color(){return g(e)},get"aria-current"(){return g(_)},children:(e,_)=>{f();var D=o();b(()=>P(D,g(C).title)),s(e,D)},$$slots:{default:!0}})}i(n),s(e,n)}),i(F),i(c),a(c,e=>m(e),()=>m()),s(e,c),p()}var m=h(`<div class="w-64 rounded-md border p-3"><!></div>`),M=e({docs:()=>N}),N={intro:`Breadcrumbs show where a page sits in a hierarchy, with a link to each level above it.`,examples:[{title:`Folders`,description:"A `separator` snippet can hold an icon. Long trails wrap between levels, and levels can share a name.",source:`<script lang="ts">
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
`,component:function(e){var _=m();A(l(_),{path:[{title:`My Drive`,href:`#drive`},{title:`Archive`,href:`#archive`},{title:`2025`,href:`#archive-2025`},{title:`Archive`,href:`#archive-2025-archive`}],separator:e=>{T(e,{size:14})},$$slots:{separator:!0}}),i(_),s(e,_)}}],accessibility:['Breadcrumbs are a navigation landmark named "Breadcrumb", so screen reader users can jump to them. Pass `aria-label` to rename it.',`Levels are an ordered list, so screen readers announce how many there are. Separators are hidden from them.`,'The last crumb is the current page: it\'s marked `aria-current="page"` and shown in the surrounding text color.'],api:[{rows:[{name:`path`,type:`{ title: string; href: string }[]`,description:`The levels, from the top of the hierarchy to the current page.`},{name:`separator`,type:`string | Snippet`,default:`"›"`,description:`Shown between levels, and hidden from screen readers.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The links' theme color. The current page uses the surrounding text color.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The breadcrumbs' `<nav>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<nav>`."}],note:"Every other attribute, event handler and attachment passes through to the `<nav>`."}]};export{M as n,A as r,N as t};