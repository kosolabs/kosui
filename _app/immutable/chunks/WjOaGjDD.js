const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./39Hgp496.js","./Dl55rvLZ.js","./rIRjWx2-.js","./BjavfLKN.js","./C2GDXz9v.js","./Dz1awmMm.js","./CzwjFa9w.js","./Dq5Bh__8.js","./Dh5YdBIP.js","./BuEffVoM.js","./DSeoZG8e.js","./CprRibLF.js","./DnbHlA89.js","./BKXZVs5C.js","./CQsMZLVs.js","./2BG71eGr.js","./asfiTfOe.js","./Tajvzt7p.js","./C5_HIKHN.js","./CrX9rnRe.js","./CN8YZFIc.js","./CPMQszgE.js","./DNxoSee3.js","./BAANaTxt.js","./pgcknpuz.js","./BNTU06ir.js"])))=>i.map(i=>d[i]);
import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Ct as w,O,P as a,R as o,S,St as c,dt as l,et as u,g,it as f,j,kt as m,nt as h,tt as d,vt as b,y,z as v}from"./DJf6i8BK.js";import{_,t as x}from"./RPo_I9yO.js";import{t as s}from"./Tajvzt7p.js";import{n as C,r,t as T}from"./7vw1CKoQ.js";var E=n(`<section class="flex max-w-prose flex-col gap-3"><h2 class="text-xl">Project description</h2> <!></section>`),D=n(`<div class="rounded-md bg-white p-3"></div>`),i=n(`<p class="text-m3-error"> </p>`),k=n(`<p>Drawing the diagram…</p>`),A=(e,n)=>{let w=()=>(n?.()).token,O=b(()=>r.highlight(w().text,{language:w().lang})),c=b(()=>f(O).value);var u=p(),g=t(u),j=t(g);S(j,()=>f(c),!0),m(j),m(g);var y=h(g,2),v=d(y,!0);m(u),l(e=>a(v,e),[()=>r.getLanguage(w().lang)?.name]),o(e,u)},p=n(`<div class="flex gap-3 rounded-md bg-m3-surface-container p-3 text-sm"><pre class="min-w-0 flex-1 overflow-x-auto"><code></code></pre> <span class="text-xs text-m3-on-surface-variant"> </span></div>`),M=e({docs:()=>N}),N={intro:`Markdown renders Markdown text, like a comment or a description, as styled HTML. It supports GitHub Flavored Markdown and is safe for content people write: HTML shows as text and only web, email and phone links work.`,examples:[{title:`Content people write`,description:"Raw HTML is shown as text, and links and images with schemes other than http, https, mailto and tel are dropped, so a comment can't run scripts. To allow some HTML, render it in an `html` snippet through a sanitizer like DOMPurify.",source:`<script lang="ts">
  import { Markdown } from "#lib/index.js";

  const comment = \`Thanks! I tried <img src=x onerror="alert('hi')"> and [this link](javascript:alert('hi')).

Here's **bold** text and a [safe link](https://svelte.dev).\`;
<\/script>

<Markdown value={comment} class="max-w-prose" />
`,component:function(e){x(e,{value:`Thanks! I tried <img src=x onerror="alert('hi')"> and [this link](javascript:alert('hi')).

Here's **bold** text and a [safe link](https://svelte.dev).`,class:`max-w-prose`})}},{title:`Changing how elements render`,description:"Each element has a snippet that receives its `token` and its rendered `children`. Here, headings move down two levels so they fit under the section's heading, and links open in a new tab. Use `class` to set the text size.",source:`<script lang="ts">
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
`,component:function(e){var n=E(),w=h(t(n),2);x(w,{value:`# Release notes

This release adds **dark mode**. Read the [announcement](https://svelte.dev/blog).

## Fixes

- Menus close on Tab`,class:`text-sm`,heading:(e,t)=>{let n=()=>(t?.()).children;var w=v(),O=u(w);y(O,()=>`h${Math.min((t?.()).token.depth+2,6)}`,!1,(e,t)=>{g(e,0,`font-medium`);var w=v(),O=u(w);j(O,n),o(t,w)}),o(e,w)},link:(e,t)=>{let n=()=>(t?.()).children;_(e,{get href(){return(t?.()).token.href},target:`_blank`,rel:`noopener noreferrer`,children:(e,t)=>{var w=v(),O=u(w);j(O,n),o(e,w)},$$slots:{default:!0}})},$$slots:{heading:!0,link:!0}}),m(n),o(e,n)}},{title:`Syntax highlighting`,description:"A plugin changes how Markdown is read and rendered. Snippets in its `fences` draw code blocks, by language. This one names the language and colors the code with [highlight.js](https://highlightjs.org), loading only the languages it needs. Import one of its themes for the colors. Other languages show as plain code.",source:`<script lang="ts">
  import {
    Markdown,
    type MarkdownPlugin,
    type MarkdownSnippetProps,
    type MarkdownTokens,
  } from "#lib/index.js";
  import hljs from "highlight.js/lib/core";
  import css from "highlight.js/lib/languages/css";
  import typescript from "highlight.js/lib/languages/typescript";

  hljs.registerLanguage("css", css);
  hljs.registerLanguage("ts", typescript);

  const highlighting: MarkdownPlugin = {
    fences: { css: highlighted, ts: highlighted },
  };

  const value = \`Greet people by **name**:

\\\`\\\`\\\`ts
// Falls back when there's no name
function greet(name?: string) {
  return "Hello, " + (name ?? "you");
}
\\\`\\\`\\\`

\\\`\\\`\\\`css
.greeting {
  color: rebeccapurple;
}
\\\`\\\`\\\`\`;
<\/script>

{#snippet highlighted({ token }: MarkdownSnippetProps<MarkdownTokens["code"]>)}
  {const { value: html } = $derived(
    hljs.highlight(token.text, { language: token.lang }),
  )}
  <div class="flex gap-3 rounded-md bg-m3-surface-container p-3 text-sm">
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- highlight.js escapes the code -->
    <pre class="min-w-0 flex-1 overflow-x-auto"><code>{@html html}</code></pre>
    <span class="text-xs text-m3-on-surface-variant">
      {hljs.getLanguage(token.lang)?.name}
    </span>
  </div>
{/snippet}

<Markdown {value} plugins={[highlighting]} class="w-full max-w-md" />
`,component:function(e,t){w(t,!0),r.registerLanguage(`css`,C),r.registerLanguage(`ts`,T);let n={fences:{css:A,ts:A}};{let t=b(()=>[n]);x(e,{value:`Greet people by **name**:

\`\`\`ts
// Falls back when there's no name
function greet(name?: string) {
  return "Hello, " + (name ?? "you");
}
\`\`\`

\`\`\`css
.greeting {
  color: rebeccapurple;
}
\`\`\``,get plugins(){return f(t)},class:`w-full max-w-md`})}c()}},{title:`Diagrams`,description:"This plugin draws `mermaid` code blocks as diagrams, and loads Mermaid only when there's one to draw. A plugin can also add its own syntax, as in [Markdown Editor](/markdown-editor), which takes the same plugins.",source:`<script lang="ts">
  import {
    Markdown,
    type MarkdownPlugin,
    type MarkdownSnippetProps,
    type MarkdownTokens,
  } from "#lib/index.js";

  const diagrams: MarkdownPlugin = { fences: { mermaid: diagram } };

  async function draw(source: string) {
    const { default: mermaid } = await import("mermaid");
    mermaid.initialize({ startOnLoad: false, theme: "neutral" });
    return mermaid.render(\`diagram-\${crypto.randomUUID()}\`, source);
  }

  const value = \`The build has **three** steps:

\\\`\\\`\\\`mermaid
flowchart LR
  Write --> Test --> Ship
\\\`\\\`\\\`\`;
<\/script>

{#snippet diagram({ token }: MarkdownSnippetProps<MarkdownTokens["code"]>)}
  {#await draw(token.text)}
    <p>Drawing the diagram…</p>
  {:then { svg }}
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- Mermaid sanitizes it -->
    <div class="rounded-md bg-white p-3">{@html svg}</div>
  {:catch error}
    <p class="text-m3-error">This diagram has a mistake: {error.message}</p>
  {/await}
{/snippet}

<Markdown {value} plugins={[diagrams]} class="w-full max-w-md" />
`,component:function(e){let t={fences:{mermaid:(e,t)=>{var w=v(),c=u(w);O(c,()=>n((t?.()).token.text),e=>{var t=k();o(e,t)},(e,t)=>{var n=b(()=>{var{svg:e}=f(t);return{svg:e}}),w=b(()=>f(n).svg),O=D();S(O,()=>f(w),!0),m(O),o(e,O)},(e,t)=>{var n=i(),w=d(n);l(()=>a(w,`This diagram has a mistake: ${f(t).message??``}`)),o(e,n)}),o(e,w)}}};async function n(e){let{default:t}=await s(async()=>{let{default:e}=await import(`./39Hgp496.js`);return{default:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]),import.meta.url);return t.initialize({startOnLoad:!1,theme:`neutral`}),t.render(`diagram-${crypto.randomUUID()}`,e)}{let n=b(()=>[t]);x(e,{value:"The build has **three** steps:\n\n```mermaid\nflowchart LR\n  Write --> Test --> Ship\n```",get plugins(){return f(n)},class:`w-full max-w-md`})}}}],accessibility:[`Markdown renders semantic HTML: headings, lists, tables with header cells, quotes and emphasis keep their meaning for assistive technology.`,"A `#` heading is an `h1`. When Markdown sits inside a page that has its own headings, override `heading` to shift the levels so the outline stays in order.","Images use the text in `![alt text](url)` as their `alt`, so ask writers to describe them.",`Task list checkboxes are disabled: they show whether a task is done but can't be changed.`],api:[{rows:[{name:`value`,type:`string`,description:`The Markdown to render.`},{name:`gfm`,type:`boolean`,default:`true`,description:`GitHub Flavored Markdown: tables, task lists, strikethrough and bare URLs as links.`},{name:`breaks`,type:`boolean`,default:`false`,description:"Turns single line breaks into `<br>`, as in chat apps."},{name:`plugins`,type:`MarkdownPlugin[]`,default:`[]`,description:`Adds syntax and changes how it renders. Later plugins win.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The outer `<div>`."}],note:"Other attributes, like `class`, are passed to the outer `<div>`, which stacks blocks with a gap and inherits its text size and color."},{name:`Snippets`,description:"Each snippet replaces how one kind of element renders. It receives `{ token, children }`: the token, with its `type`, `text` and nested `tokens`, and a snippet that renders the element's content. Link and image URLs in tokens are already cleaned.",rows:[[`blockquote`,`> quotes`],[`br`,`Line breaks`],[`code`,"Fenced and indented code blocks, with `lang`"],[`codespan`,"`inline code`"],[`del`,`~~strikethrough~~`],[`em`,`*emphasis*`],[`heading`,"# headings, with `depth` 1 to 6"],[`hr`,`--- rules`],[`html`,`Raw HTML, shown as text by default`],[`image`,"![alt](url) images, with `href` and `title`; `text` is the alt"],[`link`,"[text](url) links and bare URLs, with `href` and `title`"],[`list`,"Lists, with `ordered` and `start`"],[`listItem`,"List items, with `task` and `checked`"],[`paragraph`,`Paragraphs`],[`strong`,`**strong** text`],[`table`,`Tables; children renders the head and body`],[`tableCell`,"Header and body cells, with `header` and `align`"],[`text`,`Plain text`]].map(([e,t])=>({name:e,type:`MarkdownTokens["${e}"]`,description:t}))},{name:`MarkdownPlugin`,description:"Keep a plugin outside the component that uses it, or in a `const`, so it isn't made again on every change.",rows:[{name:`grammar`,type:`MarkdownExtension`,description:`New syntax, as an extension of [Lezer's Markdown parser](https://github.com/lezer-parser/markdown).`},{name:`nodes`,type:`Record<string, Snippet>`,description:`Renders the grammar's nodes, by name. A node without a snippet renders what's inside it.`},{name:`fences`,type:`Record<string, Snippet>`,description:`Renders fenced code blocks, by language.`},{name:`editor.classes`,type:`Record<string, string>`,description:`In MarkdownEditor, classes for a node's text, by name.`},{name:`editor.lineClasses`,type:`Record<string, string>`,description:`In MarkdownEditor, classes for every line a node is on, by name.`}],note:"`parseMarkdown(value, { plugins })` returns the tokens without rendering them, to look something up in the text."}]};export{M as n,N as t};