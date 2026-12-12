import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as r,F as i,M as a,R as o,Tt as s,U as c,a as l,bt as u,d,dt as f,gt as p,i as m,it as h,n as g,nt as _,rt as v,t as y,tt as b,w as x,yt as S}from"./CC0BzYSy.js";import{b as C,n as w}from"./R0SF3KNx.js";import{t as T}from"./1a9wZES0.js";var E={xs:`[--inset:--spacing(3)] [&>summary]:min-h-8 [&>summary]:py-1 [&>summary]:text-xs`,sm:`[--inset:--spacing(4)] [&>summary]:min-h-10 [&>summary]:py-1.5 [&>summary]:text-sm`,md:`[--inset:--spacing(4)] [&>summary]:min-h-12 [&>summary]:py-1.5 [&>summary]:text-sm`,lg:`[--inset:--spacing(5)] [&>summary]:min-h-14 [&>summary]:py-1.5 [&>summary]:text-base`,xl:`[--inset:--spacing(6)] [&>summary]:min-h-16 [&>summary]:py-1.5 [&>summary]:text-lg`},D=new Set([`$$slots`,`$$events`,`$$legacy`,`open`,`summary`,`children`,`el`,`class`,`size`]),O=n(`<details><summary class="flex cursor-pointer list-none items-center gap-4 px-(--inset) font-medium select-none hover:bg-m3-on-surface/8 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current [&amp;::-webkit-details-marker]:hidden svelte-xv5mhi"><span class="flex flex-1 items-center gap-2"><!></span> <!></summary> <div class="px-(--inset) pt-1 pb-4"><!></div></details>`);function k(e,n){u(n,!0);let i=y(n,`open`,15,!1),s=y(n,`el`,15),c=y(n,`size`,3,`md`),f=g(n,D);var p=O();d(p,e=>({class:e,...f}),[()=>C(E[c()],n.class)],void 0,void 0,`svelte-xv5mhi`);var h=t(p),v=t(h),b=t(v);a(b,()=>n.summary),r(v);var x=_(v,2);T(x,{"aria-hidden":`true`,class:`size-[1.5em] shrink-0 text-m3-on-surface-variant motion-safe:transition-transform`}),r(h);var w=_(h,2),k=t(w);a(k,()=>n.children),r(w),r(p),l(p,e=>s(e),()=>s()),m(`open`,`toggle`,p,i,i),o(e,p),S()}var A=n(`<p class="text-sm"> </p>`),j=n(`<div class="w-full max-w-md divide-y divide-m3-outline-variant border-y border-m3-outline-variant"></div>`);function M(e){let t=[{question:`Can I change plans later?`,answer:`Yes. Changes take effect at the start of your next bill.`},{question:`Do you offer refunds?`,answer:`Within 30 days of any payment, no questions asked.`},{question:`Who can see my projects?`,answer:`Only the people you invite, until you share a link.`}];var n=j();x(n,21,()=>t,({question:e,answer:t})=>e,(e,t)=>{let n=()=>h(t).question,r=()=>h(t).answer;k(e,{name:`faq`,summary:e=>{s();var t=c();f(()=>i(t,n())),o(e,t)},children:(e,t)=>{var n=A(),a=b(n,!0);f(()=>i(a,r())),o(e,n)},$$slots:{summary:!0,default:!0}})}),r(n),o(e,n)}var N=n(`<p class="text-sm"> </p>`),P=n(`<div class="flex w-full max-w-md flex-col gap-3"><div class="flex gap-2"><!> <!></div> <div></div></div>`);function F(e){let n=[{title:`Install`,details:`Add the package with your package manager.`},{title:`Configure`,details:`Import the theme after Tailwind.`},{title:`Use`,details:`Import a component and render it.`}],a=v(n.map(()=>!1));var l=P(),u=t(l),d=t(u);{let e=p(()=>a.every(Boolean));w(d,{get disabled(){return h(e)},onclick:()=>a.fill(!0),children:(e,t)=>{s();var n=c(`Expand all`);o(e,n)},$$slots:{default:!0}})}var m=_(d,2);{let e=p(()=>!a.some(Boolean));w(m,{get disabled(){return h(e)},onclick:()=>a.fill(!1),children:(e,t)=>{s();var n=c(`Collapse all`);o(e,n)},$$slots:{default:!0}})}r(u);var g=_(u,2);x(g,23,()=>n,e=>e.title,(e,t,n)=>{k(e,{get open(){return a[h(n)]},set open(e){a[h(n)]=e},summary:e=>{s();var n=c();f(()=>i(n,h(t).title)),o(e,n)},children:(e,n)=>{var r=N(),a=b(r,!0);f(()=>i(a,h(t).details)),o(e,r)},$$slots:{summary:!0,default:!0}})}),r(g),r(l),o(e,l)}var I=`<script lang="ts">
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
`,L=`<script lang="ts">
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
`,R=e({docs:()=>z}),z={intro:`A disclosure hides content under a summary that people click to show it, like the answer to a question or settings most people don't need. Several disclosures in a row make an accordion. To switch between sections and always show one, use [Tabs](/tabs).`,examples:[{title:`Accordion`,description:"Give disclosures the same `name` and opening one closes the others, so only one is open at a time. Leave `name` out to let any number stay open.",source:I,component:M},{title:`Expand all`,description:"Bind `open` to open or close disclosures from code, like with buttons that expand or collapse them all.",source:L,component:F}],accessibility:["Disclosure is a native `<details>` and `<summary>`, so the summary is a button that says whether it's expanded, and Enter and Space open and close it.",`In browsers that support it, find in page searches the hidden content too and opens the disclosure that holds a match.`,`Keep the summary short and put interactive content, like links and buttons, in the content instead.`,`Opening and closing animate in browsers that can, unless someone has asked for reduced motion.`],api:[{rows:[{name:`summary`,type:`Snippet`,description:`What's always shown, and what people click to open it.`},{name:`children`,type:`Snippet`,description:`The content that opens and closes.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the content is shown.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:`The summary fills at least a row of this size, and grows when its text wraps.`},{name:`el`,type:`HTMLDetailsElement`,description:"Bindable. The `<details>`."}],note:"Every other attribute, event handler and attachment passes through to the `<details>`, including `name` and `class`."}]};export{R as n,k as r,z as t};