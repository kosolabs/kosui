import{n as e}from"./BLXQ4ufn.js";import{Dt as _,Et as m,H as r,L as f,P,Q as o,_t as s,a,bt as l,d,et as u,i,j,n,nt as h,rt as g,t,tt as v,ut as y,w,xt as x,z as S}from"./Cbzvd-rd.js";import{C,n as b}from"./BggvQJ47.js";import{t as T}from"./CPpY5w9N.js";var E={xs:`[--inset:--spacing(3)] [&>summary]:min-h-8 [&>summary]:py-1 [&>summary]:text-xs`,sm:`[--inset:--spacing(4)] [&>summary]:min-h-10 [&>summary]:py-1.5 [&>summary]:text-sm`,md:`[--inset:--spacing(4)] [&>summary]:min-h-12 [&>summary]:py-1.5 [&>summary]:text-sm`,lg:`[--inset:--spacing(5)] [&>summary]:min-h-14 [&>summary]:py-1.5 [&>summary]:text-base`,xl:`[--inset:--spacing(6)] [&>summary]:min-h-16 [&>summary]:py-1.5 [&>summary]:text-lg`},D=new Set([`$$slots`,`$$events`,`$$legacy`,`open`,`summary`,`children`,`el`,`class`,`size`]),O=S(`<details><summary class="flex cursor-pointer list-none items-center gap-4 px-(--inset) font-medium select-none hover:bg-m3-on-surface/8 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current [&amp;::-webkit-details-marker]:hidden svelte-xv5mhi"><span class="flex flex-1 items-center gap-2"><!></span> <!></summary> <div class="px-(--inset) pt-1 pb-4"><!></div></details>`);function k(e,m){x(m,!0);let r=t(m,`open`,15,!1),P=t(m,`el`,15),s=t(m,`size`,3,`md`),u=n(m,D);var h=O();d(h,e=>({class:e,...u}),[()=>C(E[s()],m.class)],void 0,void 0,`svelte-xv5mhi`);var g=o(h),y=o(g),w=o(y);j(w,()=>m.summary),_(y);var S=v(y,2);T(S,{"aria-hidden":`true`,class:`size-[1.5em] shrink-0 text-m3-on-surface-variant motion-safe:transition-transform`}),_(g);var b=v(g,2),k=o(b);j(k,()=>m.children),_(b),_(h),a(h,e=>P(e),()=>P()),i(`open`,`toggle`,h,r,r),f(e,h),l()}var A=S(`<p class="text-sm"> </p>`),p=S(`<div class="w-full max-w-md divide-y divide-m3-outline-variant border-y border-m3-outline-variant"></div>`),M=S(`<p class="text-sm"> </p>`),N=S(`<div class="flex w-full max-w-md flex-col gap-3"><div class="flex gap-2"><!> <!></div> <div></div></div>`),c=e({docs:()=>F}),F={intro:`A disclosure hides content under a summary that people click to show it, like the answer to a question or settings most people don't need. Several disclosures in a row make an accordion. To switch between sections and always show one, use [Tabs](/tabs).`,examples:[{title:`Accordion`,description:"Give disclosures the same `name` and opening one closes the others, so only one is open at a time. Leave `name` out to let any number stay open.",source:`<script lang="ts">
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
`,component:function(e){let o=[{question:`Can I change plans later?`,answer:`Yes. Changes take effect at the start of your next bill.`},{question:`Do you offer refunds?`,answer:`Within 30 days of any payment, no questions asked.`},{question:`Who can see my projects?`,answer:`Only the people you invite, until you share a link.`}];var s=p();w(s,21,()=>o,({question:e,answer:_})=>e,(e,_)=>{k(e,{name:`faq`,summary:e=>{m();var o=r();y(()=>P(o,g(_).question)),f(e,o)},children:(e,m)=>{var r=A(),o=u(r,!0);y(()=>P(o,g(_).answer)),f(e,r)},$$slots:{summary:!0,default:!0}})}),_(s),f(e,s)}},{title:`Expand all`,description:"Bind `open` to open or close disclosures from code, like with buttons that expand or collapse them all.",source:`<script lang="ts">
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
`,component:function(e){let a=[{title:`Install`,details:`Add the package with your package manager.`},{title:`Configure`,details:`Import the theme after Tailwind.`},{title:`Use`,details:`Import a component and render it.`}],l=h(a.map(()=>!1));var d=N(),i=o(d),j=o(i);{let e=s(()=>l.every(Boolean));b(j,{get disabled(){return g(e)},onclick:()=>l.fill(!0),children:(e,_)=>{m();var P=r(`Expand all`);f(e,P)},$$slots:{default:!0}})}var n=v(j,2);{let e=s(()=>!l.some(Boolean));b(n,{get disabled(){return g(e)},onclick:()=>l.fill(!1),children:(e,_)=>{m();var P=r(`Collapse all`);f(e,P)},$$slots:{default:!0}})}_(i);var t=v(i,2);w(t,23,()=>a,e=>e.title,(e,_,o)=>{k(e,{get open(){return l[g(o)]},set open(e){l[g(o)]=e},summary:e=>{m();var o=r();y(()=>P(o,g(_).title)),f(e,o)},children:(e,m)=>{var r=M(),o=u(r,!0);y(()=>P(o,g(_).details)),f(e,r)},$$slots:{summary:!0,default:!0}})}),_(t),_(d),f(e,d)}}],accessibility:["Disclosure is a native `<details>` and `<summary>`, so the summary is a button that says whether it's expanded, and Enter and Space open and close it.",`In browsers that support it, find in page searches the hidden content too and opens the disclosure that holds a match.`,`Keep the summary short and put interactive content, like links and buttons, in the content instead.`,`Opening and closing animate in browsers that can, unless someone has asked for reduced motion.`],api:[{rows:[{name:`summary`,type:`Snippet`,description:`What's always shown, and what people click to open it.`},{name:`children`,type:`Snippet`,description:`The content that opens and closes.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the content is shown.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:`The summary fills at least a row of this size, and grows when its text wraps.`},{name:`el`,type:`HTMLDetailsElement`,description:"Bindable. The `<details>`."}],note:"Every other attribute, event handler and attachment passes through to the `<details>`, including `name` and `class`."}]};export{c as n,k as r,F as t};