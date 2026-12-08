import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as r,R as i,Tt as a,U as o,et as s,it as c,k as l,mt as u,n as d,nt as f,pt as p,r as m}from"./CC0BzYSy.js";import{t as h}from"./Dlww0_yl.js";import{n as g}from"./4pSatGAh.js";import{t as _}from"./GrGiChdR.js";var v={name:`circle-exclamation-point`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`}]],aliases:[`alert-circle`,`circle-alert`]};v.node;var y=new Set([`$$slots`,`$$events`,`$$legacy`]);function b(e,t){let n=d(t,y);_(e,m(()=>n,{get icon(){return v}}))}var x=n(`<!> <p class="flex-1">Sign-in failed. Check your connection and try again.</p> <!>`,1),S=n(`<div class="flex flex-col items-center gap-3"><!> <!></div>`);function C(e){let n=u(!1);var d=S(),m=t(d);g(m,{variant:`filled`,onclick:()=>p(n,!0),children:(e,t)=>{a();var n=o(`Sign in`);i(e,n)},$$slots:{default:!0}});var _=f(m,2),v=e=>{h(e,{color:`error`,class:`flex items-center gap-3`,children:(e,t)=>{var r=x(),c=s(r);b(c,{class:`shrink-0`});var l=f(c,4);g(l,{variant:`text`,color:`error`,onclick:()=>p(n,!1),children:(e,t)=>{a();var n=o(`Dismiss`);i(e,n)},$$slots:{default:!0}}),i(e,r)},$$slots:{default:!0}})};l(_,e=>{c(n)&&e(v)}),r(d),i(e,d)}var w=n(`<div class="flex flex-col items-center gap-3"><!> <!></div>`);function T(e){let n=u(!1);var s=w(),d=t(s);g(d,{onclick:()=>p(n,!0),children:(e,t)=>{a();var n=o(`Save draft`);i(e,n)},$$slots:{default:!0}});var m=f(d,2),_=e=>{h(e,{role:`status`,variant:`outlined`,color:`secondary`,children:(e,t)=>{a();var n=o(`Draft saved.`);i(e,n)},$$slots:{default:!0}})};l(m,e=>{c(n)&&e(_)}),r(s),i(e,s)}var E=`<script lang="ts">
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
`,D=`<script lang="ts">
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
`,O=e({docs:()=>k}),k={intro:`Alerts show a short, important message, like an error or a change people need to know about.`,examples:[{title:`Error`,description:"Alerts take any content, so add an icon or an action with `class` for the layout. Screen readers announce an alert as soon as it appears.",source:E,component:C},{title:`Status message`,description:`For news that shouldn't interrupt, like a confirmation, use \`role="status"\`: screen readers announce it when they finish what they're reading.`,source:D,component:T}],accessibility:['An alert has `role="alert"`, so screen readers interrupt what they\'re reading to announce it when it appears. Use it for errors and other urgent messages.','For messages that can wait, pass `role="status"`, and screen readers announce it politely.',`Screen readers announce alerts that appear after the page loads. Render an alert when its message becomes true, rather than hiding and showing it with CSS.`],api:[{rows:[{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,default:`"tonal"`,description:`How much attention the alert draws.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color the alert uses.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"md"`,description:`Corner rounding.`},{name:`role`,type:`string`,default:`"alert"`,description:`How screen readers announce it. Use "status" for messages that shouldn't interrupt.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The alert's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the alert. Your classes override the alert's.`},{name:`children`,type:`Snippet`,description:`The message.`}],note:"Every other attribute, event handler and attachment passes through to the alert's `<div>`."}]};export{O as n,k as t};