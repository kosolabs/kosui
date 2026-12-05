import{n as e}from"./XKyaHtl9.js";import{F as t,H as n,K as r,M as i,Q as a,St as o,Tt as s,U as c,V as l,a as u,bt as d,d as f,dt as p,ft as m,k as h,lt as g,mt as _,n as v,ot as y,pt as b,r as x,rt as S,st as C,t as w,xt as T,yt as E}from"./DE1w6tlj.js";import{b as D,g as O,n as k}from"./CRQpPrUW.js";import{t as A}from"./DaYpUkg0.js";import{n as j}from"./CPVBTvBZ.js";import{t as M}from"./t9en5V-_.js";var N=new Set([`$$slots`,`$$events`,`$$legacy`,`content`,`verticalAlignment`,`horizontalAlignment`,`children`,`el`,`class`,`variant`,`color`]),P=c(`<span><!></span>`),F=c(`<span class="relative inline-flex"><!> <!></span>`);function I(e,a){d(a,!0);let c=w(a,`verticalAlignment`,3,`top`),p=w(a,`horizontalAlignment`,3,`right`),m=w(a,`el`,15),_=w(a,`variant`,3,`filled`),b=w(a,`color`,3,`error`),x=v(a,N);var T=F(),k=y(T);i(k,()=>a.children??s);var A=g(k,2),j=e=>{var s=P();f(s,e=>({class:e,...x}),[()=>D(O({variant:_(),color:b(),shape:`full`}),`absolute inline-flex h-5 min-w-5 items-center justify-center px-1 text-xs tabular-nums`,c()===`top`&&`top-0 -translate-y-1/2`,c()===`bottom`&&`bottom-0 translate-y-1/2`,p()===`left`&&`left-0 -translate-x-1/2`,p()===`right`&&`right-0 translate-x-1/2`,a.class)]);var d=y(s),g=e=>{var t=n(),r=C(t);i(r,()=>a.content),l(e,t)},v=e=>{var n=r();S(()=>t(n,a.content)),l(e,n)};h(d,e=>{typeof a.content==`function`?e(g):e(v,-1)}),o(s),u(s,e=>m(e),()=>m()),l(e,s)};h(A,e=>{a.content&&e(j)}),o(T),l(e,T),E()}var L={name:`bell`,size:24,node:[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`}]]};L.node;var R=new Set([`$$slots`,`$$events`,`$$legacy`]);function z(e,t){let n=v(t,R);j(e,x(()=>n,{get icon(){return L}}))}var B={name:`crown`,size:24,node:[[`path`,{d:`M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z`}],[`path`,{d:`M5 21h14`}]]};B.node;var V=new Set([`$$slots`,`$$events`,`$$legacy`]);function H(e,t){let n=v(t,V);j(e,x(()=>n,{get icon(){return B}}))}function U(e){I(e,{variant:`filled`,color:`tertiary`,class:`px-0.5`,title:`Premium member`,content:e=>{H(e,{size:12,"aria-hidden":`true`})},children:(e,t)=>{A(e,{children:(e,t)=>{T();var n=r(`AL`);l(e,n)},$$slots:{default:!0}})},$$slots:{content:!0,default:!0}})}var W=c(`<div class="flex items-center gap-4"><!> <!></div>`);function G(e){let t=m(3);var n=W(),i=y(n);{let e=_(()=>a(t)?String(a(t)):``);I(i,{get content(){return a(e)},"aria-hidden":`true`,children:(e,n)=>{{let n=_(()=>a(t)?`Inbox, ${a(t)} unread`:`Inbox`);k(e,{variant:`plain`,get icon(){return M},get"aria-label"(){return a(n)},onclick:()=>p(t,0)})}},$$slots:{default:!0}})}var s=g(i,2);k(s,{variant:`text`,onclick:()=>b(t),children:(e,t)=>{T();var n=r(`Receive a message`);l(e,n)},$$slots:{default:!0}}),o(n),l(e,n)}var K=`<script lang="ts">
  import { Avatar, Badge } from "#lib/index.js";
  import { Crown } from "@lucide/svelte";
<\/script>

<Badge variant="filled" color="tertiary" class="px-0.5" title="Premium member">
  <Avatar>AL</Avatar>
  {#snippet content()}
    <Crown size={12} aria-hidden="true" />
  {/snippet}
</Badge>
`,q=`<script lang="ts">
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
`,J=e({docs:()=>Y}),Y={intro:`Badges show a count or status on the corner of another element, like unread messages on an inbox button.`,examples:[{title:`Unread count`,description:"Put the count in the button's name, so screen readers announce it with the button, and hide the badge itself with `aria-hidden`. An empty `content` hides the badge.",source:q,component:G},{title:`Status on an avatar`,description:"Pass a `content` snippet to show an icon instead of text.",source:K,component:U}],accessibility:['A badge is separate text after its element, so a screen reader reads it apart from the element it labels. Put what the badge says in the element\'s name, like `aria-label="Inbox, 3 unread"`, and give the badge `aria-hidden="true"`.',`Don't rely on the badge's color alone to carry meaning; say it in the element's name too.`],api:[{rows:[{name:`content`,type:`string | Snippet`,description:`What the badge shows. When empty, the badge isn't rendered.`},{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,default:`"filled"`,description:`How much attention the badge draws.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"error"`,description:`The theme color the badge uses.`},{name:`verticalAlignment`,type:`"top" | "bottom"`,default:`"top"`,description:`Which edge of the element the badge sits on.`},{name:`horizontalAlignment`,type:`"left" | "right"`,default:`"right"`,description:`Which side of the element the badge sits on.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The badge's `<span>`."},{name:`class`,type:`ClassValue`,description:`Classes for the badge. Your classes override the badge's.`},{name:`children`,type:`Snippet`,description:`The element the badge sits on.`}],note:"Every other attribute, event handler and attachment passes through to the badge's `<span>`."}]};export{I as i,J as n,z as r,Y as t};