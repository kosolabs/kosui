import{n as e}from"./BLXQ4ufn.js";import{$ as h,Dt as l,Et as d,H as i,L as a,O as o,Q as s,mt as c,n,pt as u,r,rt as f,tt as p,z as m}from"./Cbzvd-rd.js";import{t}from"./I7Bv2okS.js";import{n as g}from"./B8bGonwP.js";import{t as _}from"./sp4MCs4t.js";var v={name:`circle-exclamation-point`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`}]],aliases:[`alert-circle`,`circle-alert`]};v.node;var y=new Set([`$$slots`,`$$events`,`$$legacy`]),b=m(`<!> <p class="flex-1">Sign-in failed. Check your connection and try again.</p> <!>`,1),x=m(`<div class="flex flex-col items-center gap-3"><!> <!></div>`),S=m(`<div class="flex flex-col items-center gap-3"><!> <!></div>`),C=e({docs:()=>w}),w={intro:`Alerts show a short, important message, like an error or a change people need to know about.`,examples:[{title:`Error`,description:"Alerts take any content, so add an icon or an action with `class` for the layout. Screen readers announce an alert as soon as it appears.",source:`<script lang="ts">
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
`,component:function(e){let m=c(!1);var S=x(),C=s(S);g(C,{variant:`filled`,onclick:()=>u(m,!0),children:(e,h)=>{d();var l=i(`Sign in`);a(e,l)},$$slots:{default:!0}});var w=p(C,2),T=e=>{t(e,{color:`error`,class:`flex items-center gap-3`,children:(e,l)=>{var o=b(),s=h(o);{let e=n({class:`shrink-0`},y);_(s,r(()=>e,{get icon(){return v}}))}var c=p(s,4);g(c,{variant:`text`,color:`error`,onclick:()=>u(m,!1),children:(e,h)=>{d();var l=i(`Dismiss`);a(e,l)},$$slots:{default:!0}}),a(e,o)},$$slots:{default:!0}})};o(w,e=>{f(m)&&e(T)}),l(S),a(e,S)}},{title:`Status message`,description:`For news that shouldn't interrupt, like a confirmation, use \`role="status"\`: screen readers announce it when they finish what they're reading.`,source:`<script lang="ts">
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
`,component:function(e){let h=c(!1);var n=S(),r=s(n);g(r,{onclick:()=>u(h,!0),children:(e,h)=>{d();var l=i(`Save draft`);a(e,l)},$$slots:{default:!0}});var m=p(r,2),_=e=>{t(e,{role:`status`,variant:`outlined`,color:`secondary`,children:(e,h)=>{d();var l=i(`Draft saved.`);a(e,l)},$$slots:{default:!0}})};o(m,e=>{f(h)&&e(_)}),l(n),a(e,n)}}],accessibility:['An alert has `role="alert"`, so screen readers interrupt what they\'re reading to announce it when it appears. Use it for errors and other urgent messages.','For messages that can wait, pass `role="status"`, and screen readers announce it politely.',`Screen readers announce alerts that appear after the page loads. Render an alert when its message becomes true, rather than hiding and showing it with CSS.`],api:[{rows:[{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,default:`"tonal"`,description:`How much attention the alert draws.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The theme color the alert uses.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"md"`,description:`Corner rounding.`},{name:`role`,type:`string`,default:`"alert"`,description:`How screen readers announce it. Use "status" for messages that shouldn't interrupt.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The alert's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the alert. Your classes override the alert's.`},{name:`children`,type:`Snippet`,description:`The message.`}],note:"Every other attribute, event handler and attachment passes through to the alert's `<div>`."}]};export{C as n,w as t};