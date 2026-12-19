import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,Et as i,F as a,H as o,R as s,U as c,dt as l,et as u,ht as d,it as f,mt as p,nt as m,tt as h}from"./DaaopOMg.js";import{a as g,n as _}from"./Dtu5FW1l.js";import{t as v}from"./DpieY_4-.js";import{t as y}from"./DR3JEGh9.js";var b=n(`<label class="flex items-center justify-between gap-6">Show done tasks <!></label> <label class="flex items-center justify-between gap-6">Show archived tasks <!></label>`,1),x=n(`<div class="flex flex-col items-center gap-3"><!> <!> <p class="text-sm"> </p></div>`);function S(e){let n=o(),S=d(!1),C=d(void 0),w=d(!0),T=d(!1);var E=x(),D=t(E);_(D,{get icon(){return y},get"aria-expanded"(){return f(S)},get"aria-controls"(){return`${n}-panel`},onclick:()=>p(S,!f(S)),get el(){return f(C)},set el(e){p(C,e,!0)},children:(e,t)=>{i();var n=c(`View options`);s(e,n)},$$slots:{default:!0}});var O=m(D,2);g(O,{get anchorEl(){return f(C)},get id(){return`${n}-panel`},placement:`bottom-start`,role:`dialog`,"aria-label":`View options`,class:`flex flex-col gap-3 rounded-md border bg-m3-surface-container p-4 text-sm shadow`,get open(){return f(S)},set open(e){p(S,e,!0)},children:(e,n)=>{var i=b(),a=u(i),o=m(t(a));v(o,{get checked(){return f(w)},set checked(e){p(w,e,!0)}}),r(a);var c=m(a,2),l=m(t(c));v(l,{get checked(){return f(T)},set checked(e){p(T,e,!0)}}),r(c),s(e,i)},$$slots:{default:!0}});var k=m(O,2),A=h(k);r(E),l(()=>a(A,`Showing ${f(w)?`done`:`no done`} and ${f(T)?`archived`:`no archived`} tasks`)),s(e,E)}var C=`<script lang="ts">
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
`,w=e({docs:()=>T}),T={intro:`Popovers float content next to the element that opened it, above the rest of the page. Tooltip, Menu and Autocomplete are built on Popover; use it directly for anything else, like a small panel of settings.`,examples:[{title:`Settings panel`,description:'For interactive content, give the popover `role="dialog"` and a name, and give its trigger `aria-expanded` and `aria-controls`. Escape closes it and returns focus to the trigger, and a click outside closes it.',source:C,component:S}],accessibility:[`Popover renders in the browser's top layer with the Popover API, so it sits above everything without moving in the DOM. Place it right after its trigger, so it comes next in the tab order.`,"Popover adds no role. Give it one that matches its content: `dialog` for a panel of controls, or use Tooltip, Menu or Autocomplete, which set their own.",'Escape closes the most recently opened popover and moves focus back to its anchor. Clicking outside the popover and its anchor closes it, and that click goes no further, so it can\'t also press whatever is underneath. The exceptions are tooltips, and clicks inside the `role="toolbar"` that holds the anchor: those carry on as usual, so one click on another toolbar button both closes the popover and presses that button.',`Popovers don't animate when reduced motion is requested.`],api:[{rows:[{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the popover is showing. Escape and clicks outside set it to false.`},{name:`anchorEl`,type:`HTMLElement`,description:`The element the popover sits next to, and gets focus back on Escape.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"top"`,description:`Where the popover goes, positioned with CSS anchor positioning. It flips to the other side and shifts along the edge to stay on screen.`},{name:`onKeydownWhileOpen`,type:`(event: KeyboardEvent) => void`,description:`Called for every key pressed anywhere while the popover is open, for keyboard navigation like a menu's.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The popover's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the popover. It has no styles of its own beyond the browser's.`},{name:`children`,type:`Snippet`,description:`The popover's content.`}],note:"Every other attribute, event handler and attachment passes through to the popover's `<div>`, and clicks inside it bubble like any other element's."}]};export{w as n,T as t};