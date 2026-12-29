import{n as e}from"./BLXQ4ufn.js";import{C as t,Et as n,H as r,L as i,P as a,Q as o,Tt as s,a as c,bt as l,et as u,gt as d,i as f,j as p,n as m,nt as h,rt as g,t as _,tt as v,u as y,ut as b,yt as x,z as S}from"./ItJrAwJh.js";import{C,n as w}from"./axD4XGDC.js";import{t as T}from"./D41c2olC.js";var E={xs:`[--inset:--spacing(3)] [&>summary]:min-h-8 [&>summary]:py-1 [&>summary]:text-xs`,sm:`[--inset:--spacing(4)] [&>summary]:min-h-10 [&>summary]:py-1.5 [&>summary]:text-sm`,md:`[--inset:--spacing(4)] [&>summary]:min-h-12 [&>summary]:py-1.5 [&>summary]:text-sm`,lg:`[--inset:--spacing(5)] [&>summary]:min-h-14 [&>summary]:py-1.5 [&>summary]:text-base`,xl:`[--inset:--spacing(6)] [&>summary]:min-h-16 [&>summary]:py-1.5 [&>summary]:text-lg`},D=new Set([`$$slots`,`$$events`,`$$legacy`,`open`,`summary`,`children`,`el`,`class`,`size`]),O=S(`<details><summary class="flex cursor-pointer list-none items-center gap-4 px-(--inset) font-medium select-none hover:bg-m3-on-surface/8 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current [&amp;::-webkit-details-marker]:hidden svelte-xv5mhi"><span class="flex flex-1 items-center gap-2"><!></span> <!></summary> <div class="px-(--inset) pt-1 pb-4"><!></div></details>`);function k(e,t){l(t,!0);let r=_(t,`open`,15,!1),a=_(t,`el`,15),s=_(t,`size`,3,`md`),u=m(t,D);var d=O();y(d,e=>({class:e,...u}),[()=>C(E[s()],t.class)],void 0,void 0,`svelte-xv5mhi`);var h=o(d),g=o(h),b=o(g);p(b,()=>t.summary),n(g);var S=v(g,2);T(S,{"aria-hidden":`true`,class:`size-[1.5em] shrink-0 text-m3-on-surface-variant motion-safe:transition-transform`}),n(h);var w=v(h,2),k=o(w);p(k,()=>t.children),n(w),n(d),c(d,e=>a(e),()=>a()),f(`open`,`toggle`,d,r,r),i(e,d),x()}var A=S(`<p class="text-sm"> </p>`),j=S(`<div class="w-full max-w-md divide-y divide-m3-outline-variant border-y border-m3-outline-variant"></div>`),M=S(`<p class="text-sm"> </p>`),N=S(`<div class="flex w-full max-w-md flex-col gap-3"><div class="flex gap-2"><!> <!></div> <div></div></div>`),P=e({docs:()=>F}),F={intro:`A disclosure hides content under a summary that people click to show it, like the answer to a question or settings most people don't need. Several disclosures in a row make an accordion. To switch between sections and always show one, use [Tabs](/tabs).`,examples:[{title:`Accordion`,description:"Give disclosures the same `name` and opening one closes the others, so only one is open at a time. Leave `name` out to let any number stay open.",source:`<script lang="ts">
  import { Disclosure } from "#lib/index.js";

  const QUESTIONS = [
    {
      question: "Can I change plans later?",
      answer: "Yes. Changes take effect at the start of your next bill.",
    },
    {
      question: "Do you offer refunds?",
      answer: "Within 30 days of any payment, no questions asked.",
    },
    {
      question: "Who can see my projects?",
      answer: "Only the people you invite, until you share a link.",
    },
  ];
<\/script>

<div
  class="w-full max-w-md divide-y divide-m3-outline-variant border-y border-m3-outline-variant"
>
  {#each QUESTIONS as { question, answer } (question)}
    <Disclosure name="faq">
      {#snippet summary()}{question}{/snippet}
      <p class="text-sm">{answer}</p>
    </Disclosure>
  {/each}
</div>
`,component:function(e){let o=[{question:`Can I change plans later?`,answer:`Yes. Changes take effect at the start of your next bill.`},{question:`Do you offer refunds?`,answer:`Within 30 days of any payment, no questions asked.`},{question:`Who can see my projects?`,answer:`Only the people you invite, until you share a link.`}];var c=j();t(c,21,()=>o,({question:e,answer:t})=>e,(e,t)=>{let n=()=>g(t).question,o=()=>g(t).answer;k(e,{name:`faq`,summary:e=>{s();var t=r();b(()=>a(t,n())),i(e,t)},children:(e,t)=>{var n=A(),r=u(n,!0);b(()=>a(r,o())),i(e,n)},$$slots:{summary:!0,default:!0}})}),n(c),i(e,c)}},{title:`Expand all`,description:"Bind `open` to open or close disclosures from code, like with buttons that expand or collapse them all.",source:`<script lang="ts">
  import { Button, Disclosure } from "#lib/index.js";

  const STEPS = [
    { title: "Install", details: "Add the package with your package manager." },
    { title: "Configure", details: "Import the theme after Tailwind." },
    { title: "Use", details: "Import a component and render it." },
  ];

  let open = $state(STEPS.map(() => false));
<\/script>

<div class="flex w-full max-w-md flex-col gap-3">
  <div class="flex gap-2">
    <Button disabled={open.every(Boolean)} onclick={() => open.fill(true)}>
      Expand all
    </Button>
    <Button disabled={!open.some(Boolean)} onclick={() => open.fill(false)}>
      Collapse all
    </Button>
  </div>
  <div>
    {#each STEPS as step, i (step.title)}
      <Disclosure bind:open={open[i]}>
        {#snippet summary()}{step.title}{/snippet}
        <p class="text-sm">{step.details}</p>
      </Disclosure>
    {/each}
  </div>
</div>
`,component:function(e){let c=[{title:`Install`,details:`Add the package with your package manager.`},{title:`Configure`,details:`Import the theme after Tailwind.`},{title:`Use`,details:`Import a component and render it.`}],l=h(c.map(()=>!1));var f=N(),p=o(f),m=o(p);{let e=d(()=>l.every(Boolean));w(m,{get disabled(){return g(e)},onclick:()=>l.fill(!0),children:(e,t)=>{s();var n=r(`Expand all`);i(e,n)},$$slots:{default:!0}})}var _=v(m,2);{let e=d(()=>!l.some(Boolean));w(_,{get disabled(){return g(e)},onclick:()=>l.fill(!1),children:(e,t)=>{s();var n=r(`Collapse all`);i(e,n)},$$slots:{default:!0}})}n(p);var y=v(p,2);t(y,23,()=>c,e=>e.title,(e,t,n)=>{k(e,{get open(){return l[g(n)]},set open(e){l[g(n)]=e},summary:e=>{s();var n=r();b(()=>a(n,g(t).title)),i(e,n)},children:(e,n)=>{var r=M(),o=u(r,!0);b(()=>a(o,g(t).details)),i(e,r)},$$slots:{summary:!0,default:!0}})}),n(y),n(f),i(e,f)}}],accessibility:["Disclosure is a native `<details>` and `<summary>`, so the summary is a button that says whether it's expanded, and Enter and Space open and close it.",`In browsers that support it, find in page searches the hidden content too and opens the disclosure that holds a match.`,`Keep the summary short and put interactive content, like links and buttons, in the content instead.`,`Opening and closing animate in browsers that can, unless someone has asked for reduced motion.`],api:[{rows:[{name:`summary`,type:`Snippet`,description:`What's always shown, and what people click to open it.`},{name:`children`,type:`Snippet`,description:`The content that opens and closes.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the content is shown.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:`The summary fills at least a row of this size, and grows when its text wraps.`},{name:`el`,type:`HTMLDetailsElement`,description:"Bindable. The `<details>`."}],note:"Every other attribute, event handler and attachment passes through to the `<details>`, including `name` and `class`."}]};export{P as n,k as r,F as t};