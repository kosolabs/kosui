import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as r,F as i,M as a,R as o,T as s,Tt as c,U as l,a as u,bt as d,d as f,dt as p,et as m,gt as h,it as g,k as _,n as v,nt as y,t as b,w as x,yt as S,z as C}from"./CC0BzYSy.js";import{n as w}from"./BZv0Pild.js";import{t as T}from"./l46XsZrT.js";var E=new Set([`$$slots`,`$$events`,`$$legacy`,`path`,`separator`,`color`,`el`,`aria-label`]),D=n(`<span aria-hidden="true"><!></span>`),O=n(`<li class="flex items-center gap-2"><!> <!></li>`),k=n(`<nav><ol class="flex flex-wrap items-center gap-x-2 gap-y-1"></ol></nav>`);function A(e,n){d(n,!0);let T=b(n,`separator`,3,`›`),A=b(n,`color`,3,`primary`),j=b(n,`el`,15),M=b(n,`aria-label`,3,`Breadcrumb`),N=v(n,E);var P=k();f(P,()=>({"aria-label":M(),...N}));var F=t(P);x(F,21,()=>n.path,s,(e,s,u)=>{let d=()=>g(s).title,f=()=>g(s).href,v=h(()=>u===n.path.length-1);var b=O(),x=t(b),S=e=>{var n=D(),s=t(n),c=e=>{var t=C(),n=m(t);a(n,T),o(e,t)},u=e=>{var t=l();p(()=>i(t,T())),o(e,t)};_(s,e=>{typeof T()==`function`?e(c):e(u,-1)}),r(n),o(e,n)};_(x,e=>{u!==0&&e(S)});var E=y(x,2);{let e=h(()=>g(v)?`inherit`:A()),t=h(()=>g(v)?`page`:void 0);w(E,{get href(){return f()},underline:`hover`,get color(){return g(e)},get"aria-current"(){return g(t)},children:(e,t)=>{c();var n=l();p(()=>i(n,d())),o(e,n)},$$slots:{default:!0}})}r(b),o(e,b)}),r(F),r(P),u(P,e=>j(e),()=>j()),o(e,P),S()}var j=n(`<div class="w-64 rounded-md border p-3"><!></div>`);function M(e){var n=j();A(t(n),{path:[{title:`My Drive`,href:`#drive`},{title:`Archive`,href:`#archive`},{title:`2025`,href:`#archive-2025`},{title:`Archive`,href:`#archive-2025-archive`}],separator:e=>{T(e,{size:14})},$$slots:{separator:!0}}),r(n),o(e,n)}var N=`<script lang="ts">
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
`,P=e({docs:()=>F}),F={intro:`Breadcrumbs show where a page sits in a hierarchy, with a link to each level above it.`,examples:[{title:`Folders`,description:"A `separator` snippet can hold an icon. Long trails wrap between levels, and levels can share a name.",source:N,component:M}],accessibility:['Breadcrumbs are a navigation landmark named "Breadcrumb", so screen reader users can jump to them. Pass `aria-label` to rename it.',`Levels are an ordered list, so screen readers announce how many there are. Separators are hidden from them.`,'The last crumb is the current page: it\'s marked `aria-current="page"` and shown in the surrounding text color.'],api:[{rows:[{name:`path`,type:`{ title: string; href: string }[]`,description:`The levels, from the top of the hierarchy to the current page.`},{name:`separator`,type:`string | Snippet`,default:`"›"`,description:`Shown between levels, and hidden from screen readers.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The links' theme color. The current page uses the surrounding text color.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The breadcrumbs' `<nav>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<nav>`."}],note:"Every other attribute, event handler and attachment passes through to the `<nav>`."}]};export{P as n,A as r,F as t};