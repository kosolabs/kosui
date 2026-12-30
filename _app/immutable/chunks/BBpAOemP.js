import{n as e}from"./BLXQ4ufn.js";import{Dt as _,Et as s,H as c,L as i,Q as a,bt as o,n,r,tt as l,u,wt as m,xt as f,z as p}from"./BfAz6tnD.js";import{d,n as h,r as g}from"./gkDgEVcP.js";import{t}from"./CA-SRG-2.js";import{n as v}from"./T4tCfxon.js";import{t as y}from"./sOYGKpdm.js";import{n as b}from"./BE41KDeC.js";import{t as x}from"./o8BwM5Yy.js";var S={name:`info`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 16v-4`}],[`path`,{d:`M12 8h.01`}]]};S.node;var C=new Set([`$$slots`,`$$events`,`$$legacy`]);function w(e,_){let s=n(_,C);x(e,r(()=>s,{get icon(){return S}}))}var T=p(`<span class="flex items-center gap-2">Send now <!></span>`),E=p(`<div class="flex flex-wrap items-center gap-2"><!> <!> <!></div>`),D=p(`<p class="max-w-56">Points measure effort, not time. <!></p>`),O=p(`<div class="flex items-center gap-1 text-sm">Estimate: 5 points <!></div>`),k=p(`<button>3–5 business days</button>`),A=p(`<p class="text-sm">Shipping takes <!> after your order is confirmed.</p>`),j=e({docs:()=>M}),M={intro:"Tooltips show a short label or description when someone hovers over or focuses an element. Buttons take one directly with their `tooltip` prop.",examples:[{title:`Buttons`,description:"A string `tooltip` names an icon-only button and describes a button with a label. A snippet `tooltip` can hold richer content.",source:`<script lang="ts">
  import { Button, Shortcut, ShortcutHint } from "#lib/index.js";
  import { Copy, Send } from "@lucide/svelte";

  const send = new Shortcut({ key: "Enter", shift: true });
<\/script>

<div class="flex flex-wrap items-center gap-2">
  <Button icon={Copy} variant="plain" tooltip="Copy link" />
  <Button variant="tonal" tooltip="Saves a copy you can edit">Duplicate</Button>
  <Button icon={Send} variant="filled">
    Send
    {#snippet tooltip()}
      <span class="flex items-center gap-2">
        Send now
        <ShortcutHint shortcut={send} />
      </span>
    {/snippet}
  </Button>
</div>
`,component:function(e,n){f(n,!0);let r=new d({key:`Enter`,shift:!0});var u=E(),m=a(u);h(m,{get icon(){return v},variant:`plain`,tooltip:`Copy link`});var p=l(m,2);h(p,{variant:`tonal`,tooltip:`Saves a copy you can edit`,children:(e,_)=>{s();var a=c(`Duplicate`);i(e,a)},$$slots:{default:!0}});var g=l(p,2);h(g,{get icon(){return y},variant:`filled`,tooltip:e=>{var s=T(),c=l(a(s));t(c,{get shortcut(){return r}}),_(s),i(e,s)},children:(e,_)=>{s();var a=c(`Send`);i(e,a)},$$slots:{tooltip:!0,default:!0}}),_(u),i(e,u),o()}},{title:`Any element`,description:"The `trigger` snippet receives props to spread on any element. Use one that takes keyboard focus, like a `<button>`, so keyboard users can reach the tooltip too.",source:`<script lang="ts">
  import { Tooltip } from "#lib/index.js";
<\/script>

<p class="text-sm">
  Shipping takes
  <Tooltip>
    {#snippet trigger(props)}
      <button
        {...props}
        type="button"
        class="cursor-help underline decoration-dotted underline-offset-4"
      >
        3–5 business days
      </button>
    {/snippet}
    Monday to Friday, excluding public holidays
  </Tooltip>
  after your order is confirmed.
</p>
`,component:function(e){var o=A(),n=l(a(o));g(n,{trigger:(e,_=m)=>{var s=k();u(s,()=>({..._(),type:`button`,class:`cursor-help underline decoration-dotted underline-offset-4`})),i(e,s)},children:(e,_)=>{s();var a=c(`Monday to Friday, excluding public holidays`);i(e,a)},$$slots:{trigger:!0,default:!0}}),s(),_(o),i(e,o)}},{title:`Click to show`,description:"With `click`, the trigger toggles the tooltip like a disclosure, with `aria-expanded`, and its content comes next in the tab order, so it can hold a link.",source:`<script lang="ts">
  import { Button, Link, Tooltip } from "#lib/index.js";
  import { Info } from "@lucide/svelte";
<\/script>

<div class="flex items-center gap-1 text-sm">
  Estimate: 5 points
  <Tooltip click rich placement="bottom-start">
    {#snippet trigger(props)}
      <Button
        {...props}
        icon={Info}
        variant="plain"
        size="xs"
        aria-label="About estimates"
      />
    {/snippet}
    <p class="max-w-56">
      Points measure effort, not time.
      <Link href="https://en.wikipedia.org/wiki/Story_point">
        Read about story points
      </Link>
    </p>
  </Tooltip>
</div>
`,component:function(e){var o=O(),n=l(a(o));g(n,{click:!0,rich:!0,placement:`bottom-start`,trigger:(e,_=m)=>{h(e,r(_,{get icon(){return w},variant:`plain`,size:`xs`,"aria-label":`About estimates`}))},children:(e,o)=>{var n=D(),r=l(a(n));b(r,{href:`https://en.wikipedia.org/wiki/Story_point`,children:(e,_)=>{s();var a=c(`Read about story points`);i(e,a)},$$slots:{default:!0}}),_(n),i(e,n)},$$slots:{trigger:!0,default:!0}}),_(o),i(e,o)}}],accessibility:["A tooltip shows after a short delay when the pointer rests on its trigger, and right away when the trigger gets keyboard focus. While it's open, the trigger's `aria-describedby` points at it.",`The pointer can move onto a tooltip without it closing, and Escape closes it, as WCAG's Content on Hover or Focus requires.`,`Hover works with a mouse or pen on any device, including touchscreen laptops; on touch, a long press shows it.`,"Hover tooltips can't be reached with the keyboard, so keep their content to text. For links or actions, use `click`, or a Popover."],api:[{rows:[{name:`trigger`,type:`Snippet<[TooltipTriggerProps]>`,description:`The element the tooltip belongs to. Spread the props it receives onto that element.`},{name:`children`,type:`Snippet`,description:`The tooltip's content.`},{name:`click`,type:`boolean`,default:`false`,description:`Show and hide on click instead of hover and focus, like a disclosure.`},{name:`rich`,type:`boolean`,default:`false`,description:`A larger surface for more than a short label.`},{name:`delay`,type:`number`,default:`500`,description:`Milliseconds the pointer rests before it shows.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"top"`,description:`Where the tooltip goes. It flips to stay on screen.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the tooltip is showing.`},{name:`anchorEl`,type:`HTMLElement`,description:`The element to sit next to when there's no trigger snippet; show and hide it yourself with show(), hide() and cancel().`},{name:`class`,type:`ClassValue`,description:`Classes for the tooltip.`}],note:"Tooltip takes every Popover prop. Every other attribute passes through to the tooltip's `<div>`."}]};export{j as n,M as t};