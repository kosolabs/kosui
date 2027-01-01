import{n as e}from"./BLXQ4ufn.js";import{$ as y,B as n,C,Ct as i,D,Ot as o,P,R as c,St as l,U as b,a,dt as f,et as p,it as m,j,kt as g,n as S,nt as v,t,u,vt as x,w,z as r}from"./DJf6i8BK.js";import{_}from"./RPo_I9yO.js";import{t as T}from"./D34zigc8.js";var E=new Set([`$$slots`,`$$events`,`$$legacy`,`path`,`separator`,`color`,`el`,`aria-label`]),d=n(`<span aria-hidden="true"><!></span>`),O=n(`<li class="flex items-center gap-2"><!> <!></li>`),k=n(`<nav><ol class="flex flex-wrap items-center gap-x-2 gap-y-1"></ol></nav>`);function A(e,n){i(n,!0);let T=t(n,`separator`,3,`›`),A=t(n,`color`,3,`primary`),h=t(n,`el`,15),M=t(n,`aria-label`,3,`Breadcrumb`),N=S(n,E);var s=k();u(s,()=>({"aria-label":M(),...N}));var F=y(s);C(F,21,()=>n.path,w,(e,C,i)=>{let l=x(()=>i===n.path.length-1);var a=O(),S=y(a),t=e=>{var n=d(),C=y(n),i=e=>{var y=r(),n=p(y);j(n,T),c(e,y)},o=e=>{var y=b();f(()=>P(y,T())),c(e,y)};D(C,e=>{typeof T()==`function`?e(i):e(o,-1)}),g(n),c(e,n)};D(S,e=>{i!==0&&e(t)});var u=v(S,2);{let e=x(()=>m(l)?`inherit`:A()),y=x(()=>m(l)?`page`:void 0);_(u,{get href(){return m(C).href},underline:`hover`,get color(){return m(e)},get"aria-current"(){return m(y)},children:(e,y)=>{o();var n=b();f(()=>P(n,m(C).title)),c(e,n)},$$slots:{default:!0}})}g(a),c(e,a)}),g(F),g(s),a(s,e=>h(e),()=>h()),c(e,s),l()}var h=n(`<div class="w-64 rounded-md border p-3"><!></div>`),M=e({docs:()=>N}),N={intro:`Breadcrumbs show where a page sits in a hierarchy, with a link to each level above it.`,examples:[{title:`Folders`,description:"A `separator` snippet can hold an icon. Long trails wrap between levels, and levels can share a name.",source:`<script lang="ts">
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
`,component:function(e){var n=h();A(y(n),{path:[{title:`My Drive`,href:`#drive`},{title:`Archive`,href:`#archive`},{title:`2025`,href:`#archive-2025`},{title:`Archive`,href:`#archive-2025-archive`}],separator:e=>{T(e,{size:14})},$$slots:{separator:!0}}),g(n),c(e,n)}}],accessibility:['Breadcrumbs are a navigation landmark named "Breadcrumb", so screen reader users can jump to them. Pass `aria-label` to rename it.',`Levels are an ordered list, so screen readers announce how many there are. Separators are hidden from them.`,'The last crumb is the current page: it\'s marked `aria-current="page"` and shown in the surrounding text color.'],api:[{rows:[{name:`path`,type:`{ title: string; href: string }[]`,description:`The levels, from the top of the hierarchy to the current page.`},{name:`separator`,type:`string | Snippet`,default:`"›"`,description:`Shown between levels, and hidden from screen readers.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The links' theme color. The current page uses the surrounding text color.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The breadcrumbs' `<nav>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<nav>`."}],note:"Every other attribute, event handler and attachment passes through to the `<nav>`."}]};export{M as n,A as r,N as t};