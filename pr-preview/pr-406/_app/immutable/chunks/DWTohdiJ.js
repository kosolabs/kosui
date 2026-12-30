import{n}from"./BLXQ4ufn.js";import{$ as g,C,Dt as r,Et as i,H as a,L as o,P as s,Q as c,_t as l,bt as u,rt as d,tt as f,ut as p,xt as m,z as h}from"./BfAz6tnD.js";import{t}from"./DwA3FNED.js";import{n as _}from"./ezqK3ZMN.js";import{n as v}from"./BE41KDeC.js";import{t as y}from"./CDkIu26o.js";import"./BPAXKCik.js";import"./Dda82YdL.js";var b=h(`Svelte <!> <span class="sr-only">(opens in a new tab)</span>`,1),x=h(`<p class="max-w-prose">Kosui components are written in <!>. Read the <!> to learn more.</p>`),S=h(`<li><!></li>`),e=h(`<nav aria-label="Components"><ul class="flex gap-4"></ul></nav>`),w=n({docs:()=>T}),T={intro:`Links take people to another page, or to another place on the same page. To take an action, like saving or deleting, use a [Button](/button) instead.`,sections:[{title:`Choosing an underline`,description:`People recognize links by their underline. Keep it wherever links sit in text, and drop it only where something else makes a link obvious.`,table:{heading:`Underline`,rows:[{name:`always`,use:`Links in running text, where the underline is what marks them. The default for text links.`},{name:`hover`,use:`Navigation, menus and breadcrumbs, where a link's position already marks it.`},{name:`none`,use:`Links marked by another cue, like an icon or a card around them.`}]}},{title:`Links that look like buttons`,description:"For navigation that should look like a button, like a call to action, give a [Button](/button) an `href`. It renders a link with all of Button's variants."}],examples:[{title:`Links in text`,description:`The default underline marks links without relying on color alone.`,source:`<script lang="ts">
  import { Link } from "#lib/index.js";
<\/script>

<p class="max-w-prose">
  Kosui components are written in
  <Link href="https://svelte.dev">Svelte</Link>. Read the
  <Link href="https://svelte.dev/docs/svelte">Svelte docs</Link> to learn more.
</p>
`,component:function(n){var g=x(),C=f(c(g));v(C,{href:`https://svelte.dev`,children:(n,g)=>{i();var C=a(`Svelte`);o(n,C)},$$slots:{default:!0}});var s=f(C,2);v(s,{href:`https://svelte.dev/docs/svelte`,children:(n,g)=>{i();var C=a(`Svelte docs`);o(n,C)},$$slots:{default:!0}}),i(),r(g),o(n,g)}},{title:`Navigation`,description:'In navigation, position marks the links, so underline on hover. Mark the current page with `aria-current="page"`, and pass SvelteKit paths through `resolve()`.',source:`<script lang="ts">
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
`,component:function(n,g){m(g,!0);let f=[{title:`Button`,href:_(`button`)},{title:`Links`,href:_(`links`)},{title:`Tooltips`,href:_(`tooltips`)}];function h(n){return t.url.pathname===n}var y=e(),b=c(y);C(b,21,()=>f,({title:n,href:g})=>g,(n,g)=>{let C=()=>d(g).href;var u=S(),f=c(u);{let n=l(()=>h(C())?`page`:void 0),r=l(()=>({"font-semibold":h(C())}));v(f,{get href(){return C()},underline:`hover`,get"aria-current"(){return d(n)},get class(){return d(r)},children:(n,C)=>{i();var r=a();p(()=>s(r,d(g).title)),o(n,r)},$$slots:{default:!0}})}r(u),o(n,u)}),r(b),r(y),o(n,y),u()}},{title:`Opening a new tab`,description:`Say when a link opens a new tab, with an icon for sighted people and hidden text for screen readers.`,source:`<script lang="ts">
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
`,component:function(n){v(n,{href:`https://svelte.dev`,target:`_blank`,rel:`noreferrer`,class:`inline-flex items-center gap-1`,children:(n,C)=>{i();var r=b(),a=f(g(r));y(a,{size:14}),i(2),o(n,r)},$$slots:{default:!0}})}}],accessibility:["Link renders a native `<a>`, so Enter follows it and it appears in a screen reader's list of links.",`Text links are underlined by default, so they don't depend on color alone to stand out from the text around them.`,`A focus ring appears for keyboard focus only, not after a mouse click.`,`Write link text that names the destination, like "Svelte docs", rather than "click here".`,'Say when a link opens a new tab, and mark the current page in navigation with `aria-current="page"`.'],api:[{rows:[{name:`href`,type:`string`,description:`Required. Where the link goes.`},{name:`children`,type:`Snippet`,description:`The link text.`},{name:`underline`,type:`"always" | "hover" | "none"`,default:`"always"`,description:"When the link is underlined. Keep `always` for links in text."},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color the link uses.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The rendered `<a>` element."},{name:`class`,type:`ClassValue`,description:"Strings, arrays or objects, like Svelte's `class` attribute. Your classes override the link's."}],note:"Every other `<a>` attribute, like `target`, `rel` or `download`, and every event handler and attachment passes through to the element."}]};export{w as n,T as t};