import{n as e}from"./BLXQ4ufn.js";import{$ as y,B as n,C,Ct as f,Ot as x,P,R as s,St as c,U as l,a,dt as d,i,it as p,j,kt as h,n as g,nt as _,rt as v,t,tt as b,u,vt as S}from"./DJf6i8BK.js";import{C as r,n as w}from"./_iRIJbyT.js";import{t as T}from"./-z1LCx-F.js";var E={xs:`[--inset:--spacing(3)] [&>summary]:min-h-8 [&>summary]:py-1 [&>summary]:text-xs`,sm:`[--inset:--spacing(4)] [&>summary]:min-h-10 [&>summary]:py-1.5 [&>summary]:text-sm`,md:`[--inset:--spacing(4)] [&>summary]:min-h-12 [&>summary]:py-1.5 [&>summary]:text-sm`,lg:`[--inset:--spacing(5)] [&>summary]:min-h-14 [&>summary]:py-1.5 [&>summary]:text-base`,xl:`[--inset:--spacing(6)] [&>summary]:min-h-16 [&>summary]:py-1.5 [&>summary]:text-lg`},D=new Set([`$$slots`,`$$events`,`$$legacy`,`open`,`summary`,`children`,`el`,`class`,`size`]),O=n(`<details><summary class="flex cursor-pointer list-none items-center gap-4 px-(--inset) font-medium select-none hover:bg-m3-on-surface/8 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current [&amp;::-webkit-details-marker]:hidden svelte-xv5mhi"><span class="flex flex-1 items-center gap-2"><!></span> <!></summary> <div class="px-(--inset) pt-1 pb-4"><!></div></details>`);function k(e,n){f(n,!0);let C=t(n,`open`,15,!1),x=t(n,`el`,15),P=t(n,`size`,3,`md`),l=g(n,D);var d=O();u(d,e=>({class:e,...l}),[()=>r(E[P()],n.class)],void 0,void 0,`svelte-xv5mhi`);var p=y(d),v=y(p),b=y(v);j(b,()=>n.summary),h(v);var S=_(v,2);T(S,{"aria-hidden":`true`,class:`size-[1.5em] shrink-0 text-m3-on-surface-variant motion-safe:transition-transform`}),h(p);var w=_(p,2),k=y(w);j(k,()=>n.children),h(w),h(d),a(d,e=>x(e),()=>x()),i(`open`,`toggle`,d,C,C),s(e,d),c()}var A=n(`<p class="text-sm"> </p>`),m=n(`<div class="w-full max-w-md divide-y divide-m3-outline-variant border-y border-m3-outline-variant"></div>`),M=n(`<p class="text-sm"> </p>`),N=n(`<div class="flex w-full max-w-md flex-col gap-3"><div class="flex gap-2"><!> <!></div> <div></div></div>`),o=e({docs:()=>F}),F={intro:`A disclosure hides content under a summary that people click to show it, like the answer to a question or settings most people don't need. Several disclosures in a row make an accordion. To switch between sections and always show one, use [Tabs](/tabs).`,examples:[{title:`Accordion`,description:"Give disclosures the same `name` and opening one closes the others, so only one is open at a time. Leave `name` out to let any number stay open.",source:`<script lang="ts">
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
`,component:function(e){let y=[{question:`Can I change plans later?`,answer:`Yes. Changes take effect at the start of your next bill.`},{question:`Do you offer refunds?`,answer:`Within 30 days of any payment, no questions asked.`},{question:`Who can see my projects?`,answer:`Only the people you invite, until you share a link.`}];var n=m();C(n,21,()=>y,({question:e,answer:y})=>e,(e,y)=>{k(e,{name:`faq`,summary:e=>{x();var n=l();d(()=>P(n,p(y).question)),s(e,n)},children:(e,n)=>{var C=A(),f=b(C,!0);d(()=>P(f,p(y).answer)),s(e,C)},$$slots:{summary:!0,default:!0}})}),h(n),s(e,n)}},{title:`Expand all`,description:"Bind `open` to open or close disclosures from code, like with buttons that expand or collapse them all.",source:`<script lang="ts">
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
`,component:function(e){let n=[{title:`Install`,details:`Add the package with your package manager.`},{title:`Configure`,details:`Import the theme after Tailwind.`},{title:`Use`,details:`Import a component and render it.`}],f=v(n.map(()=>!1));var c=N(),a=y(c),i=y(a);{let e=S(()=>f.every(Boolean));w(i,{get disabled(){return p(e)},onclick:()=>f.fill(!0),children:(e,y)=>{x();var n=l(`Expand all`);s(e,n)},$$slots:{default:!0}})}var j=_(i,2);{let e=S(()=>!f.some(Boolean));w(j,{get disabled(){return p(e)},onclick:()=>f.fill(!1),children:(e,y)=>{x();var n=l(`Collapse all`);s(e,n)},$$slots:{default:!0}})}h(a);var g=_(a,2);C(g,23,()=>n,e=>e.title,(e,y,n)=>{k(e,{get open(){return f[p(n)]},set open(e){f[p(n)]=e},summary:e=>{x();var n=l();d(()=>P(n,p(y).title)),s(e,n)},children:(e,n)=>{var C=M(),f=b(C,!0);d(()=>P(f,p(y).details)),s(e,C)},$$slots:{summary:!0,default:!0}})}),h(g),h(c),s(e,c)}}],accessibility:["Disclosure is a native `<details>` and `<summary>`, so the summary is a button that says whether it's expanded, and Enter and Space open and close it.",`In browsers that support it, find in page searches the hidden content too and opens the disclosure that holds a match.`,`Keep the summary short and put interactive content, like links and buttons, in the content instead.`,`Opening and closing animate in browsers that can, unless someone has asked for reduced motion.`],api:[{rows:[{name:`summary`,type:`Snippet`,description:`What's always shown, and what people click to open it.`},{name:`children`,type:`Snippet`,description:`The content that opens and closes.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the content is shown.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:`The summary fills at least a row of this size, and grows when its text wraps.`},{name:`el`,type:`HTMLDetailsElement`,description:"Bindable. The `<details>`."}],note:"Every other attribute, event handler and attachment passes through to the `<details>`, including `name` and `class`."}]};export{o as n,k as r,F as t};