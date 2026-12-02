import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,O as i,P as a,V as o,Z as s,a as c,at as l,bt as u,ct as d,d as f,dt as p,ft as m,j as h,n as g,nt as _,ot as v,pt as y,r as b,t as x,ut as S,vt as C,wt as w,xt as T,yt as E}from"./CLlS_O9K.js";import{h as D,n as O,y as k}from"./C5FeLgoE.js";import{t as A}from"./97EoyBNU.js";import{n as j}from"./D8OTIuCN.js";import{t as M}from"./Bw7r22Tb.js";var N=new Set([`$$slots`,`$$events`,`$$legacy`,`content`,`verticalAlignment`,`horizontalAlignment`,`children`,`el`,`class`,`variant`,`color`]),P=r(`<span><!></span>`),F=r(`<span class="relative inline-flex"><!> <!></span>`);function I(e,r){E(r,!0);let s=x(r,`verticalAlignment`,3,`top`),u=x(r,`horizontalAlignment`,3,`right`),p=x(r,`el`,15),m=x(r,`variant`,3,`filled`),y=x(r,`color`,3,`error`),b=g(r,N);var S=F(),O=l(S);h(O,()=>r.children??w);var A=d(O,2),j=e=>{var d=P();f(d,e=>({class:e,...b}),[()=>k(D({variant:m(),color:y(),shape:`full`}),`absolute inline-flex h-5 min-w-5 items-center justify-center px-1 text-xs tabular-nums`,s()===`top`&&`top-0 -translate-y-1/2`,s()===`bottom`&&`bottom-0 translate-y-1/2`,u()===`left`&&`left-0 -translate-x-1/2`,u()===`right`&&`right-0 translate-x-1/2`,r.class)]);var g=l(d),x=e=>{var n=o(),i=v(n);h(i,()=>r.content),t(e,n)},S=e=>{var i=n();_(()=>a(i,r.content)),t(e,i)};i(g,e=>{typeof r.content==`function`?e(x):e(S,-1)}),T(d),c(d,e=>p(e),()=>p()),t(e,d)};i(A,e=>{r.content&&e(j)}),T(S),t(e,S),C()}var L={name:`bell`,size:24,node:[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`}]]};L.node;var R=new Set([`$$slots`,`$$events`,`$$legacy`]);function z(e,t){let n=g(t,R);j(e,b(()=>n,{get icon(){return L}}))}var B={name:`crown`,size:24,node:[[`path`,{d:`M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z`}],[`path`,{d:`M5 21h14`}]]};B.node;var V=new Set([`$$slots`,`$$events`,`$$legacy`]);function H(e,t){let n=g(t,V);j(e,b(()=>n,{get icon(){return B}}))}function U(e){I(e,{variant:`filled`,color:`tertiary`,class:`px-0.5`,title:`Premium member`,content:e=>{H(e,{size:12,"aria-hidden":`true`})},children:(e,r)=>{A(e,{children:(e,r)=>{u();var i=n(`AL`);t(e,i)},$$slots:{default:!0}})},$$slots:{content:!0,default:!0}})}var W=r(`<div class="flex items-center gap-4"><!> <!></div>`);function G(e){let r=p(3);var i=W(),a=l(i);{let e=y(()=>s(r)?String(s(r)):``);I(a,{get content(){return s(e)},"aria-hidden":`true`,children:(e,t)=>{{let t=y(()=>s(r)?`Inbox, ${s(r)} unread`:`Inbox`);O(e,{variant:`plain`,get icon(){return M},get"aria-label"(){return s(t)},onclick:()=>S(r,0)})}},$$slots:{default:!0}})}var o=d(a,2);O(o,{variant:`text`,onclick:()=>m(r),children:(e,r)=>{u();var i=n(`Receive a message`);t(e,i)},$$slots:{default:!0}}),T(i),t(e,i)}var K=`<script lang="ts">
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