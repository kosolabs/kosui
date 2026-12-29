import{n}from"./BLXQ4ufn.js";import{$ as v,B as e,Et as r,I as i,N as a,Q as _,R as s,Tt as c,V as l,Z as u,et as d,ft as f,lt as p,nt as m,pt as h}from"./5qOUCoW0.js";import{n as g,o}from"./CDzUtwvK.js";import{t}from"./BPYvTnca.js";import{t as y}from"./BjzDV330.js";var b=s(`<label class="flex items-center justify-between gap-6">Show done tasks <!></label> <label class="flex items-center justify-between gap-6">Show archived tasks <!></label>`,1),x=s(`<div class="flex flex-col items-center gap-3"><!> <!> <p class="text-sm"> </p></div>`),S=n({docs:()=>C}),C={intro:`Popovers float content next to the element that opened it, above the rest of the page. Tooltip, Menu and Autocomplete are built on Popover; use it directly for anything else, like a small panel of settings.`,examples:[{title:`Settings panel`,description:'For interactive content, give the popover `role="dialog"` and a name, and give its trigger `aria-expanded` and `aria-controls`. Escape closes it and returns focus to the trigger, and a click outside closes it.',source:`<script lang="ts">
  import { Button, Popover, Switch } from "#lib/index.js";
  import { SlidersHorizontal } from "@lucide/svelte";

  const id = $props.id();
  let open = $state(false);
  let anchorEl: HTMLElement | undefined = $state();
  let showDone = $state(true);
  let showArchived = $state(false);
<\/script>

<div class="flex flex-col items-center gap-3">
  <Button
    bind:el={anchorEl}
    icon={SlidersHorizontal}
    aria-expanded={open}
    aria-controls="{id}-panel"
    onclick={() => (open = !open)}
  >
    View options
  </Button>
  <Popover
    bind:open
    {anchorEl}
    id="{id}-panel"
    placement="bottom-start"
    role="dialog"
    aria-label="View options"
    class="flex flex-col gap-3 rounded-md border bg-m3-surface-container p-4 text-sm shadow"
  >
    <label class="flex items-center justify-between gap-6">
      Show done tasks
      <Switch bind:checked={showDone} />
    </label>
    <label class="flex items-center justify-between gap-6">
      Show archived tasks
      <Switch bind:checked={showArchived} />
    </label>
  </Popover>
  <p class="text-sm">
    Showing {showDone ? "done" : "no done"} and {showArchived
      ? "archived"
      : "no archived"} tasks
  </p>
</div>
`,component:function(n){let s=e(),S=h(!1),C=h(void 0),w=h(!0),T=h(!1);var E=x(),D=u(E);g(D,{get icon(){return y},get"aria-expanded"(){return m(S)},get"aria-controls"(){return`${s}-panel`},onclick:()=>f(S,!m(S)),get el(){return m(C)},set el(n){f(C,n,!0)},children:(n,v)=>{c();var e=l(`View options`);i(n,e)},$$slots:{default:!0}});var O=d(D,2);o(O,{get anchorEl(){return m(C)},get id(){return`${s}-panel`},placement:`bottom-start`,role:`dialog`,"aria-label":`View options`,class:`flex flex-col gap-3 rounded-md border bg-m3-surface-container p-4 text-sm shadow`,get open(){return m(S)},set open(n){f(S,n,!0)},children:(n,v)=>{var e=b(),a=_(e),s=d(u(a));t(s,{get checked(){return m(w)},set checked(n){f(w,n,!0)}}),r(a);var c=d(a,2),l=d(u(c));t(l,{get checked(){return m(T)},set checked(n){f(T,n,!0)}}),r(c),i(n,e)},$$slots:{default:!0}});var k=d(O,2),A=v(k);r(E),p(()=>a(A,`Showing ${m(w)?`done`:`no done`} and ${m(T)?`archived`:`no archived`} tasks`)),i(n,E)}}],accessibility:[`Popover renders in the browser's top layer with the Popover API, so it sits above everything without moving in the DOM. Place it right after its trigger, so it comes next in the tab order.`,"Popover adds no role. Give it one that matches its content: `dialog` for a panel of controls, or use Tooltip, Menu or Autocomplete, which set their own.",'Escape closes the most recently opened popover and moves focus back to its anchor. Clicking outside the popover and its anchor closes it, and that click goes no further, so it can\'t also press whatever is underneath. The exceptions are tooltips, and clicks inside the `role="toolbar"` that holds the anchor: those carry on as usual, so one click on another toolbar button both closes the popover and presses that button.',`Popovers don't animate when reduced motion is requested.`],api:[{rows:[{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the popover is showing. Escape and clicks outside set it to false.`},{name:`anchorEl`,type:`HTMLElement`,description:`The element the popover sits next to, and gets focus back on Escape.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"top"`,description:`Where the popover goes, positioned with CSS anchor positioning. It flips to the other side and shifts along the edge to stay on screen.`},{name:`onKeydownWhileOpen`,type:`(event: KeyboardEvent) => void`,description:`Called for every key pressed anywhere while the popover is open, for keyboard navigation like a menu's.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The popover's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the popover. It has no styles of its own beyond the browser's.`},{name:`children`,type:`Snippet`,description:`The popover's content.`}],note:"Every other attribute, event handler and attachment passes through to the popover's `<div>`, and clicks inside it bubble like any other element's."}]};export{S as n,C as t};