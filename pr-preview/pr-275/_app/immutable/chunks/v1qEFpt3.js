import{n as e}from"./XKyaHtl9.js";import{D as t,E as n,F as r,H as i,K as a,M as o,Q as s,St as c,U as l,V as u,a as d,bt as f,d as p,k as m,lt as h,mt as g,n as _,ot as v,rt as y,st as b,t as x,xt as S,yt as C}from"./DE1w6tlj.js";import{r as w}from"./D9TZYLZ9.js";import{t as T}from"./CqHD--t9.js";var E=new Set([`$$slots`,`$$events`,`$$legacy`,`path`,`separator`,`color`,`el`,`aria-label`]),D=l(`<span aria-hidden="true"><!></span>`),O=l(`<li class="flex items-center gap-2"><!> <!></li>`),k=l(`<nav><ol class="flex flex-wrap items-center gap-x-2 gap-y-1"></ol></nav>`);function A(e,l){f(l,!0);let T=x(l,`separator`,3,`›`),A=x(l,`color`,3,`primary`),j=x(l,`el`,15),M=x(l,`aria-label`,3,`Breadcrumb`),N=_(l,E);var P=k();p(P,()=>({"aria-label":M(),...N}));var F=v(P);n(F,21,()=>l.path,t,(e,t,n)=>{let d=()=>s(t).title,f=()=>s(t).href,p=g(()=>n===l.path.length-1);var _=O(),x=v(_),C=e=>{var t=D(),n=v(t),s=e=>{var t=i(),n=b(t);o(n,T),u(e,t)},l=e=>{var t=a();y(()=>r(t,T())),u(e,t)};m(n,e=>{typeof T()==`function`?e(s):e(l,-1)}),c(t),u(e,t)};m(x,e=>{n!==0&&e(C)});var E=h(x,2);{let e=g(()=>s(p)?`inherit`:A()),t=g(()=>s(p)?`page`:void 0);w(E,{get href(){return f()},underline:`hover`,get color(){return s(e)},get"aria-current"(){return s(t)},children:(e,t)=>{S();var n=a();y(()=>r(n,d())),u(e,n)},$$slots:{default:!0}})}c(_),u(e,_)}),c(F),c(P),d(P,e=>j(e),()=>j()),u(e,P),C()}var j=l(`<div class="w-64 rounded-md border p-3"><!></div>`);function M(e){var t=j();A(v(t),{path:[{title:`My Drive`,href:`#drive`},{title:`Archive`,href:`#archive`},{title:`2025`,href:`#archive-2025`},{title:`Archive`,href:`#archive-2025-archive`}],separator:e=>{T(e,{size:14})},$$slots:{separator:!0}}),c(t),u(e,t)}var N=`<script lang="ts">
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