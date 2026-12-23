import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,Et as i,F as a,H as o,R as s,U as c,_t as l,a as u,bt as d,d as f,dt as p,ht as m,it as h,mt as g,n as _,nt as v,p as y,t as b,tt as x,v as S,xt as C}from"./DLTnKaJ4.js";import{C as w,n as T,v as E}from"./r7CXi_Cf.js";import{t as D}from"./1mDfg2JL.js";var O=new Set([`$$slots`,`$$events`,`$$legacy`,`progress`,`el`,`color`,`class`,`aria-label`]),k=n(`<progress></progress>`);function A(e,t){C(t,!0);let n=b(t,`el`,15),r=b(t,`color`,3,`primary`),i=b(t,`aria-label`,3,`Loading`),a=_(t,O);function o(e){t.progress===void 0?e.removeAttribute(`value`):e.value=t.progress}var c=k();f(c,e=>({max:1,"aria-label":i(),class:e,...a}),[()=>w(`block h-1 w-full appearance-none overflow-hidden rounded-full border-0 bg-current/10`,E({color:r()}),t.class)],void 0,void 0,`svelte-1kmreqk`),u(c,e=>n(e),()=>n()),S(c,()=>o),s(e,c),d()}var j=n(`<div class="flex w-full max-w-sm flex-col items-center gap-3"><!> <!> <p class="text-sm"> </p></div>`),M=n(`<div class="flex flex-col items-center gap-3"><!> <!></div>`),N=n(`<div role="status" class="flex items-center gap-2"><!> Loading tasks…</div>`),P=e({docs:()=>F}),F={intro:`Progress indicators show that something is loading: how far along it is when you know, or an endless animation when you don't. A bar spans the width of what's loading, like a card or a page. A ring fits in a small space, like a button.`,examples:[{title:`Copying files`,description:"Name the bar after the text that counts what's done, with `aria-labelledby`.",source:`<script lang="ts">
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
`,component:function(e){let n=o(),u=m(0);var d=j(),f=t(d);{let e=l(()=>h(u)>0&&h(u)<12);T(f,{onclick:function(){g(u,0);let e=setInterval(()=>{g(u,h(u)+1),h(u)===12&&clearInterval(e)},250)},get disabled(){return h(e)},children:(e,t)=>{i();var n=c(`Copy files`);s(e,n)},$$slots:{default:!0}})}var _=v(f,2);{let e=l(()=>h(u)/12);A(_,{get progress(){return h(e)},get"aria-labelledby"(){return n}})}var b=v(_,2),S=x(b);r(d),p(()=>{y(b,`id`,n),a(S,`Copied ${h(u)??``} of 12 files`)}),s(e,d)}},{title:`Upload`,description:`Name the ring after what's loading, and show the percentage inside it.`,source:`<script lang="ts">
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
`,component:function(e){let n=m(void 0);var o=M(),u=t(o);{let e=l(()=>h(n)!==void 0&&h(n)<1);T(u,{onclick:function(){g(n,0);let e=setInterval(()=>{g(n,Math.min((h(n)??0)+.1,1),!0),h(n)===1&&clearInterval(e)},300)},get disabled(){return h(e)},children:(e,t)=>{i();var n=c(`Upload report.pdf`);s(e,n)},$$slots:{default:!0}})}var d=v(u,2);{let e=l(()=>h(n)??0);D(d,{get progress(){return h(e)},size:`lg`,"aria-label":`report.pdf upload`,children:(e,t)=>{i();var r=c();p(e=>a(r,`${e??``}%`),[()=>Math.round((h(n)??0)*100)]),s(e,r)},$$slots:{default:!0}})}r(o),s(e,o)}},{title:`Next to a message`,description:'When text already says what\'s happening, hide the spinner from screen readers and put the text in a `role="status"` region.',source:`<script lang="ts">
  import { CircularProgress } from "#lib/index.js";
<\/script>

<div role="status" class="flex items-center gap-2">
  <CircularProgress aria-hidden="true" />
  Loading tasks…
</div>
`,component:function(e){var n=N(),a=t(n);D(a,{"aria-hidden":`true`}),i(),r(n),s(e,n)}}],accessibility:['Both indicators are progress bars named "Loading". Pass `aria-label` to say what\'s loading, or `aria-labelledby` to name one after text on the page.',"With `progress`, screen readers announce its value as a percentage. An indeterminate indicator has no value.",`When nearby text says what's loading, pass \`aria-hidden="true"\` so it isn't announced twice. Inside a button, this keeps the spinner out of the button's name.`,`When someone asks for reduced motion, an indeterminate bar pulses in place instead of sliding.`],api:[{name:`LinearProgress`,rows:[{name:`progress`,type:`number`,description:`How far along it is, from 0 to 1. Leave it out for an indeterminate bar.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color of the bar and its track.`},{name:`aria-label`,type:`string`,default:`"Loading"`,description:`What's loading, for screen readers.`},{name:`el`,type:`HTMLProgressElement`,description:"Bindable. The bar's `<progress>`."},{name:`class`,type:`ClassValue`,description:"Classes for the bar, 4px tall and as wide as its container. Your classes override its own, like `h-2` for a thicker bar."}],note:"Every other attribute, event handler and attachment passes through to the bar's `<progress>`."},{name:`CircularProgress`,rows:[{name:`progress`,type:`number`,description:`How far along it is, from 0 to 1. Leave it out for a spinner.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:"16, 24, 32, 40 or 48 pixels, to fit inside a row of the same size. For a larger ring, use a size class, like `size-24`."},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color of the ring, its track and its text. Use inherit inside buttons.`},{name:`aria-label`,type:`string`,default:`"Loading"`,description:`What's loading, for screen readers.`},{name:`el`,type:`SVGSVGElement`,description:"Bindable. The ring's `<svg>`."},{name:`class`,type:`ClassValue`,description:`Classes for the ring. Your classes override its own.`},{name:`children`,type:`Snippet`,description:`Text in the middle, like a percentage. Screen readers announce the value instead.`}],note:"Every other attribute, event handler and attachment passes through to the ring's `<svg>`."}]};export{P as n,A as r,F as t};