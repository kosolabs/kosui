import{n as e}from"./BLXQ4ufn.js";import{$ as t,Et as n,H as r,L as i,O as a,Q as o,Tt as s,mt as c,n as l,pt as u,r as d,rt as f,tt as p,z as m}from"./ItJrAwJh.js";import{t as h}from"./CCZwzdMP.js";import{n as g}from"./axD4XGDC.js";import{t as _}from"./r2QD1KzZ.js";var v={name:`circle-exclamation-point`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`}]],aliases:[`alert-circle`,`circle-alert`]};v.node;var y=new Set([`$$slots`,`$$events`,`$$legacy`]),b=m(`<!> <p class="flex-1">Sign-in failed. Check your connection and try again.</p> <!>`,1),x=m(`<div class="flex flex-col items-center gap-3"><!> <!></div>`),S=m(`<div class="flex flex-col items-center gap-3"><!> <!></div>`),C=e({docs:()=>w}),w={intro:`Alerts show a short, important message, like an error or a change people need to know about.`,examples:[{title:`Error`,description:"Alerts take any content, so add an icon or an action with `class` for the layout. Screen readers announce an alert as soon as it appears.",source:`<script lang="ts">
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
`,component:function(e){let m=c(!1);var S=x(),C=o(S);g(C,{variant:`filled`,onclick:()=>u(m,!0),children:(e,t)=>{s();var n=r(`Sign in`);i(e,n)},$$slots:{default:!0}});var w=p(C,2),T=e=>{h(e,{color:`error`,class:`flex items-center gap-3`,children:(e,n)=>{var a=b(),o=t(a);{let e=o,t=l({class:`shrink-0`},y);_(e,d(()=>t,{get icon(){return v}}))}var c=p(o,4);g(c,{variant:`text`,color:`error`,onclick:()=>u(m,!1),children:(e,t)=>{s();var n=r(`Dismiss`);i(e,n)},$$slots:{default:!0}}),i(e,a)},$$slots:{default:!0}})};a(w,e=>{f(m)&&e(T)}),n(S),i(e,S)}},{title:`Status message`,description:`For news that shouldn't interrupt, like a confirmation, use \`role="status"\`: screen readers announce it when they finish what they're reading.`,source:`<script lang="ts">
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
`,component:function(e){let t=c(!1);var l=S(),d=o(l);g(d,{onclick:()=>u(t,!0),children:(e,t)=>{s();var n=r(`Save draft`);i(e,n)},$$slots:{default:!0}});var m=p(d,2),_=e=>{h(e,{role:`status`,variant:`outlined`,color:`secondary`,children:(e,t)=>{s();var n=r(`Draft saved.`);i(e,n)},$$slots:{default:!0}})};a(m,e=>{f(t)&&e(_)}),n(l),i(e,l)}}],accessibility:['An alert has `role="alert"`, so screen readers interrupt what they\'re reading to announce it when it appears. Use it for errors and other urgent messages.','For messages that can wait, pass `role="status"`, and screen readers announce it politely.',`Screen readers announce alerts that appear after the page loads. Render an alert when its message becomes true, rather than hiding and showing it with CSS.`],api:[{rows:[{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,default:`"tonal"`,description:`How much attention the alert draws.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color the alert uses.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"md"`,description:`Corner rounding.`},{name:`role`,type:`string`,default:`"alert"`,description:`How screen readers announce it. Use "status" for messages that shouldn't interrupt.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The alert's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the alert. Your classes override the alert's.`},{name:`children`,type:`Snippet`,description:`The message.`}],note:"Every other attribute, event handler and attachment passes through to the alert's `<div>`."}]};export{C as n,w as t};