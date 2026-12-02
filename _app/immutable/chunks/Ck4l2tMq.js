import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,P as i,T as a,Z as o,a as s,at as c,bt as l,ct as u,d,i as f,j as p,lt as m,n as h,nt as g,pt as _,st as v,t as y,vt as b,xt as x,yt as S}from"./CLlS_O9K.js";import{n as C,y as w}from"./C5FeLgoE.js";import{t as T}from"./BNAKKmr3.js";var E={xs:`[--inset:--spacing(3)] [&>summary]:min-h-7 [&>summary]:py-1 [&>summary]:text-xs`,sm:`[--inset:--spacing(4)] [&>summary]:min-h-9 [&>summary]:py-1.5 [&>summary]:text-sm`,md:`[--inset:--spacing(4)] [&>summary]:min-h-11 [&>summary]:py-1.5 [&>summary]:text-sm`,lg:`[--inset:--spacing(5)] [&>summary]:min-h-13 [&>summary]:py-1.5 [&>summary]:text-base`,xl:`[--inset:--spacing(6)] [&>summary]:min-h-15 [&>summary]:py-1.5 [&>summary]:text-lg`},D=new Set([`$$slots`,`$$events`,`$$legacy`,`open`,`summary`,`children`,`el`,`class`,`size`]),O=r(`<details><summary class="flex cursor-pointer list-none items-center gap-4 px-(--inset) font-medium select-none hover:bg-m3-on-surface/8 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current [&amp;::-webkit-details-marker]:hidden svelte-xv5mhi"><span class="flex flex-1 items-center gap-2"><!></span> <!></summary> <div class="px-(--inset) pt-1 pb-4"><!></div></details>`);function k(e,n){S(n,!0);let r=y(n,`open`,15,!1),i=y(n,`el`,15),a=y(n,`size`,3,`md`),o=h(n,D);var l=O();d(l,e=>({class:e,...o}),[()=>w(E[a()],n.class)],void 0,void 0,`svelte-xv5mhi`);var m=c(l),g=c(m),_=c(g);p(_,()=>n.summary),x(g);var v=u(g,2);T(v,{"aria-hidden":`true`,class:`size-[1.5em] shrink-0 text-m3-on-surface-variant motion-safe:transition-transform`}),x(m);var C=u(m,2),k=c(C);p(k,()=>n.children),x(C),x(l),s(l,e=>i(e),()=>i()),f(`open`,`toggle`,l,r,r),t(e,l),b()}var A=r(`<p class="text-sm"> </p>`),j=r(`<div class="w-full max-w-md divide-y divide-m3-outline-variant border-y border-m3-outline-variant"></div>`);function M(e){let r=[{question:`Can I change plans later?`,answer:`Yes. Changes take effect at the start of your next bill.`},{question:`Do you offer refunds?`,answer:`Within 30 days of any payment, no questions asked.`},{question:`Who can see my projects?`,answer:`Only the people you invite, until you share a link.`}];var s=j();a(s,21,()=>r,({question:e,answer:t})=>e,(e,r)=>{let a=()=>o(r).question,s=()=>o(r).answer;k(e,{name:`faq`,summary:e=>{l();var r=n();g(()=>i(r,a())),t(e,r)},children:(e,n)=>{var r=A(),a=v(r,!0);g(()=>i(a,s())),t(e,r)},$$slots:{summary:!0,default:!0}})}),x(s),t(e,s)}var N=r(`<p class="text-sm"> </p>`),P=r(`<div class="flex w-full max-w-md flex-col gap-3"><div class="flex gap-2"><!> <!></div> <div></div></div>`);function F(e){let r=[{title:`Install`,details:`Add the package with your package manager.`},{title:`Configure`,details:`Import the theme after Tailwind.`},{title:`Use`,details:`Import a component and render it.`}],s=m(r.map(()=>!1));var d=P(),f=c(d),p=c(f);{let e=_(()=>s.every(Boolean));C(p,{get disabled(){return o(e)},onclick:()=>s.fill(!0),children:(e,r)=>{l();var i=n(`Expand all`);t(e,i)},$$slots:{default:!0}})}var h=u(p,2);{let e=_(()=>!s.some(Boolean));C(h,{get disabled(){return o(e)},onclick:()=>s.fill(!1),children:(e,r)=>{l();var i=n(`Collapse all`);t(e,i)},$$slots:{default:!0}})}x(f);var y=u(f,2);a(y,23,()=>r,e=>e.title,(e,r,a)=>{k(e,{get open(){return s[o(a)]},set open(e){s[o(a)]=e},summary:e=>{l();var a=n();g(()=>i(a,o(r).title)),t(e,a)},children:(e,n)=>{var a=N(),s=v(a,!0);g(()=>i(s,o(r).details)),t(e,a)},$$slots:{summary:!0,default:!0}})}),x(y),x(d),t(e,d)}var I=`<script lang="ts">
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