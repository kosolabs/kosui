import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,P as i,Z as a,at as o,bt as s,ct as c,dt as l,nt as u,pt as d,ut as f,xt as p}from"./CLlS_O9K.js";import{n as m}from"./C5FeLgoE.js";import{t as h}from"./D6lF5ZlM.js";var g=r(`<div class="flex flex-col items-center gap-3"><!> <!></div>`);function _(e){let r=l(void 0);function _(){f(r,0);let e=setInterval(()=>{f(r,Math.min((a(r)??0)+.1,1),!0),a(r)===1&&clearInterval(e)},300)}var v=g(),y=o(v);{let e=d(()=>a(r)!==void 0&&a(r)<1);m(y,{onclick:_,get disabled(){return a(e)},children:(e,r)=>{s();var i=n(`Upload report.pdf`);t(e,i)},$$slots:{default:!0}})}var b=c(y,2);{let e=d(()=>a(r)??0);h(b,{get progress(){return a(e)},size:`lg`,"aria-label":`report.pdf upload`,children:(e,o)=>{s();var c=n();u(e=>i(c,`${e??``}%`),[()=>Math.round((a(r)??0)*100)]),t(e,c)},$$slots:{default:!0}})}p(v),t(e,v)}var v=r(`<div role="status" class="flex items-center gap-2"><!> Loading tasks…</div>`);function y(e){var n=v(),r=o(n);h(r,{"aria-hidden":`true`}),s(),p(n),t(e,n)}var b=`<script lang="ts">
  import { Button, CircularProgress } from "#lib/index.js";

  let progress: number | undefined = $state();

  function upload() {
    progress = 0;
    const timer = setInterval(() => {
      progress = Math.min((progress ?? 0) + 0.1, 1);
      if (progress === 1) clearInterval(timer);
    }, 300);
  }
<\/script>

<div class="flex flex-col items-center gap-3">
  <Button onclick={upload} disabled={progress !== undefined && progress < 1}>
    Upload report.pdf
  </Button>
  <CircularProgress
    progress={progress ?? 0}
    size="lg"
    aria-label="report.pdf upload"
  >
    {Math.round((progress ?? 0) * 100)}%
  </CircularProgress>
</div>
`,x=`<script lang="ts">
  import { CircularProgress } from "#lib/index.js";
<\/script>

<div role="status" class="flex items-center gap-2">
  <CircularProgress aria-hidden="true" />
  Loading tasks…
</div>
`,S=e({docs:()=>C}),C={intro:`Circular progress shows that something is loading: how far along it is when you know, or a spinner when you don't.`,examples:[{title:`Upload`,description:`Name the ring after what's loading, and show the percentage inside it.`,source:b,component:_},{title:`Next to a message`,description:'When text already says what\'s happening, hide the spinner from screen readers and put the text in a `role="status"` region.',source:x,component:y}],accessibility:['The ring is a progress bar named "Loading". Pass `aria-label` to say what\'s loading.',"With `progress`, screen readers announce its value as a percentage. A spinner has no value.",`When nearby text says what's loading, pass \`aria-hidden="true"\` so it isn't announced twice. Inside a button, this keeps the spinner out of the button's name.`],api:[{rows:[{name:`progress`,type:`number`,description:`How far along it is, from 0 to 1. Leave it out for a spinner.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:"16, 24, 32, 40 or 48 pixels, to fit inside a row of the same size. For a larger ring, use a size class, like `size-24`."},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color of the ring, its track and its text. Use inherit inside buttons.`},{name:`aria-label`,type:`string`,default:`"Loading"`,description:`What's loading, for screen readers.`},{name:`el`,type:`SVGSVGElement`,description:"Bindable. The ring's `<svg>`."},{name:`class`,type:`ClassValue`,description:`Classes for the ring. Your classes override its own.`},{name:`children`,type:`Snippet`,description:`Text in the middle, like a percentage. Screen readers announce the value instead.`}],note:"Every other attribute, event handler and attachment passes through to the ring's `<svg>`."}]};export{S as n,C as t};