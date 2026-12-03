import{n as e}from"./XKyaHtl9.js";import{F as t,G as n,K as r,Q as i,St as a,U as o,V as s,a as c,b as l,bt as u,ct as d,d as f,dt as p,ft as m,lt as h,mt as g,n as _,ot as v,p as y,rt as b,t as x,xt as S,yt as C}from"./DE1w6tlj.js";import{h as w,n as T,y as E}from"./LIkNkBxK.js";import{t as D}from"./3ZXvg_cd.js";var O=new Set([`$$slots`,`$$events`,`$$legacy`,`progress`,`el`,`color`,`class`,`aria-label`]),k=o(`<progress></progress>`);function A(e,t){u(t,!0);let n=x(t,`el`,15),r=x(t,`color`,3,`primary`),i=x(t,`aria-label`,3,`Loading`),a=_(t,O);function o(e){t.progress===void 0?e.removeAttribute(`value`):e.value=t.progress}var d=k();f(d,e=>({max:1,"aria-label":i(),class:e,...a}),[()=>E(`block h-1 w-full appearance-none overflow-hidden rounded-full border-0 bg-current/10`,w({color:r()}),t.class)],void 0,void 0,`svelte-1kmreqk`),c(d,e=>n(e),()=>n()),l(d,()=>o),s(e,d),C()}var j=o(`<div class="flex w-full max-w-sm flex-col items-center gap-3"><!> <!> <p class="text-sm"> </p></div>`);function M(e){let o=n(),c=m(0);function l(){p(c,0);let e=setInterval(()=>{p(c,i(c)+1),i(c)===12&&clearInterval(e)},250)}var u=j(),f=v(u);{let e=g(()=>i(c)>0&&i(c)<12);T(f,{onclick:l,get disabled(){return i(e)},children:(e,t)=>{S();var n=r(`Copy files`);s(e,n)},$$slots:{default:!0}})}var _=h(f,2);{let e=g(()=>i(c)/12);A(_,{get progress(){return i(e)},get"aria-labelledby"(){return o}})}var x=h(_,2),C=d(x);a(u),b(()=>{y(x,`id`,o),t(C,`Copied ${i(c)??``} of 12 files`)}),s(e,u)}var N=o(`<div class="flex flex-col items-center gap-3"><!> <!></div>`);function P(e){let n=m(void 0);function o(){p(n,0);let e=setInterval(()=>{p(n,Math.min((i(n)??0)+.1,1),!0),i(n)===1&&clearInterval(e)},300)}var c=N(),l=v(c);{let e=g(()=>i(n)!==void 0&&i(n)<1);T(l,{onclick:o,get disabled(){return i(e)},children:(e,t)=>{S();var n=r(`Upload report.pdf`);s(e,n)},$$slots:{default:!0}})}var u=h(l,2);{let e=g(()=>i(n)??0);D(u,{get progress(){return i(e)},size:`lg`,"aria-label":`report.pdf upload`,children:(e,a)=>{S();var o=r();b(e=>t(o,`${e??``}%`),[()=>Math.round((i(n)??0)*100)]),s(e,o)},$$slots:{default:!0}})}a(c),s(e,c)}var F=o(`<div role="status" class="flex items-center gap-2"><!> Loading tasks…</div>`);function I(e){var t=F(),n=v(t);D(n,{"aria-hidden":`true`}),S(),a(t),s(e,t)}var L=`<script lang="ts">
  import { Button, LinearProgress } from "#lib/index.js";

  const TOTAL = 12;
  const id = $props.id();
  let copied = $state(0);

  function copy() {
    copied = 0;
    const timer = setInterval(() => {
      copied += 1;
      if (copied === TOTAL) clearInterval(timer);
    }, 250);
  }
<\/script>

<div class="flex w-full max-w-sm flex-col items-center gap-3">
  <Button onclick={copy} disabled={copied > 0 && copied < TOTAL}>
    Copy files
  </Button>
  <LinearProgress progress={copied / TOTAL} aria-labelledby={id} />
  <p {id} class="text-sm">Copied {copied} of {TOTAL} files</p>
</div>
`,R=`<script lang="ts">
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
`,z=`<script lang="ts">
  import { CircularProgress } from "#lib/index.js";
<\/script>

<div role="status" class="flex items-center gap-2">
  <CircularProgress aria-hidden="true" />
  Loading tasks…
</div>
`,B=e({docs:()=>V}),V={intro:`Progress indicators show that something is loading: how far along it is when you know, or an endless animation when you don't. A ring fits in a small space, like a button. A bar spans the width of what's loading, like a card or a page.`,examples:[{title:`Upload`,description:`Name the ring after what's loading, and show the percentage inside it.`,source:R,component:P},{title:`Next to a message`,description:'When text already says what\'s happening, hide the spinner from screen readers and put the text in a `role="status"` region.',source:z,component:I},{title:`Copying files`,description:"Name the bar after the text that counts what's done, with `aria-labelledby`.",source:L,component:M}],accessibility:['Both indicators are progress bars named "Loading". Pass `aria-label` to say what\'s loading, or `aria-labelledby` to name one after text on the page.',"With `progress`, screen readers announce its value as a percentage. An indeterminate indicator has no value.",`When nearby text says what's loading, pass \`aria-hidden="true"\` so it isn't announced twice. Inside a button, this keeps the spinner out of the button's name.`,`When someone asks for reduced motion, an indeterminate bar pulses in place instead of sliding.`],api:[{name:`CircularProgress`,rows:[{name:`progress`,type:`number`,description:`How far along it is, from 0 to 1. Leave it out for a spinner.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:"16, 24, 32, 40 or 48 pixels, to fit inside a row of the same size. For a larger ring, use a size class, like `size-24`."},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color of the ring, its track and its text. Use inherit inside buttons.`},{name:`aria-label`,type:`string`,default:`"Loading"`,description:`What's loading, for screen readers.`},{name:`el`,type:`SVGSVGElement`,description:"Bindable. The ring's `<svg>`."},{name:`class`,type:`ClassValue`,description:`Classes for the ring. Your classes override its own.`},{name:`children`,type:`Snippet`,description:`Text in the middle, like a percentage. Screen readers announce the value instead.`}],note:"Every other attribute, event handler and attachment passes through to the ring's `<svg>`."},{name:`LinearProgress`,rows:[{name:`progress`,type:`number`,description:`How far along it is, from 0 to 1. Leave it out for an indeterminate bar.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color of the bar and its track.`},{name:`aria-label`,type:`string`,default:`"Loading"`,description:`What's loading, for screen readers.`},{name:`el`,type:`HTMLProgressElement`,description:"Bindable. The bar's `<progress>`."},{name:`class`,type:`ClassValue`,description:"Classes for the bar, 4px tall and as wide as its container. Your classes override its own, like `h-2` for a thicker bar."}],note:"Every other attribute, event handler and attachment passes through to the bar's `<progress>`."}]};export{B as n,A as r,V as t};