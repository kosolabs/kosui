import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,O as i,Z as a,at as o,bt as s,ct as c,dt as l,n as u,ot as d,pt as f,r as p,t as m,ut as h,vt as g,xt as _,yt as v}from"./CLlS_O9K.js";import{t as y}from"./Cn0Ge8oG.js";import{n as b,y as x}from"./C5FeLgoE.js";import{n as S}from"./D8OTIuCN.js";var C=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`class`,`variant`,`color`,`shape`]);function w(e,t){v(t,!0);let n=m(t,`el`,15),r=m(t,`variant`,3,`tonal`),i=m(t,`color`,3,`primary`),o=m(t,`shape`,3,`md`),s=u(t,C);{let c=f(()=>x(`p-4`,t.class));y(e,p({role:`alert`,get variant(){return r()},get color(){return i()},get shape(){return o()},get class(){return a(c)}},()=>s,{get el(){return n()},set el(e){n(e)}}))}g()}var T={name:`circle-alert`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`}]],aliases:[`alert-circle`]};T.node;var E=new Set([`$$slots`,`$$events`,`$$legacy`]);function D(e,t){let n=u(t,E);S(e,p(()=>n,{get icon(){return T}}))}var O=r(`<!> <p class="flex-1">Sign-in failed. Check your connection and try again.</p> <!>`,1),k=r(`<div class="flex flex-col items-center gap-3"><!> <!></div>`);function A(e){let r=l(!1);var u=k(),f=o(u);b(f,{variant:`filled`,onclick:()=>h(r,!0),children:(e,r)=>{s();var i=n(`Sign in`);t(e,i)},$$slots:{default:!0}});var p=c(f,2),m=e=>{w(e,{color:`error`,class:`flex items-center gap-3`,children:(e,i)=>{var a=O(),o=d(a);D(o,{class:`shrink-0`});var l=c(o,4);b(l,{variant:`text`,color:`error`,onclick:()=>h(r,!1),children:(e,r)=>{s();var i=n(`Dismiss`);t(e,i)},$$slots:{default:!0}}),t(e,a)},$$slots:{default:!0}})};i(p,e=>{a(r)&&e(m)}),_(u),t(e,u)}var j=r(`<div class="flex flex-col items-center gap-3"><!> <!></div>`);function M(e){let r=l(!1);var u=j(),d=o(u);b(d,{onclick:()=>h(r,!0),children:(e,r)=>{s();var i=n(`Save draft`);t(e,i)},$$slots:{default:!0}});var f=c(d,2),p=e=>{w(e,{role:`status`,variant:`outlined`,color:`secondary`,children:(e,r)=>{s();var i=n(`Draft saved.`);t(e,i)},$$slots:{default:!0}})};i(f,e=>{a(r)&&e(p)}),_(u),t(e,u)}var N=`<script lang="ts">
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
`,P=`<script lang="ts">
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
`,F=e({docs:()=>I}),I={intro:`Alerts show a short, important message, like an error or a change people need to know about.`,examples:[{title:`Error`,description:"Alerts take any content, so add an icon or an action with `class` for the layout. Screen readers announce an alert as soon as it appears.",source:N,component:A},{title:`Status message`,description:`For news that shouldn't interrupt, like a confirmation, use \`role="status"\`: screen readers announce it when they finish what they're reading.`,source:P,component:M}],accessibility:['An alert has `role="alert"`, so screen readers interrupt what they\'re reading to announce it when it appears. Use it for errors and other urgent messages.','For messages that can wait, pass `role="status"`, and screen readers announce it politely.',`Screen readers announce alerts that appear after the page loads. Render an alert when its message becomes true, rather than hiding and showing it with CSS.`],api:[{rows:[{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,default:`"tonal"`,description:`How much attention the alert draws.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color the alert uses.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"md"`,description:`Corner rounding.`},{name:`role`,type:`string`,default:`"alert"`,description:`How screen readers announce it. Use "status" for messages that shouldn't interrupt.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The alert's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the alert. Your classes override the alert's.`},{name:`children`,type:`Snippet`,description:`The message.`}],note:"Every other attribute, event handler and attachment passes through to the alert's `<div>`."}]};export{F as n,w as r,I as t};