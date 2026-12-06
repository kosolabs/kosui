import{n as e}from"./XKyaHtl9.js";import{E as t,F as n,K as r,Q as i,St as a,U as o,V as s,bt as c,lt as l,mt as u,n as d,ot as f,r as p,rt as m,st as h,xt as g,yt as _}from"./DE1w6tlj.js";import{n as v}from"./DpK2DS58.js";import{t as y}from"./GjV7KtQk.js";import{n as b}from"./BCC3cEvD.js";import{t as x}from"./Dfxenz29.js";import"./DRPmDKI7.js";import"./GyujZs6h.js";var S={name:`external-link`,size:24,node:[[`path`,{d:`M15 3h6v6`}],[`path`,{d:`M10 14 21 3`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`}]]};S.node;var C=new Set([`$$slots`,`$$events`,`$$legacy`]);function w(e,t){let n=d(t,C);x(e,p(()=>n,{get icon(){return S}}))}var T=o(`Svelte <!> <span class="sr-only">(opens in a new tab)</span>`,1);function E(e){b(e,{href:`https://svelte.dev`,target:`_blank`,rel:`noreferrer`,class:`inline-flex items-center gap-1`,children:(e,t)=>{g();var n=T();w(l(h(n)),{size:14}),g(2),s(e,n)},$$slots:{default:!0}})}var D=o(`<p class="max-w-prose">Kosui components are written in <!>. Read the <!> to learn more.</p>`);function O(e){var t=D(),n=l(f(t));b(n,{href:`https://svelte.dev`,children:(e,t)=>{g();var n=r(`Svelte`);s(e,n)},$$slots:{default:!0}});var i=l(n,2);b(i,{href:`https://svelte.dev/docs/svelte`,children:(e,t)=>{g();var n=r(`Svelte docs`);s(e,n)},$$slots:{default:!0}}),g(),a(t),s(e,t)}var k=o(`<li><!></li>`),A=o(`<nav aria-label="Components"><ul class="flex gap-4"></ul></nav>`);function j(e,o){c(o,!0);let l=[{title:`Button`,href:v(`button`)},{title:`Links`,href:v(`links`)},{title:`Tooltips`,href:v(`tooltips`)}];function d(e){return y.url.pathname===e}var p=A(),h=f(p);t(h,21,()=>l,({title:e,href:t})=>t,(e,t)=>{let o=()=>i(t).title,c=()=>i(t).href;var l=k(),p=f(l);{let e=u(()=>d(c())?`page`:void 0),t=u(()=>({"font-semibold":d(c())}));b(p,{get href(){return c()},underline:`hover`,get"aria-current"(){return i(e)},get class(){return i(t)},children:(e,t)=>{g();var i=r();m(()=>n(i,o())),s(e,i)},$$slots:{default:!0}})}a(l),s(e,l)}),a(h),a(p),s(e,p),_()}var M=`<script lang="ts">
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
`,N=`<script lang="ts">
  import { Link } from "#lib/index.js";
<\/script>

<p class="max-w-prose">
  Kosui components are written in
  <Link href="https://svelte.dev">Svelte</Link>. Read the
  <Link href="https://svelte.dev/docs/svelte">Svelte docs</Link> to learn more.
</p>
`,P=`<script lang="ts">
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
`,F=e({docs:()=>I}),I={intro:`Links take people to another page, or to another place on the same page. To take an action, like saving or deleting, use a [Button](/button) instead.`,sections:[{title:`Choosing an underline`,description:`People recognize links by their underline. Keep it wherever links sit in text, and drop it only where something else makes a link obvious.`,table:{heading:`Underline`,rows:[{name:`always`,use:`Links in running text, where the underline is what marks them. The default for text links.`},{name:`hover`,use:`Navigation, menus and breadcrumbs, where a link's position already marks it.`},{name:`none`,use:`Links marked by another cue, like an icon or a card around them.`}]}},{title:`Links that look like buttons`,description:"For navigation that should look like a button, like a call to action, give a [Button](/button) an `href`. It renders a link with all of Button's variants."}],examples:[{title:`Links in text`,description:`The default underline marks links without relying on color alone.`,source:N,component:O},{title:`Navigation`,description:'In navigation, position marks the links, so underline on hover. Mark the current page with `aria-current="page"`, and pass SvelteKit paths through `resolve()`.',source:P,component:j},{title:`Opening a new tab`,description:`Say when a link opens a new tab, with an icon for sighted people and hidden text for screen readers.`,source:M,component:E}],accessibility:["Link renders a native `<a>`, so Enter follows it and it appears in a screen reader's list of links.",`Text links are underlined by default, so they don't depend on color alone to stand out from the text around them.`,`A focus ring appears for keyboard focus only, not after a mouse click.`,`Write link text that names the destination, like "Svelte docs", rather than "click here".`,'Say when a link opens a new tab, and mark the current page in navigation with `aria-current="page"`.'],api:[{rows:[{name:`href`,type:`string`,description:`Required. Where the link goes.`},{name:`children`,type:`Snippet`,description:`The link text.`},{name:`underline`,type:`"always" | "hover" | "none"`,default:`"always"`,description:"When the link is underlined. Keep `always` for links in text."},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color the link uses.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The rendered `<a>` element."},{name:`class`,type:`ClassValue`,description:"Strings, arrays or objects, like Svelte's `class` attribute. Your classes override the link's."}],note:"Every other `<a>` attribute, like `target`, `rel` or `download`, and every event handler and attachment passes through to the element."}]};export{F as n,I as t};