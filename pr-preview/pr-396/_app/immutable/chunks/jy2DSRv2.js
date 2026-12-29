import{n as e}from"./BLXQ4ufn.js";import{$ as t,Et as n,L as r,Q as i,R as a,g as o,j as s,tt as c,y as l,z as u}from"./ItJrAwJh.js";import{n as d,t as f}from"./lmapcXTW.js";var p=u(`<section class="flex max-w-prose flex-col gap-3"><h2 class="text-xl">Project description</h2> <!></section>`),m=e({docs:()=>h}),h={intro:`Markdown renders Markdown text, like a comment or a description, as styled HTML. It supports GitHub Flavored Markdown and is safe for content people write: HTML shows as text and only web, email and phone links work.`,examples:[{title:`Content people write`,description:"Raw HTML is shown as text, and links and images with schemes other than http, https, mailto and tel are dropped, so a comment can't run scripts. To allow some HTML, render it in an `html` snippet through a sanitizer like DOMPurify.",source:`<script lang="ts">
  import { Markdown } from "#lib/index.js";

  const comment = \`Thanks! I tried <img src=x onerror="alert('hi')"> and [this link](javascript:alert('hi')).

Here's **bold** text and a [safe link](https://svelte.dev).\`;
<\/script>

<Markdown value={comment} class="max-w-prose" />
`,component:function(e){f(e,{value:`Thanks! I tried <img src=x onerror="alert('hi')"> and [this link](javascript:alert('hi')).

Here's **bold** text and a [safe link](https://svelte.dev).`,class:`max-w-prose`})}},{title:`Changing how elements render`,description:"Each element has a snippet that receives its marked `token` and its rendered `children`. Here, headings move down two levels so they fit under the section's heading, and links open in a new tab. Use `class` to set the text size.",source:`<script lang="ts">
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
`,component:function(e){var u=p(),m=c(i(u),2);f(m,{value:`# Release notes

This release adds **dark mode**. Read the [announcement](https://svelte.dev/blog).

## Fixes

- Menus close on Tab`,class:`text-sm`,heading:(e,n)=>{let i=()=>(n?.()).token,c=()=>(n?.()).children;var u=a(),d=t(u);l(d,()=>`h${Math.min(i().depth+2,6)}`,!1,(e,n)=>{o(e,0,`font-medium`);var i=a(),l=t(i);s(l,c),r(n,i)}),r(e,u)},link:(e,n)=>{let i=()=>(n?.()).token,o=()=>(n?.()).children;d(e,{get href(){return i().href},target:`_blank`,rel:`noopener noreferrer`,children:(e,n)=>{var i=a(),c=t(i);s(c,o),r(e,i)},$$slots:{default:!0}})},$$slots:{heading:!0,link:!0}}),n(u),r(e,u)}}],accessibility:[`Markdown renders semantic HTML: headings, lists, tables with header cells, quotes and emphasis keep their meaning for assistive technology.`,"A `#` heading is an `h1`. When Markdown sits inside a page that has its own headings, override `heading` to shift the levels so the outline stays in order.","Images use the text in `![alt text](url)` as their `alt`, so ask writers to describe them.",`Task list checkboxes are disabled: they show whether a task is done but can't be changed.`],api:[{rows:[{name:`value`,type:`string`,description:`The Markdown to render.`},{name:`gfm`,type:`boolean`,default:`true`,description:`GitHub Flavored Markdown: tables, task lists, strikethrough and bare URLs as links.`},{name:`breaks`,type:`boolean`,default:`false`,description:"Turns single line breaks into `<br>`, as in chat apps."},{name:`el`,type:`HTMLElement`,description:"Bindable. The outer `<div>`."}],note:"Other attributes, like `class`, are passed to the outer `<div>`, which stacks blocks with a gap and inherits its text size and color."},{name:`Snippets`,description:"Each snippet replaces how one kind of element renders. It receives `{ token, children }`: the marked token, whose type is listed below, and a snippet that renders the element's content. Link and image URLs in tokens are already cleaned.",rows:[[`blockquote`,`Blockquote`,`> quotes`],[`br`,`Br`,`Line breaks`],[`code`,`Code`,`Fenced and indented code blocks`],[`codespan`,`Codespan`,"`inline code`"],[`del`,`Del`,`~~strikethrough~~`],[`em`,`Em`,`*emphasis*`],[`heading`,`Heading`,`# headings, with depth 1 to 6`],[`hr`,`Hr`,`--- rules`],[`html`,`HTML | Tokens.Tag`,`Raw HTML, shown as text by default`],[`image`,`Image`,`![alt](url) images`],[`link`,`Link`,`[text](url) links and bare URLs`],[`list`,`List`,`Ordered and unordered lists`],[`listItem`,`ListItem`,`List items, including tasks`],[`paragraph`,`Paragraph`,`Paragraphs`],[`strong`,`Strong`,`**strong** text`],[`table`,`Table`,`Tables; children renders the head and body`],[`tableCell`,`TableCell`,`Header and body cells, with align`],[`text`,`Text`,`Plain text`]].map(([e,t,n])=>({name:e,type:`Tokens.${t}`,description:n}))}]};export{m as n,h as t};