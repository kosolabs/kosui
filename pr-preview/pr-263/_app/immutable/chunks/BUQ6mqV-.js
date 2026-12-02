import{n as e}from"./XKyaHtl9.js";import{B as t,E as n,G as r,H as i,O as a,P as o,T as s,V as c,Z as l,a as u,at as d,bt as f,ct as p,d as m,j as h,n as g,nt as _,ot as v,pt as y,r as b,t as x,vt as S,xt as C,yt as w}from"./CLlS_O9K.js";import{n as T,r as E}from"./D8OTIuCN.js";var D=new Set([`$$slots`,`$$events`,`$$legacy`,`path`,`separator`,`color`,`el`,`aria-label`]),O=i(`<span aria-hidden="true"><!></span>`),k=i(`<li class="flex items-center gap-2"><!> <!></li>`),A=i(`<nav><ol class="flex flex-wrap items-center gap-x-2 gap-y-1"></ol></nav>`);function j(e,i){w(i,!0);let b=x(i,`separator`,3,`›`),T=x(i,`color`,3,`primary`),j=x(i,`el`,15),M=x(i,`aria-label`,3,`Breadcrumb`),N=g(i,D);var P=A();m(P,()=>({"aria-label":M(),...N}));var F=d(P);s(F,21,()=>i.path,n,(e,n,s)=>{let u=()=>l(n).title,m=()=>l(n).href,g=y(()=>s===i.path.length-1);var x=k(),S=d(x),w=e=>{var n=O(),i=d(n),s=e=>{var n=c(),r=v(n);h(r,b),t(e,n)},l=e=>{var n=r();_(()=>o(n,b())),t(e,n)};a(i,e=>{typeof b()==`function`?e(s):e(l,-1)}),C(n),t(e,n)};a(S,e=>{s!==0&&e(w)});var D=p(S,2);{let e=y(()=>l(g)?`inherit`:T()),n=y(()=>l(g)?`page`:void 0);E(D,{get href(){return m()},underline:`hover`,get color(){return l(e)},get"aria-current"(){return l(n)},children:(e,n)=>{f();var i=r();_(()=>o(i,u())),t(e,i)},$$slots:{default:!0}})}C(x),t(e,x)}),C(F),C(P),u(P,e=>j(e),()=>j()),t(e,P),S()}var M={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`}]]};M.node;var N=new Set([`$$slots`,`$$events`,`$$legacy`]);function P(e,t){let n=g(t,N);T(e,b(()=>n,{get icon(){return M}}))}var F=i(`<div class="w-64 rounded-md border p-3"><!></div>`);function I(e){var n=F();j(d(n),{path:[{title:`My Drive`,href:`#drive`},{title:`Archive`,href:`#archive`},{title:`2025`,href:`#archive-2025`},{title:`Archive`,href:`#archive-2025-archive`}],separator:e=>{P(e,{size:14})},$$slots:{separator:!0}}),C(n),t(e,n)}var L=`<script lang="ts">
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