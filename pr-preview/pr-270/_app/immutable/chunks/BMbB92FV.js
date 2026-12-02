import{n as e}from"./XKyaHtl9.js";import{B as t,E as n,G as r,H as i,O as a,P as o,St as s,T as c,V as l,Z as u,a as d,bt as f,d as p,j as m,lt as h,mt as g,n as _,nt as v,ot as y,r as b,st as x,t as S,xt as C,yt as w}from"./D64341MQ.js";import{n as T,r as E}from"./CZBaCoS3.js";var D=new Set([`$$slots`,`$$events`,`$$legacy`,`path`,`separator`,`color`,`el`,`aria-label`]),O=i(`<span aria-hidden="true"><!></span>`),k=i(`<li class="flex items-center gap-2"><!> <!></li>`),A=i(`<nav><ol class="flex flex-wrap items-center gap-x-2 gap-y-1"></ol></nav>`);function j(e,i){f(i,!0);let b=S(i,`separator`,3,`›`),T=S(i,`color`,3,`primary`),j=S(i,`el`,15),M=S(i,`aria-label`,3,`Breadcrumb`),N=_(i,D);var P=A();p(P,()=>({"aria-label":M(),...N}));var F=y(P);c(F,21,()=>i.path,n,(e,n,c)=>{let d=()=>u(n).title,f=()=>u(n).href,p=g(()=>c===i.path.length-1);var _=k(),S=y(_),w=e=>{var n=O(),i=y(n),c=e=>{var n=l(),r=x(n);m(r,b),t(e,n)},u=e=>{var n=r();v(()=>o(n,b())),t(e,n)};a(i,e=>{typeof b()==`function`?e(c):e(u,-1)}),s(n),t(e,n)};a(S,e=>{c!==0&&e(w)});var D=h(S,2);{let e=g(()=>u(p)?`inherit`:T()),n=g(()=>u(p)?`page`:void 0);E(D,{get href(){return f()},underline:`hover`,get color(){return u(e)},get"aria-current"(){return u(n)},children:(e,n)=>{C();var i=r();v(()=>o(i,d())),t(e,i)},$$slots:{default:!0}})}s(_),t(e,_)}),s(F),s(P),d(P,e=>j(e),()=>j()),t(e,P),w()}var M={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`}]]};M.node;var N=new Set([`$$slots`,`$$events`,`$$legacy`]);function P(e,t){let n=_(t,N);T(e,b(()=>n,{get icon(){return M}}))}var F=i(`<div class="w-64 rounded-md border p-3"><!></div>`);function I(e){var n=F();j(y(n),{path:[{title:`My Drive`,href:`#drive`},{title:`Archive`,href:`#archive`},{title:`2025`,href:`#archive-2025`},{title:`Archive`,href:`#archive-2025-archive`}],separator:e=>{P(e,{size:14})},$$slots:{separator:!0}}),s(n),t(e,n)}var L=`<script lang="ts">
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