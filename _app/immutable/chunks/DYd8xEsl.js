import{n as e}from"./XKyaHtl9.js";import{B as t,H as n,V as r,_ as i,at as a,ct as o,j as s,ot as c,x as l,xt as u}from"./CLlS_O9K.js";import{r as d,t as f}from"./D8OTIuCN.js";var p=n(`<section class="flex max-w-prose flex-col gap-3"><h2 class="text-xl">Project description</h2> <!></section>`);function m(e){var n=p(),m=o(a(n),2);f(m,{value:`# Release notes

This release adds **dark mode**. Read the [announcement](https://svelte.dev/blog).

## Fixes

- Menus close on Tab`,class:`text-sm`,heading:(e,n)=>{let a=()=>(n?.()).token,o=()=>(n?.()).children;var u=r(),d=c(u);l(d,()=>`h${Math.min(a().depth+2,6)}`,!1,(e,n)=>{i(e,0,`font-medium`);var a=r(),l=c(a);s(l,o),t(n,a)}),t(e,u)},link:(e,n)=>{let i=()=>(n?.()).token,a=()=>(n?.()).children;d(e,{get href(){return i().href},target:`_blank`,rel:`noopener noreferrer`,children:(e,n)=>{var i=r(),o=c(i);s(o,a),t(e,i)},$$slots:{default:!0}})},$$slots:{heading:!0,link:!0}}),u(n),t(e,n)}function h(e){f(e,{value:`Thanks! I tried <img src=x onerror="alert('hi')"> and [this link](javascript:alert('hi')).

Here's **bold** text and a [safe link](https://svelte.dev).`,class:`max-w-prose`})}var g=`<script lang="ts">
  import { Link, Markdown } from "#lib/index.js";

  const description = \`# Release notes

This release adds **dark mode**. Read the [announcement](https://svelte.dev/blog).

## Fixes

- Menus close on Tab\`;
<\/script>

<section class="flex max-w-prose flex-col gap-3">
  <h2 class="text-xl">Project description</h2>
  <Markdown value={description} class="text-sm">
    {#snippet heading({ token, children })}
      <svelte:element
        this={\`h\${Math.min(token.depth + 2, 6)}\`}
        class="font-medium"
      >
        {@render children()}
      </svelte:element>
    {/snippet}
    {#snippet link({ token, children })}
      <Link href={token.href} target="_blank" rel="noopener noreferrer">
        {@render children()}
      </Link>
    {/snippet}
  </Markdown>
</section>
`,_=`<script lang="ts">
  import { Markdown } from "#lib/index.js";

  const comment = \`Thanks! I tried <img src=x onerror="alert('hi')"> and [this link](javascript:alert('hi')).

Here's **bold** text and a [safe link](https://svelte.dev).\`;
<\/script>

<Markdown value={comment} class="max-w-prose" />
`,v=e({docs:()=>y}),y={intro:`Markdown renders Markdown text, like a comment or a description, as styled HTML. It supports GitHub Flavored Markdown and is safe for content people write: HTML shows as text and only web, email and phone links work.`,examples:[{title:`Content people write`,description:"Raw HTML is shown as text, and links and images with schemes other than http, https, mailto and tel are dropped, so a comment can't run scripts. To allow some HTML, render it in an `html` snippet through a sanitizer like DOMPurify.",source:_,component:h},{title:`Changing how elements render`,description:"Each element has a snippet that receives its marked `token` and its rendered `children`. Here, headings move down two levels so they fit under the section's heading, and links open in a new tab. Use `class` to set the text size.",source:g,component:m}],accessibility:[`Markdown renders semantic HTML: headings, lists, tables with header cells, quotes and emphasis keep their meaning for assistive technology.`,"A `#` heading is an `h1`. When Markdown sits inside a page that has its own headings, override `heading` to shift the levels so the outline stays in order.","Images use the text in `![alt text](url)` as their `alt`, so ask writers to describe them.",`Task list checkboxes are disabled: they show whether a task is done but can't be changed.`],api:[{rows:[{name:`value`,type:`string`,description:`The Markdown to render.`},{name:`gfm`,type:`boolean`,default:`true`,description:`GitHub Flavored Markdown: tables, task lists, strikethrough and bare URLs as links.`},{name:`breaks`,type:`boolean`,default:`false`,description:"Turns single line breaks into `<br>`, as in chat apps."},{name:`el`,type:`HTMLElement`,description:"Bindable. The outer `<div>`."}],note:"Other attributes, like `class`, are passed to the outer `<div>`, which stacks blocks with a gap and inherits its text size and color."},{name:`Snippets`,description:"Each snippet replaces how one kind of element renders. It receives `{ token, children }`: the marked token, whose type is listed below, and a snippet that renders the element's content. Link and image URLs in tokens are already cleaned.",rows:[[`blockquote`,`Blockquote`,`> quotes`],[`br`,`Br`,`Line breaks`],[`code`,`Code`,`Fenced and indented code blocks`],[`codespan`,`Codespan`,"`inline code`"],[`del`,`Del`,`~~strikethrough~~`],[`em`,`Em`,`*emphasis*`],[`heading`,`Heading`,`# headings, with depth 1 to 6`],[`hr`,`Hr`,`--- rules`],[`html`,`HTML | Tokens.Tag`,`Raw HTML, shown as text by default`],[`image`,`Image`,`![alt](url) images`],[`link`,`Link`,`[text](url) links and bare URLs`],[`list`,`List`,`Ordered and unordered lists`],[`listItem`,`ListItem`,`List items, including tasks`],[`paragraph`,`Paragraph`,`Paragraphs`],[`strong`,`Strong`,`**strong** text`],[`table`,`Table`,`Tables; children renders the head and body`],[`tableCell`,`TableCell`,`Header and body cells, with align`],[`text`,`Text`,`Plain text`]].map(([e,t,n])=>({name:e,type:`Tokens.${t}`,description:n}))}]};export{v as n,y as t};