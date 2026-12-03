import{n as e}from"./XKyaHtl9.js";import{D as t,E as n,F as r,H as i,K as a,M as o,Q as s,St as c,U as l,V as u,a as d,bt as f,d as p,k as m,lt as h,mt as g,n as _,ot as v,r as y,rt as b,st as x,t as S,xt as C,yt as w}from"./DE1w6tlj.js";import{n as T,r as E}from"./D9TZYLZ9.js";var D=new Set([`$$slots`,`$$events`,`$$legacy`,`path`,`separator`,`color`,`el`,`aria-label`]),O=l(`<span aria-hidden="true"><!></span>`),k=l(`<li class="flex items-center gap-2"><!> <!></li>`),A=l(`<nav><ol class="flex flex-wrap items-center gap-x-2 gap-y-1"></ol></nav>`);function j(e,l){f(l,!0);let y=S(l,`separator`,3,`›`),T=S(l,`color`,3,`primary`),j=S(l,`el`,15),M=S(l,`aria-label`,3,`Breadcrumb`),N=_(l,D);var P=A();p(P,()=>({"aria-label":M(),...N}));var F=v(P);n(F,21,()=>l.path,t,(e,t,n)=>{let d=()=>s(t).title,f=()=>s(t).href,p=g(()=>n===l.path.length-1);var _=k(),S=v(_),w=e=>{var t=O(),n=v(t),s=e=>{var t=i(),n=x(t);o(n,y),u(e,t)},l=e=>{var t=a();b(()=>r(t,y())),u(e,t)};m(n,e=>{typeof y()==`function`?e(s):e(l,-1)}),c(t),u(e,t)};m(S,e=>{n!==0&&e(w)});var D=h(S,2);{let e=g(()=>s(p)?`inherit`:T()),t=g(()=>s(p)?`page`:void 0);E(D,{get href(){return f()},underline:`hover`,get color(){return s(e)},get"aria-current"(){return s(t)},children:(e,t)=>{C();var n=a();b(()=>r(n,d())),u(e,n)},$$slots:{default:!0}})}c(_),u(e,_)}),c(F),c(P),d(P,e=>j(e),()=>j()),u(e,P),w()}var M={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`}]]};M.node;var N=new Set([`$$slots`,`$$events`,`$$legacy`]);function P(e,t){let n=_(t,N);T(e,y(()=>n,{get icon(){return M}}))}var F=l(`<div class="w-64 rounded-md border p-3"><!></div>`);function I(e){var t=F();j(v(t),{path:[{title:`My Drive`,href:`#drive`},{title:`Archive`,href:`#archive`},{title:`2025`,href:`#archive-2025`},{title:`Archive`,href:`#archive-2025-archive`}],separator:e=>{P(e,{size:14})},$$slots:{separator:!0}}),c(t),u(e,t)}var L=`<script lang="ts">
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
`,R=e({docs:()=>z}),z={intro:`Breadcrumbs show where a page sits in a hierarchy, with a link to each level above it.`,examples:[{title:`Folders`,description:"A `separator` snippet can hold an icon. Long trails wrap between levels, and levels can share a name.",source:L,component:I}],accessibility:['Breadcrumbs are a navigation landmark named "Breadcrumb", so screen reader users can jump to them. Pass `aria-label` to rename it.',`Levels are an ordered list, so screen readers announce how many there are. Separators are hidden from them.`,'The last crumb is the current page: it\'s marked `aria-current="page"` and shown in the surrounding text color.'],api:[{rows:[{name:`path`,type:`{ title: string; href: string }[]`,description:`The levels, from the top of the hierarchy to the current page.`},{name:`separator`,type:`string | Snippet`,default:`"›"`,description:`Shown between levels, and hidden from screen readers.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The links' theme color. The current page uses the surrounding text color.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The breadcrumbs' `<nav>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<nav>`."}],note:"Every other attribute, event handler and attachment passes through to the `<nav>`."}]};export{j as i,R as n,P as r,z as t};