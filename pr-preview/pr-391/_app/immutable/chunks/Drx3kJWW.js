import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,Et as i,R as a,U as o,et as s,ht as c,it as l,k as u,mt as d,n as f,nt as p,r as m}from"./DLTnKaJ4.js";import{t as h}from"./DoXnmyRQ.js";import{n as g}from"./r7CXi_Cf.js";import{t as _}from"./Dj5JRuyA.js";var v={name:`circle-exclamation-point`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`}]],aliases:[`alert-circle`,`circle-alert`]};v.node;var y=new Set([`$$slots`,`$$events`,`$$legacy`]),b=n(`<!> <p class="flex-1">Sign-in failed. Check your connection and try again.</p> <!>`,1),x=n(`<div class="flex flex-col items-center gap-3"><!> <!></div>`),S=n(`<div class="flex flex-col items-center gap-3"><!> <!></div>`),C=e({docs:()=>w}),w={intro:`Alerts show a short, important message, like an error or a change people need to know about.`,examples:[{title:`Error`,description:"Alerts take any content, so add an icon or an action with `class` for the layout. Screen readers announce an alert as soon as it appears.",source:`<script lang="ts">
  import { Alert, Button } from "#lib/index.js";
  import { CircleAlert } from "@lucide/svelte";

  let failed = $state(false);
<\/script>

<div class="flex flex-col items-center gap-3">
  <Button variant="filled" onclick={() => (failed = true)}>Sign in</Button>
  {#if failed}
    <Alert color="error" class="flex items-center gap-3">
      <CircleAlert class="shrink-0" />
      <p class="flex-1">Sign-in failed. Check your connection and try again.</p>
      <Button variant="text" color="error" onclick={() => (failed = false)}>
        Dismiss
      </Button>
    </Alert>
  {/if}
</div>
`,component:function(e){let n=c(!1);var S=x(),C=t(S);g(C,{variant:`filled`,onclick:()=>d(n,!0),children:(e,t)=>{i();var n=o(`Sign in`);a(e,n)},$$slots:{default:!0}});var w=p(C,2),T=e=>{h(e,{color:`error`,class:`flex items-center gap-3`,children:(e,t)=>{var r=b(),c=s(r);{let e=c,t=f({class:`shrink-0`},y);_(e,m(()=>t,{get icon(){return v}}))}var l=p(c,4);g(l,{variant:`text`,color:`error`,onclick:()=>d(n,!1),children:(e,t)=>{i();var n=o(`Dismiss`);a(e,n)},$$slots:{default:!0}}),a(e,r)},$$slots:{default:!0}})};u(w,e=>{l(n)&&e(T)}),r(S),a(e,S)}},{title:`Status message`,description:`For news that shouldn't interrupt, like a confirmation, use \`role="status"\`: screen readers announce it when they finish what they're reading.`,source:`<script lang="ts">
  import { Alert, Button } from "#lib/index.js";

  let saved = $state(false);
<\/script>

<div class="flex flex-col items-center gap-3">
  <Button onclick={() => (saved = true)}>Save draft</Button>
  {#if saved}
    <Alert role="status" variant="outlined" color="secondary">
      Draft saved.
    </Alert>
  {/if}
</div>
`,component:function(e){let n=c(!1);var s=S(),f=t(s);g(f,{onclick:()=>d(n,!0),children:(e,t)=>{i();var n=o(`Save draft`);a(e,n)},$$slots:{default:!0}});var m=p(f,2),_=e=>{h(e,{role:`status`,variant:`outlined`,color:`secondary`,children:(e,t)=>{i();var n=o(`Draft saved.`);a(e,n)},$$slots:{default:!0}})};u(m,e=>{l(n)&&e(_)}),r(s),a(e,s)}}],accessibility:['An alert has `role="alert"`, so screen readers interrupt what they\'re reading to announce it when it appears. Use it for errors and other urgent messages.','For messages that can wait, pass `role="status"`, and screen readers announce it politely.',`Screen readers announce alerts that appear after the page loads. Render an alert when its message becomes true, rather than hiding and showing it with CSS.`],api:[{rows:[{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,default:`"tonal"`,description:`How much attention the alert draws.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color the alert uses.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"md"`,description:`Corner rounding.`},{name:`role`,type:`string`,default:`"alert"`,description:`How screen readers announce it. Use "status" for messages that shouldn't interrupt.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The alert's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the alert. Your classes override the alert's.`},{name:`children`,type:`Snippet`,description:`The message.`}],note:"Every other attribute, event handler and attachment passes through to the alert's `<div>`."}]};export{C as n,w as t};