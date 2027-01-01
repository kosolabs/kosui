import{n}from"./BLXQ4ufn.js";import{$ as g,B as e,C,Ct as i,Ot as a,P as o,R as s,St as c,U as l,dt as u,et as d,it as f,kt as p,nt as m,vt as h}from"./DJf6i8BK.js";import{t}from"./BJPPCcca.js";import{n as v}from"./CaM6CRdq.js";import{_}from"./RPo_I9yO.js";import{t as y}from"./BqvJyrpI.js";import"./C_NnSHew.js";import"./C9cIjNBi.js";var b=e(`Svelte <!> <span class="sr-only">(opens in a new tab)</span>`,1),x=e(`<p class="max-w-prose">Kosui components are written in <!>. Read the <!> to learn more.</p>`),S=e(`<li><!></li>`),r=e(`<nav aria-label="Components"><ul class="flex gap-4"></ul></nav>`),w=n({docs:()=>T}),T={intro:`Links take people to another page, or to another place on the same page. To take an action, like saving or deleting, use a [Button](/button) instead.`,sections:[{title:`Choosing an underline`,description:`People recognize links by their underline. Keep it wherever links sit in text, and drop it only where something else makes a link obvious.`,table:{heading:`Underline`,rows:[{name:`always`,use:`Links in running text, where the underline is what marks them. The default for text links.`},{name:`hover`,use:`Navigation, menus and breadcrumbs, where a link's position already marks it.`},{name:`none`,use:`Links marked by another cue, like an icon or a card around them.`}]}},{title:`Links that look like buttons`,description:"For navigation that should look like a button, like a call to action, give a [Button](/button) an `href`. It renders a link with all of Button's variants."}],examples:[{title:`Links in text`,description:`The default underline marks links without relying on color alone.`,source:`<script lang="ts">
  import { Link } from "#lib/index.js";
<\/script>

<p class="max-w-prose">
  Kosui components are written in
  <Link href="https://svelte.dev">Svelte</Link>. Read the
  <Link href="https://svelte.dev/docs/svelte">Svelte docs</Link> to learn more.
</p>
`,component:function(n){var e=x(),C=m(g(e));_(C,{href:`https://svelte.dev`,children:(n,g)=>{a();var e=l(`Svelte`);s(n,e)},$$slots:{default:!0}});var i=m(C,2);_(i,{href:`https://svelte.dev/docs/svelte`,children:(n,g)=>{a();var e=l(`Svelte docs`);s(n,e)},$$slots:{default:!0}}),a(),p(e),s(n,e)}},{title:`Navigation`,description:'In navigation, position marks the links, so underline on hover. Mark the current page with `aria-current="page"`, and pass SvelteKit paths through `resolve()`.',source:`<script lang="ts">
  import { resolve } from "$app/paths";
  import { page } from "$app/state";
  import { Link } from "#lib/index.js";

  const pages = [
    { title: "Button", href: resolve("button") },
    { title: "Links", href: resolve("links") },
    { title: "Tooltips", href: resolve("tooltips") },
  ];

  function isCurrent(href: string) {
    return page.url.pathname === href;
  }
<\/script>

<nav aria-label="Components">
  <ul class="flex gap-4">
    {#each pages as { title, href } (href)}
      <li>
        <Link
          {href}
          underline="hover"
          aria-current={isCurrent(href) ? "page" : undefined}
          class={{ "font-semibold": isCurrent(href) }}
        >
          {title}
        </Link>
      </li>
    {/each}
  </ul>
</nav>
`,component:function(n,e){i(e,!0);let d=[{title:`Button`,href:v(`button`)},{title:`Links`,href:v(`links`)},{title:`Tooltips`,href:v(`tooltips`)}];function m(n){return t.url.pathname===n}var y=r(),b=g(y);C(b,21,()=>d,({title:n,href:g})=>g,(n,e)=>{let C=()=>f(e).href;var i=S(),c=g(i);{let n=h(()=>m(C())?`page`:void 0),g=h(()=>({"font-semibold":m(C())}));_(c,{get href(){return C()},underline:`hover`,get"aria-current"(){return f(n)},get class(){return f(g)},children:(n,g)=>{a();var C=l();u(()=>o(C,f(e).title)),s(n,C)},$$slots:{default:!0}})}p(i),s(n,i)}),p(b),p(y),s(n,y),c()}},{title:`Opening a new tab`,description:`Say when a link opens a new tab, with an icon for sighted people and hidden text for screen readers.`,source:`<script lang="ts">
  import { Link } from "#lib/index.js";
  import { ExternalLink } from "@lucide/svelte";
<\/script>

<Link
  href="https://svelte.dev"
  target="_blank"
  rel="noreferrer"
  class="inline-flex items-center gap-1"
>
  Svelte
  <ExternalLink size={14} />
  <span class="sr-only">(opens in a new tab)</span>
</Link>
`,component:function(n){_(n,{href:`https://svelte.dev`,target:`_blank`,rel:`noreferrer`,class:`inline-flex items-center gap-1`,children:(n,g)=>{a();var e=b(),C=m(d(e));y(C,{size:14}),a(2),s(n,e)},$$slots:{default:!0}})}}],accessibility:["Link renders a native `<a>`, so Enter follows it and it appears in a screen reader's list of links.",`Text links are underlined by default, so they don't depend on color alone to stand out from the text around them.`,`A focus ring appears for keyboard focus only, not after a mouse click.`,`Write link text that names the destination, like "Svelte docs", rather than "click here".`,'Say when a link opens a new tab, and mark the current page in navigation with `aria-current="page"`.'],api:[{rows:[{name:`href`,type:`string`,description:`Required. Where the link goes.`},{name:`children`,type:`Snippet`,description:`The link text.`},{name:`underline`,type:`"always" | "hover" | "none"`,default:`"always"`,description:"When the link is underlined. Keep `always` for links in text."},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color the link uses.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The rendered `<a>` element."},{name:`class`,type:`ClassValue`,description:"Strings, arrays or objects, like Svelte's `class` attribute. Your classes override the link's."}],note:"Every other `<a>` attribute, like `target`, `rel` or `download`, and every event handler and attachment passes through to the element."}]};export{w as n,T as t};