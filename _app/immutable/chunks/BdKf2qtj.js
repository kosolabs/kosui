import{n as e}from"./BLXQ4ufn.js";import{$ as b,B as n,Ct as r,H as i,Ot as d,P,R as s,St as c,U as l,_,a,dt as p,f,ht as m,it as h,kt as g,mt as S,n as E,nt as y,t,tt as x,u,vt as w}from"./DJf6i8BK.js";import{C,n as T,v}from"./_iRIJbyT.js";import{t as D}from"./Dx0NShca.js";var O=new Set([`$$slots`,`$$events`,`$$legacy`,`progress`,`el`,`color`,`class`,`aria-label`]),k=n(`<progress></progress>`);function A(e,b){r(b,!0);let n=t(b,`el`,15),i=t(b,`color`,3,`primary`),d=t(b,`aria-label`,3,`Loading`),P=E(b,O);function l(e){b.progress===void 0?e.removeAttribute(`value`):e.value=b.progress}var p=k();u(p,e=>({max:1,"aria-label":d(),class:e,...P}),[()=>C(`block h-1 w-full appearance-none overflow-hidden rounded-full border-0 bg-current/10`,v({color:i()}),b.class)],void 0,void 0,`svelte-1kmreqk`),a(p,e=>n(e),()=>n()),_(p,()=>l),s(e,p),c()}var j=n(`<div class="flex w-full max-w-sm flex-col items-center gap-3"><!> <!> <p class="text-sm"> </p></div>`),M=n(`<div class="flex flex-col items-center gap-3"><!> <!></div>`),N=n(`<div role="status" class="flex items-center gap-2"><!> Loading tasks…</div>`),o=e({docs:()=>F}),F={intro:`Progress indicators show that something is loading: how far along it is when you know, or an endless animation when you don't. A bar spans the width of what's loading, like a card or a page. A ring fits in a small space, like a button.`,examples:[{title:`Copying files`,description:"Name the bar after the text that counts what's done, with `aria-labelledby`.",source:`<script lang="ts">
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
`,component:function(e){let n=i(),r=m(0);var c=j(),_=b(c);{let e=w(()=>h(r)>0&&h(r)<12);T(_,{onclick:function(){S(r,0);let e=setInterval(()=>{S(r,h(r)+1),h(r)===12&&clearInterval(e)},250)},get disabled(){return h(e)},children:(e,b)=>{d();var n=l(`Copy files`);s(e,n)},$$slots:{default:!0}})}var a=y(_,2);{let e=w(()=>h(r)/12);A(a,{get progress(){return h(e)},get"aria-labelledby"(){return n}})}var E=y(a,2),t=x(E);g(c),p(()=>{f(E,`id`,n),P(t,`Copied ${h(r)??``} of 12 files`)}),s(e,c)}},{title:`Upload`,description:`Name the ring after what's loading, and show the percentage inside it.`,source:`<script lang="ts">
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
`,component:function(e){let n=m(void 0);var r=M(),i=b(r);{let e=w(()=>h(n)!==void 0&&h(n)<1);T(i,{onclick:function(){S(n,0);let e=setInterval(()=>{S(n,Math.min((h(n)??0)+.1,1),!0),h(n)===1&&clearInterval(e)},300)},get disabled(){return h(e)},children:(e,b)=>{d();var n=l(`Upload report.pdf`);s(e,n)},$$slots:{default:!0}})}var c=y(i,2);{let e=w(()=>h(n)??0);D(c,{get progress(){return h(e)},size:`lg`,"aria-label":`report.pdf upload`,children:(e,b)=>{d();var r=l();p(e=>P(r,`${e??``}%`),[()=>Math.round((h(n)??0)*100)]),s(e,r)},$$slots:{default:!0}})}g(r),s(e,r)}},{title:`Next to a message`,description:'When text already says what\'s happening, hide the spinner from screen readers and put the text in a `role="status"` region.',source:`<script lang="ts">
  import { CircularProgress } from "#lib/index.js";
<\/script>

<div role="status" class="flex items-center gap-2">
  <CircularProgress aria-hidden="true" />
  Loading tasks…
</div>
`,component:function(e){var n=N(),r=b(n);D(r,{"aria-hidden":`true`}),d(),g(n),s(e,n)}}],accessibility:['Both indicators are progress bars named "Loading". Pass `aria-label` to say what\'s loading, or `aria-labelledby` to name one after text on the page.',"With `progress`, screen readers announce its value as a percentage. An indeterminate indicator has no value.",`When nearby text says what's loading, pass \`aria-hidden="true"\` so it isn't announced twice. Inside a button, this keeps the spinner out of the button's name.`,`When someone asks for reduced motion, an indeterminate bar pulses in place instead of sliding.`],api:[{name:`LinearProgress`,rows:[{name:`progress`,type:`number`,description:`How far along it is, from 0 to 1. Leave it out for an indeterminate bar.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color of the bar and its track.`},{name:`aria-label`,type:`string`,default:`"Loading"`,description:`What's loading, for screen readers.`},{name:`el`,type:`HTMLProgressElement`,description:"Bindable. The bar's `<progress>`."},{name:`class`,type:`ClassValue`,description:"Classes for the bar, 4px tall and as wide as its container. Your classes override its own, like `h-2` for a thicker bar."}],note:"Every other attribute, event handler and attachment passes through to the bar's `<progress>`."},{name:`CircularProgress`,rows:[{name:`progress`,type:`number`,description:`How far along it is, from 0 to 1. Leave it out for a spinner.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:"16, 24, 32, 40 or 48 pixels, to fit inside a row of the same size. For a larger ring, use a size class, like `size-24`."},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color of the ring, its track and its text. Use inherit inside buttons.`},{name:`aria-label`,type:`string`,default:`"Loading"`,description:`What's loading, for screen readers.`},{name:`el`,type:`SVGSVGElement`,description:"Bindable. The ring's `<svg>`."},{name:`class`,type:`ClassValue`,description:`Classes for the ring. Your classes override its own.`},{name:`children`,type:`Snippet`,description:`Text in the middle, like a percentage. Screen readers announce the value instead.`}],note:"Every other attribute, event handler and attachment passes through to the ring's `<svg>`."}]};export{o as n,A as r,F as t};