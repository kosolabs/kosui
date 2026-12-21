import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,Et as i,F as a,R as o,U as s,_t as c,bt as l,dt as u,et as d,it as f,nt as p,w as m,xt as h}from"./DLTnKaJ4.js";import{n as g}from"./Bh4Zfb-a.js";import{n as _}from"./BM1O0itc.js";import{t as v}from"./DDH7vi5o.js";import"./CQeIzkTG.js";import"./2NVheWFn.js";import{t as y}from"./DQ9BhdDv.js";var b=n(`Svelte <!> <span class="sr-only">(opens in a new tab)</span>`,1),x=n(`<p class="max-w-prose">Kosui components are written in <!>. Read the <!> to learn more.</p>`),S=n(`<li><!></li>`),C=n(`<nav aria-label="Components"><ul class="flex gap-4"></ul></nav>`),w=e({docs:()=>T}),T={intro:`Links take people to another page, or to another place on the same page. To take an action, like saving or deleting, use a [Button](/button) instead.`,sections:[{title:`Choosing an underline`,description:`People recognize links by their underline. Keep it wherever links sit in text, and drop it only where something else makes a link obvious.`,table:{heading:`Underline`,rows:[{name:`always`,use:`Links in running text, where the underline is what marks them. The default for text links.`},{name:`hover`,use:`Navigation, menus and breadcrumbs, where a link's position already marks it.`},{name:`none`,use:`Links marked by another cue, like an icon or a card around them.`}]}},{title:`Links that look like buttons`,description:"For navigation that should look like a button, like a call to action, give a [Button](/button) an `href`. It renders a link with all of Button's variants."}],examples:[{title:`Links in text`,description:`The default underline marks links without relying on color alone.`,source:`<script lang="ts">
  import { Link } from "#lib/index.js";
<\/script>

<p class="max-w-prose">
  Kosui components are written in
  <Link href="https://svelte.dev">Svelte</Link>. Read the
  <Link href="https://svelte.dev/docs/svelte">Svelte docs</Link> to learn more.
</p>
`,component:function(e){var n=x(),a=p(t(n));_(a,{href:`https://svelte.dev`,children:(e,t)=>{i();var n=s(`Svelte`);o(e,n)},$$slots:{default:!0}});var c=p(a,2);_(c,{href:`https://svelte.dev/docs/svelte`,children:(e,t)=>{i();var n=s(`Svelte docs`);o(e,n)},$$slots:{default:!0}}),i(),r(n),o(e,n)}},{title:`Navigation`,description:'In navigation, position marks the links, so underline on hover. Mark the current page with `aria-current="page"`, and pass SvelteKit paths through `resolve()`.',source:`<script lang="ts">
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
`,component:function(e,n){h(n,!0);let d=[{title:`Button`,href:g(`button`)},{title:`Links`,href:g(`links`)},{title:`Tooltips`,href:g(`tooltips`)}];function p(e){return y.url.pathname===e}var v=C(),b=t(v);m(b,21,()=>d,({title:e,href:t})=>t,(e,n)=>{let l=()=>f(n).title,d=()=>f(n).href;var m=S(),h=t(m);{let e=c(()=>p(d())?`page`:void 0),t=c(()=>({"font-semibold":p(d())}));_(h,{get href(){return d()},underline:`hover`,get"aria-current"(){return f(e)},get class(){return f(t)},children:(e,t)=>{i();var n=s();u(()=>a(n,l())),o(e,n)},$$slots:{default:!0}})}r(m),o(e,m)}),r(b),r(v),o(e,v),l()}},{title:`Opening a new tab`,description:`Say when a link opens a new tab, with an icon for sighted people and hidden text for screen readers.`,source:`<script lang="ts">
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
`,component:function(e){_(e,{href:`https://svelte.dev`,target:`_blank`,rel:`noreferrer`,class:`inline-flex items-center gap-1`,children:(e,t)=>{i();var n=b(),r=p(d(n));v(r,{size:14}),i(2),o(e,n)},$$slots:{default:!0}})}}],accessibility:["Link renders a native `<a>`, so Enter follows it and it appears in a screen reader's list of links.",`Text links are underlined by default, so they don't depend on color alone to stand out from the text around them.`,`A focus ring appears for keyboard focus only, not after a mouse click.`,`Write link text that names the destination, like "Svelte docs", rather than "click here".`,'Say when a link opens a new tab, and mark the current page in navigation with `aria-current="page"`.'],api:[{rows:[{name:`href`,type:`string`,description:`Required. Where the link goes.`},{name:`children`,type:`Snippet`,description:`The link text.`},{name:`underline`,type:`"always" | "hover" | "none"`,default:`"always"`,description:"When the link is underlined. Keep `always` for links in text."},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color the link uses.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The rendered `<a>` element."},{name:`class`,type:`ClassValue`,description:"Strings, arrays or objects, like Svelte's `class` attribute. Your classes override the link's."}],note:"Every other `<a>` attribute, like `target`, `rel` or `download`, and every event handler and attachment passes through to the element."}]};export{w as n,T as t};