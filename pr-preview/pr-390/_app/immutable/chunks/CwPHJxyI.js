import{n as e}from"./BLXQ4ufn.js";import{Dt as x,Et as m,H as r,L as i,P,Q as o,V as s,_t as c,a,bt as u,d,et as f,mt as h,n,p,pt as g,rt as _,t,tt as y,ut as b,v,xt as S,z as w}from"./Cbzvd-rd.js";import{C,n as T,v as E}from"./B8bGonwP.js";import{t as D}from"./CZj5J2cP.js";var O=new Set([`$$slots`,`$$events`,`$$legacy`,`progress`,`el`,`color`,`class`,`aria-label`]),k=w(`<progress></progress>`);function A(e,x){S(x,!0);let m=t(x,`el`,15),r=t(x,`color`,3,`primary`),P=t(x,`aria-label`,3,`Loading`),o=n(x,O);function s(e){x.progress===void 0?e.removeAttribute(`value`):e.value=x.progress}var c=k();d(c,e=>({max:1,"aria-label":P(),class:e,...o}),[()=>C(`block h-1 w-full appearance-none overflow-hidden rounded-full border-0 bg-current/10`,E({color:r()}),x.class)],void 0,void 0,`svelte-1kmreqk`),a(c,e=>m(e),()=>m()),v(c,()=>s),i(e,c),u()}var j=w(`<div class="flex w-full max-w-sm flex-col items-center gap-3"><!> <!> <p class="text-sm"> </p></div>`),M=w(`<div class="flex flex-col items-center gap-3"><!> <!></div>`),N=w(`<div role="status" class="flex items-center gap-2"><!> Loading tasks…</div>`),l=e({docs:()=>F}),F={intro:`Progress indicators show that something is loading: how far along it is when you know, or an endless animation when you don't. A bar spans the width of what's loading, like a card or a page. A ring fits in a small space, like a button.`,examples:[{title:`Copying files`,description:"Name the bar after the text that counts what's done, with `aria-labelledby`.",source:`<script lang="ts">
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
`,component:function(e){let a=s(),u=h(0);var d=j(),n=o(d);{let e=c(()=>_(u)>0&&_(u)<12);T(n,{onclick:function(){g(u,0);let e=setInterval(()=>{g(u,_(u)+1),_(u)===12&&clearInterval(e)},250)},get disabled(){return _(e)},children:(e,x)=>{m();var P=r(`Copy files`);i(e,P)},$$slots:{default:!0}})}var t=y(n,2);{let e=c(()=>_(u)/12);A(t,{get progress(){return _(e)},get"aria-labelledby"(){return a}})}var v=y(t,2),S=f(v);x(d),b(()=>{p(v,`id`,a),P(S,`Copied ${_(u)??``} of 12 files`)}),i(e,d)}},{title:`Upload`,description:`Name the ring after what's loading, and show the percentage inside it.`,source:`<script lang="ts">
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
`,component:function(e){let s=h(void 0);var a=M(),u=o(a);{let e=c(()=>_(s)!==void 0&&_(s)<1);T(u,{onclick:function(){g(s,0);let e=setInterval(()=>{g(s,Math.min((_(s)??0)+.1,1),!0),_(s)===1&&clearInterval(e)},300)},get disabled(){return _(e)},children:(e,x)=>{m();var P=r(`Upload report.pdf`);i(e,P)},$$slots:{default:!0}})}var d=y(u,2);{let e=c(()=>_(s)??0);D(d,{get progress(){return _(e)},size:`lg`,"aria-label":`report.pdf upload`,children:(e,x)=>{m();var o=r();b(e=>P(o,`${e??``}%`),[()=>Math.round((_(s)??0)*100)]),i(e,o)},$$slots:{default:!0}})}x(a),i(e,a)}},{title:`Next to a message`,description:'When text already says what\'s happening, hide the spinner from screen readers and put the text in a `role="status"` region.',source:`<script lang="ts">
  import { CircularProgress } from "#lib/index.js";
<\/script>

<div role="status" class="flex items-center gap-2">
  <CircularProgress aria-hidden="true" />
  Loading tasks…
</div>
`,component:function(e){var r=N(),P=o(r);D(P,{"aria-hidden":`true`}),m(),x(r),i(e,r)}}],accessibility:['Both indicators are progress bars named "Loading". Pass `aria-label` to say what\'s loading, or `aria-labelledby` to name one after text on the page.',"With `progress`, screen readers announce its value as a percentage. An indeterminate indicator has no value.",`When nearby text says what's loading, pass \`aria-hidden="true"\` so it isn't announced twice. Inside a button, this keeps the spinner out of the button's name.`,`When someone asks for reduced motion, an indeterminate bar pulses in place instead of sliding.`],api:[{name:`LinearProgress`,rows:[{name:`progress`,type:`number`,description:`How far along it is, from 0 to 1. Leave it out for an indeterminate bar.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color of the bar and its track.`},{name:`aria-label`,type:`string`,default:`"Loading"`,description:`What's loading, for screen readers.`},{name:`el`,type:`HTMLProgressElement`,description:"Bindable. The bar's `<progress>`."},{name:`class`,type:`ClassValue`,description:"Classes for the bar, 4px tall and as wide as its container. Your classes override its own, like `h-2` for a thicker bar."}],note:"Every other attribute, event handler and attachment passes through to the bar's `<progress>`."},{name:`CircularProgress`,rows:[{name:`progress`,type:`number`,description:`How far along it is, from 0 to 1. Leave it out for a spinner.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:"16, 24, 32, 40 or 48 pixels, to fit inside a row of the same size. For a larger ring, use a size class, like `size-24`."},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color of the ring, its track and its text. Use inherit inside buttons.`},{name:`aria-label`,type:`string`,default:`"Loading"`,description:`What's loading, for screen readers.`},{name:`el`,type:`SVGSVGElement`,description:"Bindable. The ring's `<svg>`."},{name:`class`,type:`ClassValue`,description:`Classes for the ring. Your classes override its own.`},{name:`children`,type:`Snippet`,description:`Text in the middle, like a percentage. Screen readers announce the value instead.`}],note:"Every other attribute, event handler and attachment passes through to the ring's `<svg>`."}]};export{l as n,A as r,F as t};