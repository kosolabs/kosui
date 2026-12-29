import{n}from"./BLXQ4ufn.js";import{C,Et as e,I as r,N as i,Q as a,R as o,Tt as s,V as c,Z as l,bt as u,et as d,gt as f,lt as p,nt as m,yt as h}from"./5qOUCoW0.js";import{n as g}from"./7D_0uAmC.js";import{n as _}from"./ZJUhpwdn.js";import{t}from"./Dd8Mq40V.js";import"./DFEEexPS.js";import"./CSN3xDwP.js";import{t as y}from"./BqyJ9Bky.js";var b=o(`Svelte <!> <span class="sr-only">(opens in a new tab)</span>`,1),x=o(`<p class="max-w-prose">Kosui components are written in <!>. Read the <!> to learn more.</p>`),S=o(`<li><!></li>`),v=o(`<nav aria-label="Components"><ul class="flex gap-4"></ul></nav>`),w=n({docs:()=>T}),T={intro:`Links take people to another page, or to another place on the same page. To take an action, like saving or deleting, use a [Button](/button) instead.`,sections:[{title:`Choosing an underline`,description:`People recognize links by their underline. Keep it wherever links sit in text, and drop it only where something else makes a link obvious.`,table:{heading:`Underline`,rows:[{name:`always`,use:`Links in running text, where the underline is what marks them. The default for text links.`},{name:`hover`,use:`Navigation, menus and breadcrumbs, where a link's position already marks it.`},{name:`none`,use:`Links marked by another cue, like an icon or a card around them.`}]}},{title:`Links that look like buttons`,description:"For navigation that should look like a button, like a call to action, give a [Button](/button) an `href`. It renders a link with all of Button's variants."}],examples:[{title:`Links in text`,description:`The default underline marks links without relying on color alone.`,source:`<script lang="ts">
  import { Link } from "#lib/index.js";
<\/script>

<p class="max-w-prose">
  Kosui components are written in
  <Link href="https://svelte.dev">Svelte</Link>. Read the
  <Link href="https://svelte.dev/docs/svelte">Svelte docs</Link> to learn more.
</p>
`,component:function(n){var C=x(),i=d(l(C));_(i,{href:`https://svelte.dev`,children:(n,C)=>{s();var e=c(`Svelte`);r(n,e)},$$slots:{default:!0}});var a=d(i,2);_(a,{href:`https://svelte.dev/docs/svelte`,children:(n,C)=>{s();var e=c(`Svelte docs`);r(n,e)},$$slots:{default:!0}}),s(),e(C),r(n,C)}},{title:`Navigation`,description:'In navigation, position marks the links, so underline on hover. Mark the current page with `aria-current="page"`, and pass SvelteKit paths through `resolve()`.',source:`<script lang="ts">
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
`,component:function(n,a){u(a,!0);let o=[{title:`Button`,href:g(`button`)},{title:`Links`,href:g(`links`)},{title:`Tooltips`,href:g(`tooltips`)}];function d(n){return y.url.pathname===n}var t=v(),b=l(t);C(b,21,()=>o,({title:n,href:C})=>C,(n,C)=>{let a=()=>m(C).href;var o=S(),u=l(o);{let n=f(()=>d(a())?`page`:void 0),e=f(()=>({"font-semibold":d(a())}));_(u,{get href(){return a()},underline:`hover`,get"aria-current"(){return m(n)},get class(){return m(e)},children:(n,e)=>{s();var a=c();p(()=>i(a,m(C).title)),r(n,a)},$$slots:{default:!0}})}e(o),r(n,o)}),e(b),e(t),r(n,t),h()}},{title:`Opening a new tab`,description:`Say when a link opens a new tab, with an icon for sighted people and hidden text for screen readers.`,source:`<script lang="ts">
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
`,component:function(n){_(n,{href:`https://svelte.dev`,target:`_blank`,rel:`noreferrer`,class:`inline-flex items-center gap-1`,children:(n,C)=>{s();var e=b(),i=d(a(e));t(i,{size:14}),s(2),r(n,e)},$$slots:{default:!0}})}}],accessibility:["Link renders a native `<a>`, so Enter follows it and it appears in a screen reader's list of links.",`Text links are underlined by default, so they don't depend on color alone to stand out from the text around them.`,`A focus ring appears for keyboard focus only, not after a mouse click.`,`Write link text that names the destination, like "Svelte docs", rather than "click here".`,'Say when a link opens a new tab, and mark the current page in navigation with `aria-current="page"`.'],api:[{rows:[{name:`href`,type:`string`,description:`Required. Where the link goes.`},{name:`children`,type:`Snippet`,description:`The link text.`},{name:`underline`,type:`"always" | "hover" | "none"`,default:`"always"`,description:"When the link is underlined. Keep `always` for links in text."},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color the link uses.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The rendered `<a>` element."},{name:`class`,type:`ClassValue`,description:"Strings, arrays or objects, like Svelte's `class` attribute. Your classes override the link's."}],note:"Every other `<a>` attribute, like `target`, `rel` or `download`, and every event handler and attachment passes through to the element."}]};export{w as n,T as t};