import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,P as i,T as a,Z as o,at as s,bt as c,ct as l,n as u,nt as d,ot as f,pt as p,r as m,vt as h,xt as g,yt as _}from"./CLlS_O9K.js";import{n as v}from"./ByaHAH49.js";import{t as y}from"./CYh7yco9.js";import{n as b,r as x}from"./D8OTIuCN.js";import"./D28Wr-LI.js";import"./BvwU4jSQ.js";var S={name:`external-link`,size:24,node:[[`path`,{d:`M15 3h6v6`}],[`path`,{d:`M10 14 21 3`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`}]]};S.node;var C=new Set([`$$slots`,`$$events`,`$$legacy`]);function w(e,t){let n=u(t,C);b(e,m(()=>n,{get icon(){return S}}))}var T=r(`Svelte <!> <span class="sr-only">(opens in a new tab)</span>`,1);function E(e){x(e,{href:`https://svelte.dev`,target:`_blank`,rel:`noreferrer`,class:`inline-flex items-center gap-1`,children:(e,n)=>{c();var r=T();w(l(f(r)),{size:14}),c(2),t(e,r)},$$slots:{default:!0}})}var D=r(`<p class="max-w-prose">Kosui components are written in <!>. Read the <!> to learn more.</p>`);function O(e){var r=D(),i=l(s(r));x(i,{href:`https://svelte.dev`,children:(e,r)=>{c();var i=n(`Svelte`);t(e,i)},$$slots:{default:!0}});var a=l(i,2);x(a,{href:`https://svelte.dev/docs/svelte`,children:(e,r)=>{c();var i=n(`Svelte docs`);t(e,i)},$$slots:{default:!0}}),c(),g(r),t(e,r)}var k=r(`<li><!></li>`),A=r(`<nav aria-label="Components"><ul class="flex gap-4"></ul></nav>`);function j(e,r){_(r,!0);let l=[{title:`Button`,href:v(`button`)},{title:`Links`,href:v(`links`)},{title:`Tooltips`,href:v(`tooltips`)}];function u(e){return y.url.pathname===e}var f=A(),m=s(f);a(m,21,()=>l,({title:e,href:t})=>t,(e,r)=>{let a=()=>o(r).title,l=()=>o(r).href;var f=k(),m=s(f);{let e=p(()=>u(l())?`page`:void 0),r=p(()=>({"font-semibold":u(l())}));x(m,{get href(){return l()},underline:`hover`,get"aria-current"(){return o(e)},get class(){return o(r)},children:(e,r)=>{c();var o=n();d(()=>i(o,a())),t(e,o)},$$slots:{default:!0}})}g(f),t(e,f)}),g(m),g(f),t(e,f),h()}var M=`<script lang="ts">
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