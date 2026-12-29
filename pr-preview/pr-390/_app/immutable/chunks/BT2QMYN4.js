import{n as e}from"./BLXQ4ufn.js";import{$ as v,Dt as g,Et as r,H as i,L as f,O,P,Q as c,R as l,T,_t as m,a,bt as p,d,j,n,rt as _,t,tt as y,ut as b,w,xt as S,z as C}from"./Cbzvd-rd.js";import{n as x}from"./mGWRA3m2.js";import{t as u}from"./_P3oiqXo.js";var E=new Set([`$$slots`,`$$events`,`$$legacy`,`path`,`separator`,`color`,`el`,`aria-label`]),D=C(`<span aria-hidden="true"><!></span>`),o=C(`<li class="flex items-center gap-2"><!> <!></li>`),k=C(`<nav><ol class="flex flex-wrap items-center gap-x-2 gap-y-1"></ol></nav>`);function A(e,C){S(C,!0);let u=t(C,`separator`,3,`›`),A=t(C,`color`,3,`primary`),h=t(C,`el`,15),M=t(C,`aria-label`,3,`Breadcrumb`),N=n(C,E);var s=k();d(s,()=>({"aria-label":M(),...N}));var F=c(s);w(F,21,()=>C.path,T,(e,T,a)=>{let p=m(()=>a===C.path.length-1);var d=o(),n=c(d),t=e=>{var r=D(),T=c(r),m=e=>{var g=l(),r=v(g);j(r,u),f(e,g)},a=e=>{var v=i();b(()=>P(v,u())),f(e,v)};O(T,e=>{typeof u()==`function`?e(m):e(a,-1)}),g(r),f(e,r)};O(n,e=>{a!==0&&e(t)});var w=y(n,2);{let e=m(()=>_(p)?`inherit`:A()),v=m(()=>_(p)?`page`:void 0);x(w,{get href(){return _(T).href},underline:`hover`,get color(){return _(e)},get"aria-current"(){return _(v)},children:(e,v)=>{r();var g=i();b(()=>P(g,_(T).title)),f(e,g)},$$slots:{default:!0}})}g(d),f(e,d)}),g(F),g(s),a(s,e=>h(e),()=>h()),f(e,s),p()}var h=C(`<div class="w-64 rounded-md border p-3"><!></div>`),M=e({docs:()=>N}),N={intro:`Breadcrumbs show where a page sits in a hierarchy, with a link to each level above it.`,examples:[{title:`Folders`,description:"A `separator` snippet can hold an icon. Long trails wrap between levels, and levels can share a name.",source:`<script lang="ts">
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
`,component:function(e){var v=h();A(c(v),{path:[{title:`My Drive`,href:`#drive`},{title:`Archive`,href:`#archive`},{title:`2025`,href:`#archive-2025`},{title:`Archive`,href:`#archive-2025-archive`}],separator:e=>{u(e,{size:14})},$$slots:{separator:!0}}),g(v),f(e,v)}}],accessibility:['Breadcrumbs are a navigation landmark named "Breadcrumb", so screen reader users can jump to them. Pass `aria-label` to rename it.',`Levels are an ordered list, so screen readers announce how many there are. Separators are hidden from them.`,'The last crumb is the current page: it\'s marked `aria-current="page"` and shown in the surrounding text color.'],api:[{rows:[{name:`path`,type:`{ title: string; href: string }[]`,description:`The levels, from the top of the hierarchy to the current page.`},{name:`separator`,type:`string | Snippet`,default:`"›"`,description:`Shown between levels, and hidden from screen readers.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The links' theme color. The current page uses the surrounding text color.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The breadcrumbs' `<nav>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<nav>`."}],note:"Every other attribute, event handler and attachment passes through to the `<nav>`."}]};export{M as n,A as r,N as t};