import{n as e}from"./XKyaHtl9.js";import{K as t,Q as n,St as r,U as i,V as a,dt as o,ft as s,lt as c,mt as l,n as u,ot as d,pt as f,r as p,xt as m}from"./DE1w6tlj.js";import{t as h}from"./DaYpUkg0.js";import{t as g}from"./CyFcYhOe.js";import{t as _}from"./Dfxenz29.js";import{n as v}from"./CRQpPrUW.js";import{t as y}from"./Drt4GhGO.js";var b={name:`crown`,size:24,node:[[`path`,{d:`M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z`}],[`path`,{d:`M5 21h14`}]]};b.node;var x=new Set([`$$slots`,`$$events`,`$$legacy`]);function S(e,t){let n=u(t,x);_(e,p(()=>n,{get icon(){return b}}))}function C(e){g(e,{variant:`filled`,color:`tertiary`,class:`px-0.5`,title:`Premium member`,content:e=>{S(e,{size:12,"aria-hidden":`true`})},children:(e,n)=>{h(e,{children:(e,n)=>{m();var r=t(`AL`);a(e,r)},$$slots:{default:!0}})},$$slots:{content:!0,default:!0}})}var w=i(`<div class="flex items-center gap-4"><!> <!></div>`);function T(e){let i=s(3);var u=w(),p=d(u);{let e=l(()=>n(i)?String(n(i)):``);g(p,{get content(){return n(e)},"aria-hidden":`true`,children:(e,t)=>{{let t=l(()=>n(i)?`Inbox, ${n(i)} unread`:`Inbox`);v(e,{variant:`plain`,get icon(){return y},get"aria-label"(){return n(t)},onclick:()=>o(i,0)})}},$$slots:{default:!0}})}var h=c(p,2);v(h,{variant:`text`,onclick:()=>f(i),children:(e,n)=>{m();var r=t(`Receive a message`);a(e,r)},$$slots:{default:!0}}),r(u),a(e,u)}var E=`<script lang="ts">
  import { Avatar, Badge } from "#lib/index.js";
  import { Crown } from "@lucide/svelte";
<\/script>

<Badge variant="filled" color="tertiary" class="px-0.5" title="Premium member">
  <Avatar>AL</Avatar>
  {#snippet content()}
    <Crown size={12} aria-hidden="true" />
  {/snippet}
</Badge>
`,D=`<script lang="ts">
  import { Badge, Button } from "#lib/index.js";
  import { Inbox } from "@lucide/svelte";

  let unread = $state(3);
<\/script>

<div class="flex items-center gap-4">
  <Badge content={unread ? String(unread) : ""} aria-hidden="true">
    <Button
      variant="plain"
      icon={Inbox}
      aria-label={unread ? \`Inbox, \${unread} unread\` : "Inbox"}
      onclick={() => (unread = 0)}
    />
  </Badge>
  <Button variant="text" onclick={() => unread++}>Receive a message</Button>
</div>
`,O=e({docs:()=>k}),k={intro:`Badges show a count or status on the corner of another element, like unread messages on an inbox button.`,examples:[{title:`Unread count`,description:"Put the count in the button's name, so screen readers announce it with the button, and hide the badge itself with `aria-hidden`. An empty `content` hides the badge.",source:D,component:T},{title:`Status on an avatar`,description:"Pass a `content` snippet to show an icon instead of text.",source:E,component:C}],accessibility:['A badge is separate text after its element, so a screen reader reads it apart from the element it labels. Put what the badge says in the element\'s name, like `aria-label="Inbox, 3 unread"`, and give the badge `aria-hidden="true"`.',`Don't rely on the badge's color alone to carry meaning; say it in the element's name too.`],api:[{rows:[{name:`content`,type:`string | Snippet`,description:`What the badge shows. When empty, the badge isn't rendered.`},{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,default:`"filled"`,description:`How much attention the badge draws.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"error"`,description:`The theme color the badge uses.`},{name:`verticalAlignment`,type:`"top" | "bottom"`,default:`"top"`,description:`Which edge of the element the badge sits on.`},{name:`horizontalAlignment`,type:`"left" | "right"`,default:`"right"`,description:`Which side of the element the badge sits on.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The badge's `<span>`."},{name:`class`,type:`ClassValue`,description:`Classes for the badge. Your classes override the badge's.`},{name:`children`,type:`Snippet`,description:`The element the badge sits on.`}],note:"Every other attribute, event handler and attachment passes through to the badge's `<span>`."}]};export{O as n,k as t};