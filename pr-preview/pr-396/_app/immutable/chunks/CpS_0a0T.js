import{n as e}from"./BLXQ4ufn.js";import{Et as t,H as n,L as r,P as i,Q as a,Tt as o,V as s,_ as c,a as l,bt as u,et as d,f,gt as p,mt as m,n as h,pt as g,rt as _,t as v,tt as y,u as b,ut as x,yt as S,z as C}from"./ItJrAwJh.js";import{C as w,n as T,v as E}from"./axD4XGDC.js";import{t as D}from"./BISpTHea.js";var O=new Set([`$$slots`,`$$events`,`$$legacy`,`progress`,`el`,`color`,`class`,`aria-label`]),k=C(`<progress></progress>`);function A(e,t){u(t,!0);let n=v(t,`el`,15),i=v(t,`color`,3,`primary`),a=v(t,`aria-label`,3,`Loading`),o=h(t,O);function s(e){t.progress===void 0?e.removeAttribute(`value`):e.value=t.progress}var d=k();b(d,e=>({max:1,"aria-label":a(),class:e,...o}),[()=>w(`block h-1 w-full appearance-none overflow-hidden rounded-full border-0 bg-current/10`,E({color:i()}),t.class)],void 0,void 0,`svelte-1kmreqk`),l(d,e=>n(e),()=>n()),c(d,()=>s),r(e,d),S()}var j=C(`<div class="flex w-full max-w-sm flex-col items-center gap-3"><!> <!> <p class="text-sm"> </p></div>`),M=C(`<div class="flex flex-col items-center gap-3"><!> <!></div>`),N=C(`<div role="status" class="flex items-center gap-2"><!> Loading tasks…</div>`),P=e({docs:()=>F}),F={intro:`Progress indicators show that something is loading: how far along it is when you know, or an endless animation when you don't. A bar spans the width of what's loading, like a card or a page. A ring fits in a small space, like a button.`,examples:[{title:`Copying files`,description:"Name the bar after the text that counts what's done, with `aria-labelledby`.",source:`<script lang="ts">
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
`,component:function(e){let c=s(),l=m(0);var u=j(),h=a(u);{let e=p(()=>_(l)>0&&_(l)<12);T(h,{onclick:function(){g(l,0);let e=setInterval(()=>{g(l,_(l)+1),_(l)===12&&clearInterval(e)},250)},get disabled(){return _(e)},children:(e,t)=>{o();var i=n(`Copy files`);r(e,i)},$$slots:{default:!0}})}var v=y(h,2);{let e=p(()=>_(l)/12);A(v,{get progress(){return _(e)},get"aria-labelledby"(){return c}})}var b=y(v,2),S=d(b);t(u),x(()=>{f(b,`id`,c),i(S,`Copied ${_(l)??``} of 12 files`)}),r(e,u)}},{title:`Upload`,description:`Name the ring after what's loading, and show the percentage inside it.`,source:`<script lang="ts">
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
`,component:function(e){let s=m(void 0);var c=M(),l=a(c);{let e=p(()=>_(s)!==void 0&&_(s)<1);T(l,{onclick:function(){g(s,0);let e=setInterval(()=>{g(s,Math.min((_(s)??0)+.1,1),!0),_(s)===1&&clearInterval(e)},300)},get disabled(){return _(e)},children:(e,t)=>{o();var i=n(`Upload report.pdf`);r(e,i)},$$slots:{default:!0}})}var u=y(l,2);{let e=p(()=>_(s)??0);D(u,{get progress(){return _(e)},size:`lg`,"aria-label":`report.pdf upload`,children:(e,t)=>{o();var a=n();x(e=>i(a,`${e??``}%`),[()=>Math.round((_(s)??0)*100)]),r(e,a)},$$slots:{default:!0}})}t(c),r(e,c)}},{title:`Next to a message`,description:'When text already says what\'s happening, hide the spinner from screen readers and put the text in a `role="status"` region.',source:`<script lang="ts">
  import { CircularProgress } from "#lib/index.js";
<\/script>

<div role="status" class="flex items-center gap-2">
  <CircularProgress aria-hidden="true" />
  Loading tasks…
</div>
`,component:function(e){var n=N(),i=a(n);D(i,{"aria-hidden":`true`}),o(),t(n),r(e,n)}}],accessibility:['Both indicators are progress bars named "Loading". Pass `aria-label` to say what\'s loading, or `aria-labelledby` to name one after text on the page.',"With `progress`, screen readers announce its value as a percentage. An indeterminate indicator has no value.",`When nearby text says what's loading, pass \`aria-hidden="true"\` so it isn't announced twice. Inside a button, this keeps the spinner out of the button's name.`,`When someone asks for reduced motion, an indeterminate bar pulses in place instead of sliding.`],api:[{name:`LinearProgress`,rows:[{name:`progress`,type:`number`,description:`How far along it is, from 0 to 1. Leave it out for an indeterminate bar.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color of the bar and its track.`},{name:`aria-label`,type:`string`,default:`"Loading"`,description:`What's loading, for screen readers.`},{name:`el`,type:`HTMLProgressElement`,description:"Bindable. The bar's `<progress>`."},{name:`class`,type:`ClassValue`,description:"Classes for the bar, 4px tall and as wide as its container. Your classes override its own, like `h-2` for a thicker bar."}],note:"Every other attribute, event handler and attachment passes through to the bar's `<progress>`."},{name:`CircularProgress`,rows:[{name:`progress`,type:`number`,description:`How far along it is, from 0 to 1. Leave it out for a spinner.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:"16, 24, 32, 40 or 48 pixels, to fit inside a row of the same size. For a larger ring, use a size class, like `size-24`."},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color of the ring, its track and its text. Use inherit inside buttons.`},{name:`aria-label`,type:`string`,default:`"Loading"`,description:`What's loading, for screen readers.`},{name:`el`,type:`SVGSVGElement`,description:"Bindable. The ring's `<svg>`."},{name:`class`,type:`ClassValue`,description:`Classes for the ring. Your classes override its own.`},{name:`children`,type:`Snippet`,description:`Text in the middle, like a percentage. Screen readers announce the value instead.`}],note:"Every other attribute, event handler and attachment passes through to the ring's `<svg>`."}]};export{P as n,A as r,F as t};