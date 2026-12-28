import{n}from"./BLXQ4ufn.js";import{$ as v,Dt as e,Et as r,H as i,L as a,P as o,Q as s,_t as c,bt as l,rt as u,tt as d,ut as f,w,xt as m,z as h}from"./Cbzvd-rd.js";import{n as g}from"./7D_0uAmC.js";import{n as _}from"./Bs4Uwhj-.js";import{t}from"./QtH8DviE.js";import"./DFEEexPS.js";import"./BQFTZKjw.js";import{t as y}from"./BwEuHjE-.js";var b=h(`Svelte <!> <span class="sr-only">(opens in a new tab)</span>`,1),x=h(`<p class="max-w-prose">Kosui components are written in <!>. Read the <!> to learn more.</p>`),S=h(`<li><!></li>`),C=h(`<nav aria-label="Components"><ul class="flex gap-4"></ul></nav>`),p=n({docs:()=>T}),T={intro:`Links take people to another page, or to another place on the same page. To take an action, like saving or deleting, use a [Button](/button) instead.`,sections:[{title:`Choosing an underline`,description:`People recognize links by their underline. Keep it wherever links sit in text, and drop it only where something else makes a link obvious.`,table:{heading:`Underline`,rows:[{name:`always`,use:`Links in running text, where the underline is what marks them. The default for text links.`},{name:`hover`,use:`Navigation, menus and breadcrumbs, where a link's position already marks it.`},{name:`none`,use:`Links marked by another cue, like an icon or a card around them.`}]}},{title:`Links that look like buttons`,description:"For navigation that should look like a button, like a call to action, give a [Button](/button) an `href`. It renders a link with all of Button's variants."}],examples:[{title:`Links in text`,description:`The default underline marks links without relying on color alone.`,source:`<script lang="ts">
  import { Link } from "#lib/index.js";
<\/script>

<p class="max-w-prose">
  Kosui components are written in
  <Link href="https://svelte.dev">Svelte</Link>. Read the
  <Link href="https://svelte.dev/docs/svelte">Svelte docs</Link> to learn more.
</p>
`,component:function(n){var v=x(),o=d(s(v));_(o,{href:`https://svelte.dev`,children:(n,v)=>{r();var e=i(`Svelte`);a(n,e)},$$slots:{default:!0}});var c=d(o,2);_(c,{href:`https://svelte.dev/docs/svelte`,children:(n,v)=>{r();var e=i(`Svelte docs`);a(n,e)},$$slots:{default:!0}}),r(),e(v),a(n,v)}},{title:`Navigation`,description:'In navigation, position marks the links, so underline on hover. Mark the current page with `aria-current="page"`, and pass SvelteKit paths through `resolve()`.',source:`<script lang="ts">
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
`,component:function(n,v){m(v,!0);let d=[{title:`Button`,href:g(`button`)},{title:`Links`,href:g(`links`)},{title:`Tooltips`,href:g(`tooltips`)}];function h(n){return y.url.pathname===n}var t=C(),b=s(t);w(b,21,()=>d,({title:n,href:v})=>v,(n,v)=>{let l=()=>u(v).href;var d=S(),w=s(d);{let n=c(()=>h(l())?`page`:void 0),e=c(()=>({"font-semibold":h(l())}));_(w,{get href(){return l()},underline:`hover`,get"aria-current"(){return u(n)},get class(){return u(e)},children:(n,e)=>{r();var s=i();f(()=>o(s,u(v).title)),a(n,s)},$$slots:{default:!0}})}e(d),a(n,d)}),e(b),e(t),a(n,t),l()}},{title:`Opening a new tab`,description:`Say when a link opens a new tab, with an icon for sighted people and hidden text for screen readers.`,source:`<script lang="ts">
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
`,component:function(n){_(n,{href:`https://svelte.dev`,target:`_blank`,rel:`noreferrer`,class:`inline-flex items-center gap-1`,children:(n,e)=>{r();var i=b(),o=d(v(i));t(o,{size:14}),r(2),a(n,i)},$$slots:{default:!0}})}}],accessibility:["Link renders a native `<a>`, so Enter follows it and it appears in a screen reader's list of links.",`Text links are underlined by default, so they don't depend on color alone to stand out from the text around them.`,`A focus ring appears for keyboard focus only, not after a mouse click.`,`Write link text that names the destination, like "Svelte docs", rather than "click here".`,'Say when a link opens a new tab, and mark the current page in navigation with `aria-current="page"`.'],api:[{rows:[{name:`href`,type:`string`,description:`Required. Where the link goes.`},{name:`children`,type:`Snippet`,description:`The link text.`},{name:`underline`,type:`"always" | "hover" | "none"`,default:`"always"`,description:"When the link is underlined. Keep `always` for links in text."},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color the link uses.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The rendered `<a>` element."},{name:`class`,type:`ClassValue`,description:"Strings, arrays or objects, like Svelte's `class` attribute. Your classes override the link's."}],note:"Every other `<a>` attribute, like `target`, `rel` or `download`, and every event handler and attachment passes through to the element."}]};export{p as n,T as t};