import{n as e}from"./BLXQ4ufn.js";import{$ as y,A,C,Et as h,I as d,N,R as s,Tt as c,V as l,Z as x,a,bt as f,et as p,gt as m,i,lt as g,n,nt as v,t,tt as b,u,yt as S}from"./5qOUCoW0.js";import{C as r,n as w}from"./CDzUtwvK.js";import{t as T}from"./GfCbkm0W.js";var E={xs:`[--inset:--spacing(3)] [&>summary]:min-h-8 [&>summary]:py-1 [&>summary]:text-xs`,sm:`[--inset:--spacing(4)] [&>summary]:min-h-10 [&>summary]:py-1.5 [&>summary]:text-sm`,md:`[--inset:--spacing(4)] [&>summary]:min-h-12 [&>summary]:py-1.5 [&>summary]:text-sm`,lg:`[--inset:--spacing(5)] [&>summary]:min-h-14 [&>summary]:py-1.5 [&>summary]:text-base`,xl:`[--inset:--spacing(6)] [&>summary]:min-h-16 [&>summary]:py-1.5 [&>summary]:text-lg`},D=new Set([`$$slots`,`$$events`,`$$legacy`,`open`,`summary`,`children`,`el`,`class`,`size`]),O=s(`<details><summary class="flex cursor-pointer list-none items-center gap-4 px-(--inset) font-medium select-none hover:bg-m3-on-surface/8 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current [&amp;::-webkit-details-marker]:hidden svelte-xv5mhi"><span class="flex flex-1 items-center gap-2"><!></span> <!></summary> <div class="px-(--inset) pt-1 pb-4"><!></div></details>`);function k(e,y){f(y,!0);let C=t(y,`open`,15,!1),N=t(y,`el`,15),s=t(y,`size`,3,`md`),c=n(y,D);var l=O();u(l,e=>({class:e,...c}),[()=>r(E[s()],y.class)],void 0,void 0,`svelte-xv5mhi`);var m=x(l),g=x(m),v=x(g);A(v,()=>y.summary),h(g);var b=p(g,2);T(b,{"aria-hidden":`true`,class:`size-[1.5em] shrink-0 text-m3-on-surface-variant motion-safe:transition-transform`}),h(m);var w=p(m,2),k=x(w);A(k,()=>y.children),h(w),h(l),a(l,e=>N(e),()=>N()),i(`open`,`toggle`,l,C,C),d(e,l),S()}var _=s(`<p class="text-sm"> </p>`),j=s(`<div class="w-full max-w-md divide-y divide-m3-outline-variant border-y border-m3-outline-variant"></div>`),M=s(`<p class="text-sm"> </p>`),o=s(`<div class="flex w-full max-w-md flex-col gap-3"><div class="flex gap-2"><!> <!></div> <div></div></div>`),P=e({docs:()=>F}),F={intro:`A disclosure hides content under a summary that people click to show it, like the answer to a question or settings most people don't need. Several disclosures in a row make an accordion. To switch between sections and always show one, use [Tabs](/tabs).`,examples:[{title:`Accordion`,description:"Give disclosures the same `name` and opening one closes the others, so only one is open at a time. Leave `name` out to let any number stay open.",source:`<script lang="ts">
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
`,component:function(e){let A=[{question:`Can I change plans later?`,answer:`Yes. Changes take effect at the start of your next bill.`},{question:`Do you offer refunds?`,answer:`Within 30 days of any payment, no questions asked.`},{question:`Who can see my projects?`,answer:`Only the people you invite, until you share a link.`}];var s=j();C(s,21,()=>A,({question:e,answer:y})=>e,(e,A)=>{k(e,{name:`faq`,summary:e=>{c();var y=l();g(()=>N(y,v(A).question)),d(e,y)},children:(e,C)=>{var h=_(),s=y(h,!0);g(()=>N(s,v(A).answer)),d(e,h)},$$slots:{summary:!0,default:!0}})}),h(s),d(e,s)}},{title:`Expand all`,description:"Bind `open` to open or close disclosures from code, like with buttons that expand or collapse them all.",source:`<script lang="ts">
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
`,component:function(e){let A=[{title:`Install`,details:`Add the package with your package manager.`},{title:`Configure`,details:`Import the theme after Tailwind.`},{title:`Use`,details:`Import a component and render it.`}],s=b(A.map(()=>!1));var a=o(),f=x(a),i=x(f);{let e=m(()=>s.every(Boolean));w(i,{get disabled(){return v(e)},onclick:()=>s.fill(!0),children:(e,y)=>{c();var A=l(`Expand all`);d(e,A)},$$slots:{default:!0}})}var n=p(i,2);{let e=m(()=>!s.some(Boolean));w(n,{get disabled(){return v(e)},onclick:()=>s.fill(!1),children:(e,y)=>{c();var A=l(`Collapse all`);d(e,A)},$$slots:{default:!0}})}h(f);var t=p(f,2);C(t,23,()=>A,e=>e.title,(e,A,C)=>{k(e,{get open(){return s[v(C)]},set open(e){s[v(C)]=e},summary:e=>{c();var y=l();g(()=>N(y,v(A).title)),d(e,y)},children:(e,C)=>{var h=M(),s=y(h,!0);g(()=>N(s,v(A).details)),d(e,h)},$$slots:{summary:!0,default:!0}})}),h(t),h(a),d(e,a)}}],accessibility:["Disclosure is a native `<details>` and `<summary>`, so the summary is a button that says whether it's expanded, and Enter and Space open and close it.",`In browsers that support it, find in page searches the hidden content too and opens the disclosure that holds a match.`,`Keep the summary short and put interactive content, like links and buttons, in the content instead.`,`Opening and closing animate in browsers that can, unless someone has asked for reduced motion.`],api:[{rows:[{name:`summary`,type:`Snippet`,description:`What's always shown, and what people click to open it.`},{name:`children`,type:`Snippet`,description:`The content that opens and closes.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the content is shown.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:`The summary fills at least a row of this size, and grows when its text wraps.`},{name:`el`,type:`HTMLDetailsElement`,description:"Bindable. The `<details>`."}],note:"Every other attribute, event handler and attachment passes through to the `<details>`, including `name` and `class`."}]};export{P as n,k as r,F as t};