import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as E,Et as r,I as i,N,R as o,Tt as s,V as c,Z as l,_,a,bt as m,et as p,f,ft as h,gt as g,lt as S,n,nt as y,pt as b,t as x,u,yt as w}from"./5qOUCoW0.js";import{C,n as T,v}from"./CDzUtwvK.js";import{t as D}from"./DQEcB3DY.js";var O=new Set([`$$slots`,`$$events`,`$$legacy`,`progress`,`el`,`color`,`class`,`aria-label`]),k=o(`<progress></progress>`);function A(e,t){m(t,!0);let E=x(t,`el`,15),r=x(t,`color`,3,`primary`),N=x(t,`aria-label`,3,`Loading`),o=n(t,O);function s(e){t.progress===void 0?e.removeAttribute(`value`):e.value=t.progress}var c=k();u(c,e=>({max:1,"aria-label":N(),class:e,...o}),[()=>C(`block h-1 w-full appearance-none overflow-hidden rounded-full border-0 bg-current/10`,v({color:r()}),t.class)],void 0,void 0,`svelte-1kmreqk`),a(c,e=>E(e),()=>E()),_(c,()=>s),i(e,c),w()}var j=o(`<div class="flex w-full max-w-sm flex-col items-center gap-3"><!> <!> <p class="text-sm"> </p></div>`),M=o(`<div class="flex flex-col items-center gap-3"><!> <!></div>`),d=o(`<div role="status" class="flex items-center gap-2"><!> Loading tasks…</div>`),P=e({docs:()=>F}),F={intro:`Progress indicators show that something is loading: how far along it is when you know, or an endless animation when you don't. A bar spans the width of what's loading, like a card or a page. A ring fits in a small space, like a button.`,examples:[{title:`Copying files`,description:"Name the bar after the text that counts what's done, with `aria-labelledby`.",source:`<script lang="ts">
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
`,component:function(e){let o=E(),_=b(0);var a=j(),m=l(a);{let e=g(()=>y(_)>0&&y(_)<12);T(m,{onclick:function(){h(_,0);let e=setInterval(()=>{h(_,y(_)+1),y(_)===12&&clearInterval(e)},250)},get disabled(){return y(e)},children:(e,t)=>{s();var E=c(`Copy files`);i(e,E)},$$slots:{default:!0}})}var n=p(m,2);{let e=g(()=>y(_)/12);A(n,{get progress(){return y(e)},get"aria-labelledby"(){return o}})}var x=p(n,2),u=t(x);r(a),S(()=>{f(x,`id`,o),N(u,`Copied ${y(_)??``} of 12 files`)}),i(e,a)}},{title:`Upload`,description:`Name the ring after what's loading, and show the percentage inside it.`,source:`<script lang="ts">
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
`,component:function(e){let t=b(void 0);var E=M(),o=l(E);{let e=g(()=>y(t)!==void 0&&y(t)<1);T(o,{onclick:function(){h(t,0);let e=setInterval(()=>{h(t,Math.min((y(t)??0)+.1,1),!0),y(t)===1&&clearInterval(e)},300)},get disabled(){return y(e)},children:(e,t)=>{s();var E=c(`Upload report.pdf`);i(e,E)},$$slots:{default:!0}})}var _=p(o,2);{let e=g(()=>y(t)??0);D(_,{get progress(){return y(e)},size:`lg`,"aria-label":`report.pdf upload`,children:(e,E)=>{s();var r=c();S(e=>N(r,`${e??``}%`),[()=>Math.round((y(t)??0)*100)]),i(e,r)},$$slots:{default:!0}})}r(E),i(e,E)}},{title:`Next to a message`,description:'When text already says what\'s happening, hide the spinner from screen readers and put the text in a `role="status"` region.',source:`<script lang="ts">
  import { CircularProgress } from "#lib/index.js";
<\/script>

<div role="status" class="flex items-center gap-2">
  <CircularProgress aria-hidden="true" />
  Loading tasks…
</div>
`,component:function(e){var t=d(),E=l(t);D(E,{"aria-hidden":`true`}),s(),r(t),i(e,t)}}],accessibility:['Both indicators are progress bars named "Loading". Pass `aria-label` to say what\'s loading, or `aria-labelledby` to name one after text on the page.',"With `progress`, screen readers announce its value as a percentage. An indeterminate indicator has no value.",`When nearby text says what's loading, pass \`aria-hidden="true"\` so it isn't announced twice. Inside a button, this keeps the spinner out of the button's name.`,`When someone asks for reduced motion, an indeterminate bar pulses in place instead of sliding.`],api:[{name:`LinearProgress`,rows:[{name:`progress`,type:`number`,description:`How far along it is, from 0 to 1. Leave it out for an indeterminate bar.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color of the bar and its track.`},{name:`aria-label`,type:`string`,default:`"Loading"`,description:`What's loading, for screen readers.`},{name:`el`,type:`HTMLProgressElement`,description:"Bindable. The bar's `<progress>`."},{name:`class`,type:`ClassValue`,description:"Classes for the bar, 4px tall and as wide as its container. Your classes override its own, like `h-2` for a thicker bar."}],note:"Every other attribute, event handler and attachment passes through to the bar's `<progress>`."},{name:`CircularProgress`,rows:[{name:`progress`,type:`number`,description:`How far along it is, from 0 to 1. Leave it out for a spinner.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:"16, 24, 32, 40 or 48 pixels, to fit inside a row of the same size. For a larger ring, use a size class, like `size-24`."},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color of the ring, its track and its text. Use inherit inside buttons.`},{name:`aria-label`,type:`string`,default:`"Loading"`,description:`What's loading, for screen readers.`},{name:`el`,type:`SVGSVGElement`,description:"Bindable. The ring's `<svg>`."},{name:`class`,type:`ClassValue`,description:`Classes for the ring. Your classes override its own.`},{name:`children`,type:`Snippet`,description:`Text in the middle, like a percentage. Screen readers announce the value instead.`}],note:"Every other attribute, event handler and attachment passes through to the ring's `<svg>`."}]};export{P as n,A as r,F as t};