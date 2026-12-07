import{n as e}from"./XKyaHtl9.js";import{E as t,F as n,K as r,M as i,Q as a,St as o,U as s,V as c,a as l,bt as u,ct as d,d as f,i as p,lt as m,mt as h,n as g,ot as _,rt as v,t as y,ut as b,xt as x,yt as S}from"./DE1w6tlj.js";import{b as C,n as w}from"./CRQpPrUW.js";import{t as T}from"./BCuhAkdj.js";var E={xs:`[--inset:--spacing(3)] [&>summary]:min-h-7 [&>summary]:py-1 [&>summary]:text-xs`,sm:`[--inset:--spacing(4)] [&>summary]:min-h-9 [&>summary]:py-1.5 [&>summary]:text-sm`,md:`[--inset:--spacing(4)] [&>summary]:min-h-11 [&>summary]:py-1.5 [&>summary]:text-sm`,lg:`[--inset:--spacing(5)] [&>summary]:min-h-13 [&>summary]:py-1.5 [&>summary]:text-base`,xl:`[--inset:--spacing(6)] [&>summary]:min-h-15 [&>summary]:py-1.5 [&>summary]:text-lg`},D=new Set([`$$slots`,`$$events`,`$$legacy`,`open`,`summary`,`children`,`el`,`class`,`size`]),O=s(`<details><summary class="flex cursor-pointer list-none items-center gap-4 px-(--inset) font-medium select-none hover:bg-m3-on-surface/8 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current [&amp;::-webkit-details-marker]:hidden svelte-xv5mhi"><span class="flex flex-1 items-center gap-2"><!></span> <!></summary> <div class="px-(--inset) pt-1 pb-4"><!></div></details>`);function k(e,t){u(t,!0);let n=y(t,`open`,15,!1),r=y(t,`el`,15),a=y(t,`size`,3,`md`),s=g(t,D);var d=O();f(d,e=>({class:e,...s}),[()=>C(E[a()],t.class)],void 0,void 0,`svelte-xv5mhi`);var h=_(d),v=_(h),b=_(v);i(b,()=>t.summary),o(v);var x=m(v,2);T(x,{"aria-hidden":`true`,class:`size-[1.5em] shrink-0 text-m3-on-surface-variant motion-safe:transition-transform`}),o(h);var w=m(h,2),k=_(w);i(k,()=>t.children),o(w),o(d),l(d,e=>r(e),()=>r()),p(`open`,`toggle`,d,n,n),c(e,d),S()}var A=s(`<p class="text-sm"> </p>`),j=s(`<div class="w-full max-w-md divide-y divide-m3-outline-variant border-y border-m3-outline-variant"></div>`);function M(e){let i=[{question:`Can I change plans later?`,answer:`Yes. Changes take effect at the start of your next bill.`},{question:`Do you offer refunds?`,answer:`Within 30 days of any payment, no questions asked.`},{question:`Who can see my projects?`,answer:`Only the people you invite, until you share a link.`}];var s=j();t(s,21,()=>i,({question:e,answer:t})=>e,(e,t)=>{let i=()=>a(t).question,o=()=>a(t).answer;k(e,{name:`faq`,summary:e=>{x();var t=r();v(()=>n(t,i())),c(e,t)},children:(e,t)=>{var r=A(),i=d(r,!0);v(()=>n(i,o())),c(e,r)},$$slots:{summary:!0,default:!0}})}),o(s),c(e,s)}var N=s(`<p class="text-sm"> </p>`),P=s(`<div class="flex w-full max-w-md flex-col gap-3"><div class="flex gap-2"><!> <!></div> <div></div></div>`);function F(e){let i=[{title:`Install`,details:`Add the package with your package manager.`},{title:`Configure`,details:`Import the theme after Tailwind.`},{title:`Use`,details:`Import a component and render it.`}],s=b(i.map(()=>!1));var l=P(),u=_(l),f=_(u);{let e=h(()=>s.every(Boolean));w(f,{get disabled(){return a(e)},onclick:()=>s.fill(!0),children:(e,t)=>{x();var n=r(`Expand all`);c(e,n)},$$slots:{default:!0}})}var p=m(f,2);{let e=h(()=>!s.some(Boolean));w(p,{get disabled(){return a(e)},onclick:()=>s.fill(!1),children:(e,t)=>{x();var n=r(`Collapse all`);c(e,n)},$$slots:{default:!0}})}o(u);var g=m(u,2);t(g,23,()=>i,e=>e.title,(e,t,i)=>{k(e,{get open(){return s[a(i)]},set open(e){s[a(i)]=e},summary:e=>{x();var i=r();v(()=>n(i,a(t).title)),c(e,i)},children:(e,r)=>{var i=N(),o=d(i,!0);v(()=>n(o,a(t).details)),c(e,i)},$$slots:{summary:!0,default:!0}})}),o(g),o(l),c(e,l)}var I=`<script lang="ts">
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