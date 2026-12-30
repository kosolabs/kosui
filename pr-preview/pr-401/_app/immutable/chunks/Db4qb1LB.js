import{n as e}from"./BLXQ4ufn.js";import{Ct as _,Et as f,I as m,R as i,Tt as a,V as o,Z as s,bt as c,et as l,n,r,u,yt as p}from"./5qOUCoW0.js";import{d,n as h,r as g}from"./CDzUtwvK.js";import{t}from"./CV_BwdF0.js";import{t as v}from"./BtceLJO8.js";import{t as y}from"./BzMJnVbP.js";import{n as b}from"./ZJUhpwdn.js";import{t as x}from"./BTmhJeIi.js";var S={name:`info`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 16v-4`}],[`path`,{d:`M12 8h.01`}]]};S.node;var C=new Set([`$$slots`,`$$events`,`$$legacy`]);function w(e,_){let f=n(_,C);x(e,r(()=>f,{get icon(){return S}}))}var T=i(`<span class="flex items-center gap-2">Send now <!></span>`),E=i(`<div class="flex flex-wrap items-center gap-2"><!> <!> <!></div>`),D=i(`<p class="max-w-56">Points measure effort, not time. <!></p>`),O=i(`<div class="flex items-center gap-1 text-sm">Estimate: 5 points <!></div>`),k=i(`<button>3–5 business days</button>`),A=i(`<p class="text-sm">Shipping takes <!> after your order is confirmed.</p>`),j=e({docs:()=>M}),M={intro:"Tooltips show a short label or description when someone hovers over or focuses an element. Buttons take one directly with their `tooltip` prop.",examples:[{title:`Buttons`,description:"A string `tooltip` names an icon-only button and describes a button with a label. A snippet `tooltip` can hold richer content.",source:`<script lang="ts">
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
`,component:function(e,_){c(_,!0);let i=new d({key:`Enter`,shift:!0});var n=E(),r=s(n);h(r,{get icon(){return v},variant:`plain`,tooltip:`Copy link`});var u=l(r,2);h(u,{variant:`tonal`,tooltip:`Saves a copy you can edit`,children:(e,_)=>{a();var f=o(`Duplicate`);m(e,f)},$$slots:{default:!0}});var g=l(u,2);h(g,{get icon(){return y},variant:`filled`,tooltip:e=>{var _=T(),a=l(s(_));t(a,{get shortcut(){return i}}),f(_),m(e,_)},children:(e,_)=>{a();var f=o(`Send`);m(e,f)},$$slots:{tooltip:!0,default:!0}}),f(n),m(e,n),p()}},{title:`Any element`,description:"The `trigger` snippet receives props to spread on any element. Use one that takes keyboard focus, like a `<button>`, so keyboard users can reach the tooltip too.",source:`<script lang="ts">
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
`,component:function(e){var i=A(),c=l(s(i));g(c,{trigger:(e,f=_)=>{var i=k();u(i,()=>({...f(),type:`button`,class:`cursor-help underline decoration-dotted underline-offset-4`})),m(e,i)},children:(e,_)=>{a();var f=o(`Monday to Friday, excluding public holidays`);m(e,f)},$$slots:{trigger:!0,default:!0}}),a(),f(i),m(e,i)}},{title:`Click to show`,description:"With `click`, the trigger toggles the tooltip like a disclosure, with `aria-expanded`, and its content comes next in the tab order, so it can hold a link.",source:`<script lang="ts">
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
`,component:function(e){var i=O(),c=l(s(i));g(c,{click:!0,rich:!0,placement:`bottom-start`,trigger:(e,f=_)=>{h(e,r(f,{get icon(){return w},variant:`plain`,size:`xs`,"aria-label":`About estimates`}))},children:(e,_)=>{var i=D(),c=l(s(i));b(c,{href:`https://en.wikipedia.org/wiki/Story_point`,children:(e,_)=>{a();var f=o(`Read about story points`);m(e,f)},$$slots:{default:!0}}),f(i),m(e,i)},$$slots:{trigger:!0,default:!0}}),f(i),m(e,i)}}],accessibility:["A tooltip shows after a short delay when the pointer rests on its trigger, and right away when the trigger gets keyboard focus. While it's open, the trigger's `aria-describedby` points at it.",`The pointer can move onto a tooltip without it closing, and Escape closes it, as WCAG's Content on Hover or Focus requires.`,`Hover works with a mouse or pen on any device, including touchscreen laptops; on touch, a long press shows it.`,"Hover tooltips can't be reached with the keyboard, so keep their content to text. For links or actions, use `click`, or a Popover."],api:[{rows:[{name:`trigger`,type:`Snippet<[TooltipTriggerProps]>`,description:`The element the tooltip belongs to. Spread the props it receives onto that element.`},{name:`children`,type:`Snippet`,description:`The tooltip's content.`},{name:`click`,type:`boolean`,default:`false`,description:`Show and hide on click instead of hover and focus, like a disclosure.`},{name:`rich`,type:`boolean`,default:`false`,description:`A larger surface for more than a short label.`},{name:`delay`,type:`number`,default:`500`,description:`Milliseconds the pointer rests before it shows.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"top"`,description:`Where the tooltip goes. It flips to stay on screen.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the tooltip is showing.`},{name:`anchorEl`,type:`HTMLElement`,description:`The element to sit next to when there's no trigger snippet; show and hide it yourself with show(), hide() and cancel().`},{name:`class`,type:`ClassValue`,description:`Classes for the tooltip.`}],note:"Tooltip takes every Popover prop. Every other attribute passes through to the tooltip's `<div>`."}]};export{j as n,M as t};