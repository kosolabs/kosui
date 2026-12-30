import{n as e}from"./BLXQ4ufn.js";import{A,C,D,Et as i,I as p,L as o,N,Q as c,R as l,Tt as x,V as d,Z as f,a,bt as m,et as h,gt as g,lt as _,n,nt as y,t,u,w,yt as v}from"./5qOUCoW0.js";import{n as S}from"./ZJUhpwdn.js";import{t as T}from"./D7YBdAJf.js";var E=new Set([`$$slots`,`$$events`,`$$legacy`,`path`,`separator`,`color`,`el`,`aria-label`]),r=l(`<span aria-hidden="true"><!></span>`),O=l(`<li class="flex items-center gap-2"><!> <!></li>`),k=l(`<nav><ol class="flex flex-wrap items-center gap-x-2 gap-y-1"></ol></nav>`);function b(e,l){m(l,!0);let T=t(l,`separator`,3,`›`),b=t(l,`color`,3,`primary`),j=t(l,`el`,15),M=t(l,`aria-label`,3,`Breadcrumb`),s=n(l,E);var P=k();u(P,()=>({"aria-label":M(),...s}));var F=f(P);C(F,21,()=>l.path,w,(e,C,a)=>{let m=g(()=>a===l.path.length-1);var n=O(),t=f(n),u=e=>{var C=r(),l=f(C),x=e=>{var C=o(),D=c(C);A(D,T),p(e,C)},a=e=>{var A=d();_(()=>N(A,T())),p(e,A)};D(l,e=>{typeof T()==`function`?e(x):e(a,-1)}),i(C),p(e,C)};D(t,e=>{a!==0&&e(u)});var w=h(t,2);{let e=g(()=>y(m)?`inherit`:b()),A=g(()=>y(m)?`page`:void 0);S(w,{get href(){return y(C).href},underline:`hover`,get color(){return y(e)},get"aria-current"(){return y(A)},children:(e,A)=>{x();var D=d();_(()=>N(D,y(C).title)),p(e,D)},$$slots:{default:!0}})}i(n),p(e,n)}),i(F),i(P),a(P,e=>j(e),()=>j()),p(e,P),v()}var j=l(`<div class="w-64 rounded-md border p-3"><!></div>`),M=e({docs:()=>s}),s={intro:`Breadcrumbs show where a page sits in a hierarchy, with a link to each level above it.`,examples:[{title:`Folders`,description:"A `separator` snippet can hold an icon. Long trails wrap between levels, and levels can share a name.",source:`<script lang="ts">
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
`,component:function(e){var A=j();b(f(A),{path:[{title:`My Drive`,href:`#drive`},{title:`Archive`,href:`#archive`},{title:`2025`,href:`#archive-2025`},{title:`Archive`,href:`#archive-2025-archive`}],separator:e=>{T(e,{size:14})},$$slots:{separator:!0}}),i(A),p(e,A)}}],accessibility:['Breadcrumbs are a navigation landmark named "Breadcrumb", so screen reader users can jump to them. Pass `aria-label` to rename it.',`Levels are an ordered list, so screen readers announce how many there are. Separators are hidden from them.`,'The last crumb is the current page: it\'s marked `aria-current="page"` and shown in the surrounding text color.'],api:[{rows:[{name:`path`,type:`{ title: string; href: string }[]`,description:`The levels, from the top of the hierarchy to the current page.`},{name:`separator`,type:`string | Snippet`,default:`"›"`,description:`Shown between levels, and hidden from screen readers.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The links' theme color. The current page uses the surrounding text color.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The breadcrumbs' `<nav>`."},{name:`class`,type:`ClassValue`,description:"Classes for the `<nav>`."}],note:"Every other attribute, event handler and attachment passes through to the `<nav>`."}]};export{M as n,b as r,s as t};