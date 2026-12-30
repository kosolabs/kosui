import{n as e}from"./BLXQ4ufn.js";import{C,Dt as m,Et as r,H as f,L as l,P,Q as s,_t as c,a,bt as y,et as d,i,j,n,nt as h,rt as g,t,tt as v,u,ut as b,xt as x,z as S}from"./BfAz6tnD.js";import{C as _,n as w}from"./gkDgEVcP.js";import{t as T}from"./iN8hpBp8.js";var E={xs:`[--inset:--spacing(3)] [&>summary]:min-h-8 [&>summary]:py-1 [&>summary]:text-xs`,sm:`[--inset:--spacing(4)] [&>summary]:min-h-10 [&>summary]:py-1.5 [&>summary]:text-sm`,md:`[--inset:--spacing(4)] [&>summary]:min-h-12 [&>summary]:py-1.5 [&>summary]:text-sm`,lg:`[--inset:--spacing(5)] [&>summary]:min-h-14 [&>summary]:py-1.5 [&>summary]:text-base`,xl:`[--inset:--spacing(6)] [&>summary]:min-h-16 [&>summary]:py-1.5 [&>summary]:text-lg`},D=new Set([`$$slots`,`$$events`,`$$legacy`,`open`,`summary`,`children`,`el`,`class`,`size`]),O=S(`<details><summary class="flex cursor-pointer list-none items-center gap-4 px-(--inset) font-medium select-none hover:bg-m3-on-surface/8 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current [&amp;::-webkit-details-marker]:hidden svelte-xv5mhi"><span class="flex flex-1 items-center gap-2"><!></span> <!></summary> <div class="px-(--inset) pt-1 pb-4"><!></div></details>`);function k(e,C){x(C,!0);let r=t(C,`open`,15,!1),f=t(C,`el`,15),P=t(C,`size`,3,`md`),c=n(C,D);var d=O();u(d,e=>({class:e,...c}),[()=>_(E[P()],C.class)],void 0,void 0,`svelte-xv5mhi`);var h=s(d),g=s(h),b=s(g);j(b,()=>C.summary),m(g);var S=v(g,2);T(S,{"aria-hidden":`true`,class:`size-[1.5em] shrink-0 text-m3-on-surface-variant motion-safe:transition-transform`}),m(h);var w=v(h,2),k=s(w);j(k,()=>C.children),m(w),m(d),a(d,e=>f(e),()=>f()),i(`open`,`toggle`,d,r,r),l(e,d),y()}var A=S(`<p class="text-sm"> </p>`),p=S(`<div class="w-full max-w-md divide-y divide-m3-outline-variant border-y border-m3-outline-variant"></div>`),M=S(`<p class="text-sm"> </p>`),N=S(`<div class="flex w-full max-w-md flex-col gap-3"><div class="flex gap-2"><!> <!></div> <div></div></div>`),o=e({docs:()=>F}),F={intro:`A disclosure hides content under a summary that people click to show it, like the answer to a question or settings most people don't need. Several disclosures in a row make an accordion. To switch between sections and always show one, use [Tabs](/tabs).`,examples:[{title:`Accordion`,description:"Give disclosures the same `name` and opening one closes the others, so only one is open at a time. Leave `name` out to let any number stay open.",source:`<script lang="ts">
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
`,component:function(e){let s=[{question:`Can I change plans later?`,answer:`Yes. Changes take effect at the start of your next bill.`},{question:`Do you offer refunds?`,answer:`Within 30 days of any payment, no questions asked.`},{question:`Who can see my projects?`,answer:`Only the people you invite, until you share a link.`}];var c=p();C(c,21,()=>s,({question:e,answer:C})=>e,(e,C)=>{k(e,{name:`faq`,summary:e=>{r();var m=f();b(()=>P(m,g(C).question)),l(e,m)},children:(e,m)=>{var r=A(),f=d(r,!0);b(()=>P(f,g(C).answer)),l(e,r)},$$slots:{summary:!0,default:!0}})}),m(c),l(e,c)}},{title:`Expand all`,description:"Bind `open` to open or close disclosures from code, like with buttons that expand or collapse them all.",source:`<script lang="ts">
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
`,component:function(e){let a=[{title:`Install`,details:`Add the package with your package manager.`},{title:`Configure`,details:`Import the theme after Tailwind.`},{title:`Use`,details:`Import a component and render it.`}],y=h(a.map(()=>!1));var i=N(),j=s(i),n=s(j);{let e=c(()=>y.every(Boolean));w(n,{get disabled(){return g(e)},onclick:()=>y.fill(!0),children:(e,C)=>{r();var m=f(`Expand all`);l(e,m)},$$slots:{default:!0}})}var t=v(n,2);{let e=c(()=>!y.some(Boolean));w(t,{get disabled(){return g(e)},onclick:()=>y.fill(!1),children:(e,C)=>{r();var m=f(`Collapse all`);l(e,m)},$$slots:{default:!0}})}m(j);var u=v(j,2);C(u,23,()=>a,e=>e.title,(e,C,m)=>{k(e,{get open(){return y[g(m)]},set open(e){y[g(m)]=e},summary:e=>{r();var m=f();b(()=>P(m,g(C).title)),l(e,m)},children:(e,m)=>{var r=M(),f=d(r,!0);b(()=>P(f,g(C).details)),l(e,r)},$$slots:{summary:!0,default:!0}})}),m(u),m(i),l(e,i)}}],accessibility:["Disclosure is a native `<details>` and `<summary>`, so the summary is a button that says whether it's expanded, and Enter and Space open and close it.",`In browsers that support it, find in page searches the hidden content too and opens the disclosure that holds a match.`,`Keep the summary short and put interactive content, like links and buttons, in the content instead.`,`Opening and closing animate in browsers that can, unless someone has asked for reduced motion.`],api:[{rows:[{name:`summary`,type:`Snippet`,description:`What's always shown, and what people click to open it.`},{name:`children`,type:`Snippet`,description:`The content that opens and closes.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the content is shown.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:`The summary fills at least a row of this size, and grows when its text wraps.`},{name:`el`,type:`HTMLDetailsElement`,description:"Bindable. The `<details>`."}],note:"Every other attribute, event handler and attachment passes through to the `<details>`, including `name` and `class`."}]};export{o as n,k as r,F as t};