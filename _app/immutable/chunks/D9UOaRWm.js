import{n as e}from"./BLXQ4ufn.js";import{Et as t,H as n,L as r,Q as i,Tt as a,gt as o,ht as s,mt as c,n as l,pt as u,r as d,rt as f,tt as p,z as m}from"./ItJrAwJh.js";import{t as h}from"./V05zcF5f.js";import{a as g,n as _}from"./axD4XGDC.js";import{t as v}from"./r2QD1KzZ.js";import{t as y}from"./DUQCn3Id.js";var b={name:`crown`,size:24,node:[[`path`,{d:`M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z`}],[`path`,{d:`M5 21h14`}]]};b.node;var x=new Set([`$$slots`,`$$events`,`$$legacy`]),S=m(`<div class="flex items-center gap-4"><!> <!></div>`),C=e({docs:()=>w}),w={intro:`Badges show a count or status on the corner of another element, like unread messages on an inbox button.`,examples:[{title:`Unread count on an icon button`,description:"On an icon button, use Button's `badge` prop, which puts the badge on the icon's corner rather than the button's, as a NavigationBarItem does. Put the count in the button's name, so screen readers announce it with the button. An empty `badge` hides the badge.",source:`<script lang="ts">
  import { Button } from "#lib/index.js";
  import { Inbox } from "@lucide/svelte";

  let unread = $state(3);
<\/script>

<div class="flex items-center gap-4">
  <Button
    variant="plain"
    icon={Inbox}
    badge={unread ? String(unread) : ""}
    aria-label={unread ? \`Inbox, \${unread} unread\` : "Inbox"}
    onclick={() => (unread = 0)}
  />
  <Button variant="text" onclick={() => unread++}>Receive a message</Button>
</div>
`,component:function(e){let l=c(3);var d=S(),m=i(d);{let e=o(()=>f(l)?String(f(l)):``),t=o(()=>f(l)?`Inbox, ${f(l)} unread`:`Inbox`);_(m,{variant:`plain`,get icon(){return y},get badge(){return f(e)},get"aria-label"(){return f(t)},onclick:()=>u(l,0)})}var h=p(m,2);_(h,{variant:`text`,onclick:()=>s(l),children:(e,t)=>{a();var i=n(`Receive a message`);r(e,i)},$$slots:{default:!0}}),t(d),r(e,d)}},{title:`Status on an avatar`,description:"Pass a `content` snippet to show an icon instead of text.",source:`<script lang="ts">
  import { Avatar, Badge } from "#lib/index.js";
  import { Crown } from "@lucide/svelte";
<\/script>

<Badge variant="filled" color="tertiary" class="px-0.5" title="Premium member">
  <Avatar>AL</Avatar>
  {#snippet content()}
    <Crown size={12} aria-hidden="true" />
  {/snippet}
</Badge>
`,component:function(e){g(e,{variant:`filled`,color:`tertiary`,class:`px-0.5`,title:`Premium member`,content:e=>{{let t=e,n=l({size:12,"aria-hidden":`true`},x);v(t,d(()=>n,{get icon(){return b}}))}},children:(e,t)=>{h(e,{children:(e,t)=>{a();var i=n(`AL`);r(e,i)},$$slots:{default:!0}})},$$slots:{content:!0,default:!0}})}}],accessibility:['A badge is separate text after its element, so a screen reader reads it apart from the element it labels. Put what the badge says in the element\'s name, like `aria-label="Inbox, 3 unread"`, and give the badge `aria-hidden="true"`.',`Don't rely on the badge's color alone to carry meaning; say it in the element's name too.`],api:[{rows:[{name:`content`,type:`string | Snippet`,description:`What the badge shows. When empty, the badge isn't rendered.`},{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,default:`"filled"`,description:`How much attention the badge draws.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"error"`,description:`The theme color the badge uses.`},{name:`verticalAlignment`,type:`"top" | "bottom"`,default:`"top"`,description:`Which edge of the element the badge sits on.`},{name:`horizontalAlignment`,type:`"left" | "right"`,default:`"right"`,description:`Which side of the element the badge sits on.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The badge's `<span>`."},{name:`class`,type:`ClassValue`,description:`Classes for the badge. Your classes override the badge's.`},{name:`children`,type:`Snippet`,description:`The element the badge sits on.`}],note:"Every other attribute, event handler and attachment passes through to the badge's `<span>`."}]};export{C as n,w as t};