import{n as e}from"./XKyaHtl9.js";import{K as t,Q as n,St as r,U as i,V as a,dt as o,ft as s,k as c,lt as l,n as u,ot as d,r as f,st as p,xt as m}from"./DE1w6tlj.js";import{t as h}from"./BabPSPjh.js";import{n as g}from"./CRQpPrUW.js";import{t as _}from"./Dfxenz29.js";var v={name:`circle-alert`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`}]],aliases:[`alert-circle`]};v.node;var y=new Set([`$$slots`,`$$events`,`$$legacy`]);function b(e,t){let n=u(t,y);_(e,f(()=>n,{get icon(){return v}}))}var x=i(`<!> <p class="flex-1">Sign-in failed. Check your connection and try again.</p> <!>`,1),S=i(`<div class="flex flex-col items-center gap-3"><!> <!></div>`);function C(e){let i=s(!1);var u=S(),f=d(u);g(f,{variant:`filled`,onclick:()=>o(i,!0),children:(e,n)=>{m();var r=t(`Sign in`);a(e,r)},$$slots:{default:!0}});var _=l(f,2),v=e=>{h(e,{color:`error`,class:`flex items-center gap-3`,children:(e,n)=>{var r=x(),s=p(r);b(s,{class:`shrink-0`});var c=l(s,4);g(c,{variant:`text`,color:`error`,onclick:()=>o(i,!1),children:(e,n)=>{m();var r=t(`Dismiss`);a(e,r)},$$slots:{default:!0}}),a(e,r)},$$slots:{default:!0}})};c(_,e=>{n(i)&&e(v)}),r(u),a(e,u)}var w=i(`<div class="flex flex-col items-center gap-3"><!> <!></div>`);function T(e){let i=s(!1);var u=w(),f=d(u);g(f,{onclick:()=>o(i,!0),children:(e,n)=>{m();var r=t(`Save draft`);a(e,r)},$$slots:{default:!0}});var p=l(f,2),_=e=>{h(e,{role:`status`,variant:`outlined`,color:`secondary`,children:(e,n)=>{m();var r=t(`Draft saved.`);a(e,r)},$$slots:{default:!0}})};c(p,e=>{n(i)&&e(_)}),r(u),a(e,u)}var E=`<script lang="ts">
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