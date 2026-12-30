import{n as e}from"./BLXQ4ufn.js";import{Dt as E,Et as h,H as r,L as i,P,Q as o,V as s,_,_t as l,a,bt as d,et as p,f,mt as m,n,pt as g,rt as c,t,tt as y,u,ut as x,xt as S,z as w}from"./BfAz6tnD.js";import{C,n as T,v}from"./gkDgEVcP.js";import{t as D}from"./BO1pRuRn.js";var O=new Set([`$$slots`,`$$events`,`$$legacy`,`progress`,`el`,`color`,`class`,`aria-label`]),k=w(`<progress></progress>`);function A(e,E){S(E,!0);let h=t(E,`el`,15),r=t(E,`color`,3,`primary`),P=t(E,`aria-label`,3,`Loading`),o=n(E,O);function s(e){E.progress===void 0?e.removeAttribute(`value`):e.value=E.progress}var l=k();u(l,e=>({max:1,"aria-label":P(),class:e,...o}),[()=>C(`block h-1 w-full appearance-none overflow-hidden rounded-full border-0 bg-current/10`,v({color:r()}),E.class)],void 0,void 0,`svelte-1kmreqk`),a(l,e=>h(e),()=>h()),_(l,()=>s),i(e,l),d()}var j=w(`<div class="flex w-full max-w-sm flex-col items-center gap-3"><!> <!> <p class="text-sm"> </p></div>`),M=w(`<div class="flex flex-col items-center gap-3"><!> <!></div>`),N=w(`<div role="status" class="flex items-center gap-2"><!> Loading tasks…</div>`),b=e({docs:()=>F}),F={intro:`Progress indicators show that something is loading: how far along it is when you know, or an endless animation when you don't. A bar spans the width of what's loading, like a card or a page. A ring fits in a small space, like a button.`,examples:[{title:`Copying files`,description:"Name the bar after the text that counts what's done, with `aria-labelledby`.",source:`<script lang="ts">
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
`,component:function(e){let _=s(),a=m(0);var d=j(),n=o(d);{let e=l(()=>c(a)>0&&c(a)<12);T(n,{onclick:function(){g(a,0);let e=setInterval(()=>{g(a,c(a)+1),c(a)===12&&clearInterval(e)},250)},get disabled(){return c(e)},children:(e,E)=>{h();var P=r(`Copy files`);i(e,P)},$$slots:{default:!0}})}var t=y(n,2);{let e=l(()=>c(a)/12);A(t,{get progress(){return c(e)},get"aria-labelledby"(){return _}})}var u=y(t,2),S=p(u);E(d),x(()=>{f(u,`id`,_),P(S,`Copied ${c(a)??``} of 12 files`)}),i(e,d)}},{title:`Upload`,description:`Name the ring after what's loading, and show the percentage inside it.`,source:`<script lang="ts">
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
`,component:function(e){let s=m(void 0);var _=M(),a=o(_);{let e=l(()=>c(s)!==void 0&&c(s)<1);T(a,{onclick:function(){g(s,0);let e=setInterval(()=>{g(s,Math.min((c(s)??0)+.1,1),!0),c(s)===1&&clearInterval(e)},300)},get disabled(){return c(e)},children:(e,E)=>{h();var P=r(`Upload report.pdf`);i(e,P)},$$slots:{default:!0}})}var d=y(a,2);{let e=l(()=>c(s)??0);D(d,{get progress(){return c(e)},size:`lg`,"aria-label":`report.pdf upload`,children:(e,E)=>{h();var o=r();x(e=>P(o,`${e??``}%`),[()=>Math.round((c(s)??0)*100)]),i(e,o)},$$slots:{default:!0}})}E(_),i(e,_)}},{title:`Next to a message`,description:'When text already says what\'s happening, hide the spinner from screen readers and put the text in a `role="status"` region.',source:`<script lang="ts">
  import { CircularProgress } from "#lib/index.js";
<\/script>

<div role="status" class="flex items-center gap-2">
  <CircularProgress aria-hidden="true" />
  Loading tasks…
</div>
`,component:function(e){var r=N(),P=o(r);D(P,{"aria-hidden":`true`}),h(),E(r),i(e,r)}}],accessibility:['Both indicators are progress bars named "Loading". Pass `aria-label` to say what\'s loading, or `aria-labelledby` to name one after text on the page.',"With `progress`, screen readers announce its value as a percentage. An indeterminate indicator has no value.",`When nearby text says what's loading, pass \`aria-hidden="true"\` so it isn't announced twice. Inside a button, this keeps the spinner out of the button's name.`,`When someone asks for reduced motion, an indeterminate bar pulses in place instead of sliding.`],api:[{name:`LinearProgress`,rows:[{name:`progress`,type:`number`,description:`How far along it is, from 0 to 1. Leave it out for an indeterminate bar.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color of the bar and its track.`},{name:`aria-label`,type:`string`,default:`"Loading"`,description:`What's loading, for screen readers.`},{name:`el`,type:`HTMLProgressElement`,description:"Bindable. The bar's `<progress>`."},{name:`class`,type:`ClassValue`,description:"Classes for the bar, 4px tall and as wide as its container. Your classes override its own, like `h-2` for a thicker bar."}],note:"Every other attribute, event handler and attachment passes through to the bar's `<progress>`."},{name:`CircularProgress`,rows:[{name:`progress`,type:`number`,description:`How far along it is, from 0 to 1. Leave it out for a spinner.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:"16, 24, 32, 40 or 48 pixels, to fit inside a row of the same size. For a larger ring, use a size class, like `size-24`."},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color of the ring, its track and its text. Use inherit inside buttons.`},{name:`aria-label`,type:`string`,default:`"Loading"`,description:`What's loading, for screen readers.`},{name:`el`,type:`SVGSVGElement`,description:"Bindable. The ring's `<svg>`."},{name:`class`,type:`ClassValue`,description:`Classes for the ring. Your classes override its own.`},{name:`children`,type:`Snippet`,description:`Text in the middle, like a percentage. Screen readers announce the value instead.`}],note:"Every other attribute, event handler and attachment passes through to the ring's `<svg>`."}]};export{b as n,A as r,F as t};