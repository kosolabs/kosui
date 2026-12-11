import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as r,R as i,Tt as a,U as o,gt as s,ht as c,it as l,mt as u,n as d,nt as f,pt as p,r as m}from"./CC0BzYSy.js";import{t as h}from"./DY6Y9sC4.js";import{t as g}from"./C9NMqYsY.js";import{t as _}from"./GrGiChdR.js";import{n as v}from"./Ds1yStJ7.js";import{t as y}from"./Cxq9HCmC.js";var b={name:`crown`,size:24,node:[[`path`,{d:`M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z`}],[`path`,{d:`M5 21h14`}]]};b.node;var x=new Set([`$$slots`,`$$events`,`$$legacy`]);function S(e,t){let n=d(t,x);_(e,m(()=>n,{get icon(){return b}}))}function C(e){g(e,{variant:`filled`,color:`tertiary`,class:`px-0.5`,title:`Premium member`,content:e=>{S(e,{size:12,"aria-hidden":`true`})},children:(e,t)=>{h(e,{children:(e,t)=>{a();var n=o(`AL`);i(e,n)},$$slots:{default:!0}})},$$slots:{content:!0,default:!0}})}var w=n(`<div class="flex items-center gap-4"><!> <!></div>`);function T(e){let n=u(3);var d=w(),m=t(d);{let e=s(()=>l(n)?String(l(n)):``);g(m,{get content(){return l(e)},"aria-hidden":`true`,children:(e,t)=>{{let t=s(()=>l(n)?`Inbox, ${l(n)} unread`:`Inbox`);v(e,{variant:`plain`,get icon(){return y},get"aria-label"(){return l(t)},onclick:()=>p(n,0)})}},$$slots:{default:!0}})}var h=f(m,2);v(h,{variant:`text`,onclick:()=>c(n),children:(e,t)=>{a();var n=o(`Receive a message`);i(e,n)},$$slots:{default:!0}}),r(d),i(e,d)}var E=`<script lang="ts">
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