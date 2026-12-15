import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as r,F as i,R as a,Tt as o,U as s,bt as c,dt as l,et as u,gt as d,it as f,nt as p,w as m,yt as h}from"./nvnO7XxV.js";import{n as g}from"./CEWoZd_6.js";import{t as _}from"./C9_JjOLB.js";import{n as v}from"./BjJSNo4D.js";import{t as y}from"./CW4BUZ8M.js";import"./8jEIFbvL.js";import"./Dl6Mmae-.js";var b=n(`Svelte <!> <span class="sr-only">(opens in a new tab)</span>`,1);function x(e){v(e,{href:`https://svelte.dev`,target:`_blank`,rel:`noreferrer`,class:`inline-flex items-center gap-1`,children:(e,t)=>{o();var n=b(),r=p(u(n));y(r,{size:14}),o(2),a(e,n)},$$slots:{default:!0}})}var S=n(`<p class="max-w-prose">Kosui components are written in <!>. Read the <!> to learn more.</p>`);function C(e){var n=S(),i=p(t(n));v(i,{href:`https://svelte.dev`,children:(e,t)=>{o();var n=s(`Svelte`);a(e,n)},$$slots:{default:!0}});var c=p(i,2);v(c,{href:`https://svelte.dev/docs/svelte`,children:(e,t)=>{o();var n=s(`Svelte docs`);a(e,n)},$$slots:{default:!0}}),o(),r(n),a(e,n)}var w=n(`<li><!></li>`),T=n(`<nav aria-label="Components"><ul class="flex gap-4"></ul></nav>`);function E(e,n){c(n,!0);let u=[{title:`Button`,href:g(`button`)},{title:`Links`,href:g(`links`)},{title:`Tooltips`,href:g(`tooltips`)}];function p(e){return _.url.pathname===e}var y=T(),b=t(y);m(b,21,()=>u,({title:e,href:t})=>t,(e,n)=>{let c=()=>f(n).title,u=()=>f(n).href;var m=w(),h=t(m);{let e=d(()=>p(u())?`page`:void 0),t=d(()=>({"font-semibold":p(u())}));v(h,{get href(){return u()},underline:`hover`,get"aria-current"(){return f(e)},get class(){return f(t)},children:(e,t)=>{o();var n=s();l(()=>i(n,c())),a(e,n)},$$slots:{default:!0}})}r(m),a(e,m)}),r(b),r(y),a(e,y),h()}var D=`<script lang="ts">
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
`,O=`<script lang="ts">
  import { Link } from "#lib/index.js";
<\/script>

<p class="max-w-prose">
  Kosui components are written in
  <Link href="https://svelte.dev">Svelte</Link>. Read the
  <Link href="https://svelte.dev/docs/svelte">Svelte docs</Link> to learn more.
</p>
`,k=`<script lang="ts">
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
`,A=e({docs:()=>j}),j={intro:`Links take people to another page, or to another place on the same page. To take an action, like saving or deleting, use a [Button](/button) instead.`,sections:[{title:`Choosing an underline`,description:`People recognize links by their underline. Keep it wherever links sit in text, and drop it only where something else makes a link obvious.`,table:{heading:`Underline`,rows:[{name:`always`,use:`Links in running text, where the underline is what marks them. The default for text links.`},{name:`hover`,use:`Navigation, menus and breadcrumbs, where a link's position already marks it.`},{name:`none`,use:`Links marked by another cue, like an icon or a card around them.`}]}},{title:`Links that look like buttons`,description:"For navigation that should look like a button, like a call to action, give a [Button](/button) an `href`. It renders a link with all of Button's variants."}],examples:[{title:`Links in text`,description:`The default underline marks links without relying on color alone.`,source:O,component:C},{title:`Navigation`,description:'In navigation, position marks the links, so underline on hover. Mark the current page with `aria-current="page"`, and pass SvelteKit paths through `resolve()`.',source:k,component:E},{title:`Opening a new tab`,description:`Say when a link opens a new tab, with an icon for sighted people and hidden text for screen readers.`,source:D,component:x}],accessibility:["Link renders a native `<a>`, so Enter follows it and it appears in a screen reader's list of links.",`Text links are underlined by default, so they don't depend on color alone to stand out from the text around them.`,`A focus ring appears for keyboard focus only, not after a mouse click.`,`Write link text that names the destination, like "Svelte docs", rather than "click here".`,'Say when a link opens a new tab, and mark the current page in navigation with `aria-current="page"`.'],api:[{rows:[{name:`href`,type:`string`,description:`Required. Where the link goes.`},{name:`children`,type:`Snippet`,description:`The link text.`},{name:`underline`,type:`"always" | "hover" | "none"`,default:`"always"`,description:"When the link is underlined. Keep `always` for links in text."},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color the link uses.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The rendered `<a>` element."},{name:`class`,type:`ClassValue`,description:"Strings, arrays or objects, like Svelte's `class` attribute. Your classes override the link's."}],note:"Every other `<a>` attribute, like `target`, `rel` or `download`, and every event handler and attachment passes through to the element."}]};export{A as n,j as t};