import{n as e}from"./XKyaHtl9.js";import{K as t,Q as n,St as r,U as i,V as a,bt as o,dt as s,ft as c,k as l,lt as u,mt as d,n as f,ot as p,r as m,st as h,t as g,xt as _,yt as v}from"./DE1w6tlj.js";import{t as y}from"./CpLYwSSs.js";import{n as b,y as x}from"./LIkNkBxK.js";import{n as S}from"./D9TZYLZ9.js";var C=new Set([`$$slots`,`$$events`,`$$legacy`,`el`,`class`,`variant`,`color`,`shape`]);function w(e,t){o(t,!0);let r=g(t,`el`,15),i=g(t,`variant`,3,`tonal`),a=g(t,`color`,3,`primary`),s=g(t,`shape`,3,`md`),c=f(t,C);{let o=d(()=>x(`p-4`,t.class));y(e,m({role:`alert`,get variant(){return i()},get color(){return a()},get shape(){return s()},get class(){return n(o)}},()=>c,{get el(){return r()},set el(e){r(e)}}))}v()}var T={name:`circle-alert`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`}]],aliases:[`alert-circle`]};T.node;var E=new Set([`$$slots`,`$$events`,`$$legacy`]);function D(e,t){let n=f(t,E);S(e,m(()=>n,{get icon(){return T}}))}var O=i(`<!> <p class="flex-1">Sign-in failed. Check your connection and try again.</p> <!>`,1),k=i(`<div class="flex flex-col items-center gap-3"><!> <!></div>`);function A(e){let i=c(!1);var o=k(),d=p(o);b(d,{variant:`filled`,onclick:()=>s(i,!0),children:(e,n)=>{_();var r=t(`Sign in`);a(e,r)},$$slots:{default:!0}});var f=u(d,2),m=e=>{w(e,{color:`error`,class:`flex items-center gap-3`,children:(e,n)=>{var r=O(),o=h(r);D(o,{class:`shrink-0`});var c=u(o,4);b(c,{variant:`text`,color:`error`,onclick:()=>s(i,!1),children:(e,n)=>{_();var r=t(`Dismiss`);a(e,r)},$$slots:{default:!0}}),a(e,r)},$$slots:{default:!0}})};l(f,e=>{n(i)&&e(m)}),r(o),a(e,o)}var j=i(`<div class="flex flex-col items-center gap-3"><!> <!></div>`);function M(e){let i=c(!1);var o=j(),d=p(o);b(d,{onclick:()=>s(i,!0),children:(e,n)=>{_();var r=t(`Save draft`);a(e,r)},$$slots:{default:!0}});var f=u(d,2),m=e=>{w(e,{role:`status`,variant:`outlined`,color:`secondary`,children:(e,n)=>{_();var r=t(`Draft saved.`);a(e,r)},$$slots:{default:!0}})};l(f,e=>{n(i)&&e(m)}),r(o),a(e,o)}var N=`<script lang="ts">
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