import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Ct as r,Et as i,R as a,Tt as o,U as s,bt as c,d as l,n as u,nt as d,r as f,yt as p}from"./CC0BzYSy.js";import{l as m,n as h,r as g}from"./Ds1yStJ7.js";import{t as _}from"./BThGPFft.js";import{t as v}from"./DhCpr2td.js";import{t as y}from"./DYasadVF.js";import{n as b}from"./CIY2Gm12.js";import{t as x}from"./GrGiChdR.js";var S={name:`info`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 16v-4`}],[`path`,{d:`M12 8h.01`}]]};S.node;var C=new Set([`$$slots`,`$$events`,`$$legacy`]);function w(e,t){let n=u(t,C);x(e,f(()=>n,{get icon(){return S}}))}var T=n(`<span class="flex items-center gap-2">Send now <!></span>`),E=n(`<div class="flex flex-wrap items-center gap-2"><!> <!> <!></div>`);function D(e,n){c(n,!0);let r=new m({key:`Enter`,shift:!0});var l=E(),u=t(l);h(u,{get icon(){return v},variant:`plain`,tooltip:`Copy link`});var f=d(u,2);h(f,{variant:`tonal`,tooltip:`Saves a copy you can edit`,children:(e,t)=>{o();var n=s(`Duplicate`);a(e,n)},$$slots:{default:!0}});var g=d(f,2);h(g,{get icon(){return y},variant:`filled`,tooltip:e=>{var n=T(),o=d(t(n));_(o,{get shortcut(){return r}}),i(n),a(e,n)},children:(e,t)=>{o();var n=s(`Send`);a(e,n)},$$slots:{tooltip:!0,default:!0}}),i(l),a(e,l),p()}var O=n(`<p class="max-w-56">Points measure effort, not time. <!></p>`),k=n(`<div class="flex items-center gap-1 text-sm">Estimate: 5 points <!></div>`);function A(e){var n=k(),c=d(t(n));g(c,{click:!0,rich:!0,placement:`bottom-start`,trigger:(e,t=r)=>{h(e,f(t,{get icon(){return w},variant:`plain`,size:`xs`,"aria-label":`About estimates`}))},children:(e,n)=>{var r=O(),c=d(t(r));b(c,{href:`https://en.wikipedia.org/wiki/Story_point`,children:(e,t)=>{o();var n=s(`Read about story points`);a(e,n)},$$slots:{default:!0}}),i(r),a(e,r)},$$slots:{trigger:!0,default:!0}}),i(n),a(e,n)}var j=n(`<button>3–5 business days</button>`),M=n(`<p class="text-sm">Shipping takes <!> after your order is confirmed.</p>`);function N(e){var n=M(),c=d(t(n));g(c,{trigger:(e,t=r)=>{var n=j();l(n,()=>({...t(),type:`button`,class:`cursor-help underline decoration-dotted underline-offset-4`})),a(e,n)},children:(e,t)=>{o();var n=s(`Monday to Friday, excluding public holidays`);a(e,n)},$$slots:{trigger:!0,default:!0}}),o(),i(n),a(e,n)}var P=`<script lang="ts">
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
`,F=`<script lang="ts">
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
`,I=`<script lang="ts">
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
`,L=e({docs:()=>R}),R={intro:"Tooltips show a short label or description when someone hovers over or focuses an element. Buttons take one directly with their `tooltip` prop.",examples:[{title:`Buttons`,description:"A string `tooltip` names an icon-only button and describes a button with a label. A snippet `tooltip` can hold richer content.",source:P,component:D},{title:`Any element`,description:"The `trigger` snippet receives props to spread on any element. Use one that takes keyboard focus, like a `<button>`, so keyboard users can reach the tooltip too.",source:I,component:N},{title:`Click to show`,description:"With `click`, the trigger toggles the tooltip like a disclosure, with `aria-expanded`, and its content comes next in the tab order, so it can hold a link.",source:F,component:A}],accessibility:["A tooltip shows after a short delay when the pointer rests on its trigger, and right away when the trigger gets keyboard focus. While it's open, the trigger's `aria-describedby` points at it.",`The pointer can move onto a tooltip without it closing, and Escape closes it, as WCAG's Content on Hover or Focus requires.`,`Hover works with a mouse or pen on any device, including touchscreen laptops; on touch, a long press shows it.`,"Hover tooltips can't be reached with the keyboard, so keep their content to text. For links or actions, use `click`, or a Popover."],api:[{rows:[{name:`trigger`,type:`Snippet<[TooltipTriggerProps]>`,description:`The element the tooltip belongs to. Spread the props it receives onto that element.`},{name:`children`,type:`Snippet`,description:`The tooltip's content.`},{name:`click`,type:`boolean`,default:`false`,description:`Show and hide on click instead of hover and focus, like a disclosure.`},{name:`rich`,type:`boolean`,default:`false`,description:`A larger surface for more than a short label.`},{name:`delay`,type:`number`,default:`500`,description:`Milliseconds the pointer rests before it shows.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"top"`,description:`Where the tooltip goes. It flips to stay on screen.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the tooltip is showing.`},{name:`anchorEl`,type:`HTMLElement`,description:`The element to sit next to when there's no trigger snippet; show and hide it yourself with show(), hide() and cancel().`},{name:`class`,type:`ClassValue`,description:`Classes for the tooltip.`}],note:"Tooltip takes every Popover prop. Every other attribute passes through to the tooltip's `<div>`."}]};export{L as n,R as t};