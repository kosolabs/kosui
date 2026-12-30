import{n as e}from"./BLXQ4ufn.js";import{$ as t,D as n,Et as b,I,N,O,Q as s,R,Tt as l,V,W,Z as f,bt as p,et as m,ft as h,lt as g,n as _,nt as v,pt as y,r,t as x,yt as S}from"./5qOUCoW0.js";import{n as C}from"./CDzUtwvK.js";import{t as w}from"./CyUGT6qP.js";import{t as T}from"./CAZSoQnN.js";import{t as E}from"./BTmhJeIi.js";import{t as D}from"./DQEcB3DY.js";var o={name:`italic`,size:24,node:[[`line`,{x1:`19`,x2:`10`,y1:`4`,y2:`4`}],[`line`,{x1:`14`,x2:`5`,y1:`20`,y2:`20`}],[`line`,{x1:`15`,x2:`9`,y1:`4`,y2:`20`}]]};o.node;var k=new Set([`$$slots`,`$$events`,`$$legacy`]);function A(e,t){let n=_(t,k);E(e,r(()=>n,{get icon(){return o}}))}var j={name:`letter-b`,size:24,node:[[`path`,{d:`M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8`}]],aliases:[`bold`]};j.node;var M=new Set([`$$slots`,`$$events`,`$$legacy`]);function a(e,t){let n=_(t,M);E(e,r(()=>n,{get icon(){return j}}))}var P={name:`underline`,size:24,node:[[`path`,{d:`M6 4v6a6 6 0 0 0 12 0V4`}],[`line`,{x1:`4`,x2:`20`,y1:`20`,y2:`20`}]]};P.node;var F=new Set([`$$slots`,`$$events`,`$$legacy`]);function i(e,t){let n=_(t,F);E(e,r(()=>n,{get icon(){return P}}))}var L=R(`<div class="flex justify-end gap-2"><!> <!></div>`),c=R(`<!> <p class="w-full text-center text-sm"> </p>`,1),z=R(`<form class="flex flex-col items-center gap-3"><div class="flex flex-wrap justify-center gap-2"><!> <!></div> <p class="text-sm" aria-live="polite"> </p></form>`),B=R(`<div role="group" aria-label="Text style" class="flex gap-1"><!> <!> <!></div>`),u=R(`<!> `,1),H=new Set([`$$slots`,`$$events`,`$$legacy`,`el`]),U=e({docs:()=>d}),d={intro:"Buttons let people take an action, like saving a form, opening a dialog or deleting an item. Give a button an `href` when navigation should look like a button; for links in text, use a [Link](/links).",sections:[{title:`Choosing a variant`,description:`Variants set how much attention a button draws. Give each view one clearly most important action, and step down in emphasis from there.`,table:{heading:`Variant`,rows:[{name:`filled`,use:`The main action in a view, like Save or Submit. Use one per view.`},{name:`tonal`,use:`Secondary actions that still need weight, often next to a filled button.`},{name:`elevated`,use:`Like tonal, with a shadow that separates it from busy or patterned backgrounds.`},{name:`outlined`,use:`The default. Medium emphasis for actions that matter but aren't the main one.`},{name:`plain`,use:`Low emphasis with no container until hover. Good for Cancel, toolbars and icon buttons.`},{name:`text`,use:`The lightest touch: text with a faint tint on hover, for actions inside dense layouts.`}]}},{title:`Choosing a color`,description:`Colors come from your theme. Each variant starts with Material 3's color for it; reach for the others to separate kinds of actions, not for decoration.`,table:{heading:`Color`,rows:[{name:`primary`,use:`The default, for most actions.`},{name:`secondary`,use:`Less prominent actions, in your theme's secondary color.`},{name:`tertiary`,use:`Contrasting accents, in your theme's tertiary color.`},{name:`error`,use:`Destructive actions, like Delete.`},{name:`plain`,use:`Neutral actions that shouldn't draw the eye, like toolbar icons.`},{name:`inherit`,use:`Matches the surrounding text color, for buttons inside colored content.`}]}}],examples:[{title:`Dialog actions`,description:`Pair one filled button for the action with a plain button to back out.`,source:`<script lang="ts">
  import { Button } from "#lib/index.js";
<\/script>

<div class="flex justify-end gap-2">
  <Button variant="plain">Cancel</Button>
  <Button variant="filled">Save</Button>
</div>
`,component:function(e){var t=L(),n=f(t);C(n,{variant:`plain`,children:(e,t)=>{l();var n=V(`Cancel`);I(e,n)},$$slots:{default:!0}});var N=m(n,2);C(N,{variant:`filled`,children:(e,t)=>{l();var n=V(`Save`);I(e,n)},$$slots:{default:!0}}),b(t),I(e,t)}},{title:`Destructive action`,description:`Use the error color, and say exactly what will be deleted.`,source:`<script lang="ts">
  import { Button } from "#lib/index.js";
  import { Trash2 } from "@lucide/svelte";
<\/script>

<Button variant="filled" color="error" icon={Trash2}>Delete project</Button>
`,component:function(e){C(e,{variant:`filled`,color:`error`,get icon(){return w},children:(e,t)=>{l();var n=V(`Delete project`);I(e,n)},$$slots:{default:!0}})}},{title:`Icon buttons`,description:"Icon-only buttons need a name. A string `tooltip` provides one, and shows it on hover and keyboard focus.",source:`<script lang="ts">
  import { Button } from "#lib/index.js";
  import { Bold, Italic, Underline } from "@lucide/svelte";
<\/script>

<div role="group" aria-label="Text style" class="flex gap-1">
  <Button variant="plain" icon={Bold} tooltip="Bold" />
  <Button variant="plain" icon={Italic} tooltip="Italic" />
  <Button variant="plain" icon={Underline} tooltip="Underline" />
</div>
`,component:function(e){var t=B(),n=f(t);C(n,{variant:`plain`,get icon(){return a},tooltip:`Bold`});var N=m(n,2);C(N,{variant:`plain`,get icon(){return A},tooltip:`Italic`});var O=m(N,2);C(O,{variant:`plain`,get icon(){return i},tooltip:`Underline`}),b(t),I(e,t)}},{title:`Submitting a form`,description:'Buttons default to `type="button"`, unlike HTML. Set `type="submit"` on the button that submits a form.',source:`<script lang="ts">
  import { Button, Input } from "#lib/index.js";

  let email = $state("");
  let subscribed = $state("");

  function subscribe(event: SubmitEvent) {
    event.preventDefault();
    subscribed = email;
  }
<\/script>

<form class="flex flex-col items-center gap-3" onsubmit={subscribe}>
  <div class="flex flex-wrap justify-center gap-2">
    <Input
      type="email"
      aria-label="Email"
      placeholder="you@example.com"
      required
      bind:value={email}
    />
    <Button type="submit" variant="filled">Subscribe</Button>
  </div>
  <p class="text-sm" aria-live="polite">
    {subscribed ? \`Subscribed \${subscribed}\` : "Not subscribed yet"}
  </p>
</form>
`,component:function(e){let n=y(``),O=y(``);var s=z(),R=f(s),p=f(R);T(p,{type:`email`,"aria-label":`Email`,placeholder:`you@example.com`,required:!0,get value(){return v(n)},set value(e){h(n,e,!0)}});var _=m(p,2);C(_,{type:`submit`,variant:`filled`,children:(e,t)=>{l();var n=V(`Subscribe`);I(e,n)},$$slots:{default:!0}}),b(R);var r=m(R,2),x=t(r,!0);b(s),g(()=>N(x,v(O)?`Subscribed ${v(O)}`:`Not subscribed yet`)),W(`submit`,s,function(e){e.preventDefault(),h(O,v(n),!0)}),I(e,s)}},{title:`Showing progress`,description:"Compose a `CircularProgress` inside the label. Keeping the button enabled and ignoring repeat presses keeps keyboard focus in place, which disabling it would lose.",source:`<script lang="ts">
  import { Button, CircularProgress } from "#lib/index.js";

  let saving = $state(false);

  async function save() {
    if (saving) return;
    saving = true;
    await new Promise((resolve) => setTimeout(resolve, 1500));
    saving = false;
  }
<\/script>

<Button variant="filled" aria-busy={saving} onclick={save}>
  {#if saving}
    <CircularProgress size="xs" color="inherit" aria-hidden="true" />
  {/if}
  {saving ? "Saving…" : "Save"}
</Button>
`,component:function(e,t){p(t,!0);let b=y(!1);C(e,{variant:`filled`,get"aria-busy"(){return v(b)},onclick:async function(){v(b)||(h(b,!0),await new Promise(e=>setTimeout(e,1500)),h(b,!1))},children:(e,t)=>{var O=u(),R=s(O),l=e=>{D(e,{size:`xs`,color:`inherit`,"aria-hidden":`true`})};n(R,e=>{v(b)&&e(l)});var V=m(R);g(()=>N(V,` ${v(b)?`Saving…`:`Save`}`)),I(e,O)},$$slots:{default:!0}}),S()}},{title:`Navigating`,description:"With an `href`, Button renders a link. Use it for navigation that should stand out, like a call to action. It keeps link semantics: Enter follows it, and it appears in a screen reader's list of links.",source:`<script lang="ts">
  import { Button } from "#lib/index.js";
<\/script>

<Button href="https://svelte.dev/docs/svelte" variant="filled">
  Get started
</Button>
`,component:function(e){C(e,{href:`https://svelte.dev/docs/svelte`,variant:`filled`,children:(e,t)=>{l();var n=V(`Get started`);I(e,n)},$$slots:{default:!0}})}}],accessibility:["Button renders a native `<button>`, so Enter and Space activate it and it works inside forms. With an `href`, it renders a native `<a>` instead.",`A focus ring appears for keyboard focus only, not after a mouse click.`,"`disabled` removes the button from the tab order.","Give every icon-only button a name, with a string `tooltip` or an `aria-label`.","A `tooltip` appears on hover and keyboard focus, and screen readers announce it as the button's description."],api:[{rows:[{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,default:`"outlined"`,description:`How much attention the button draws.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:'The theme color the button uses. Each variant defaults to Material 3\'s: `"secondary"` for tonal, `"plain"` for outlined and plain, and `"primary"` for the rest.'},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`Corner rounding.`},{name:`href`,type:`string`,description:"Renders an `<a>` that navigates there, instead of a `<button>`."},{name:`icon`,type:`LucideIcon`,description:`An icon shown before the label.`},{name:`badge`,type:`string | Snippet`,description:"A [Badge](/badge) on the icon's corner, like a count. Needs an `icon`. Put the count in the button's name too, like `aria-label=\"Inbox, 3 unread\"`."},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The row height: 32, 40, 48, 56 or 64 pixels, with text and icon to match. Buttons, inputs and other controls of the same size line up. Icon-only buttons are square.`},{name:`tooltip`,type:`string | Snippet`,description:`Shown on hover and keyboard focus. A string tooltip also names an icon-only button.`},{name:`type`,type:`"button" | "submit" | "reset"`,default:`"button"`,description:"Unlike HTML, defaults to `button`. Set `submit` to submit a form. Not used with `href`."},{name:`el`,type:`HTMLElement`,description:"Bindable. The rendered `<button>`, or `<a>` with `href`."},{name:`class`,type:`ClassValue`,description:"Strings, arrays or objects, like Svelte's `class` attribute. Your classes override the button's."},{name:`children`,type:`Snippet`,description:`The label.`}],note:"Every other attribute of the rendered element (`<button>`, or `<a>` with `href`), every event handler and every attachment passes through to it."}],advanced:[{title:`Reaching the element`,description:"Attachments passed to Button reach its `<button>`. Use `{@attach}` to run code with the element, or `bind:el` to keep a reference to it.",source:`<script lang="ts">
  import { Button } from "#lib/index.js";

  let width = $state(0);

  function measure(node: HTMLElement) {
    const observer = new ResizeObserver(() => (width = node.offsetWidth));
    observer.observe(node);
    return () => observer.disconnect();
  }
<\/script>

<Button {@attach measure}>Measure me</Button>
<p class="w-full text-center text-sm">This button is {width}px wide.</p>
`,component:function(e,n){p(n,!0);let b=y(0);var R=c(),W=s(R);C(W,{[O()]:function(e){let t=new ResizeObserver(()=>h(b,e.offsetWidth,!0));return t.observe(e),()=>t.disconnect()},children:(e,t)=>{l();var n=V(`Measure me`);I(e,n)},$$slots:{default:!0}});var f=m(W,2),_=t(f);g(()=>N(_,`This button is ${v(b)??``}px wide.`)),I(e,R),S()}},{title:`Wrapping Button`,description:`To make your own button, spread the remaining props onto Button. Labels, handlers, classes and attachments all pass through, and your defaults can still be overridden.`,source:`<script lang="ts">
  import { Button, type ButtonProps } from "#lib/index.js";

  let { el = $bindable(), ...props }: ButtonProps = $props();
<\/script>

<Button bind:el variant="filled" {...props} />
`,component:function(e){{let t={children:(e,t)=>{l();var n=V(`Save`);I(e,n)},$$slots:{default:!0}};p(t,!0);let n=x(t,`el`,15),b=_(t,H);C(e,r({variant:`filled`},()=>b,{get el(){return n()},set el(e){n(e)}})),S()}}}]};export{U as n,d as t};