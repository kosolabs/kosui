import{n as e}from"./BLXQ4ufn.js";import{$ as t,A as n,B as r,Et as i,F as a,K as o,R as s,Tt as c,U as l,bt as u,dt as d,et as f,it as p,k as m,mt as h,n as g,nt as _,pt as v,r as y,t as b,tt as x,yt as S}from"./CC0BzYSy.js";import{n as C}from"./CsbcS7fA.js";import{t as w}from"./CwQGcVOQ.js";import{t as T}from"./eGSjk2G5.js";import{t as E}from"./GrGiChdR.js";import{t as D}from"./GWmm28i0.js";var O={name:`italic`,size:24,node:[[`line`,{x1:`19`,x2:`10`,y1:`4`,y2:`4`}],[`line`,{x1:`14`,x2:`5`,y1:`20`,y2:`20`}],[`line`,{x1:`15`,x2:`9`,y1:`4`,y2:`20`}]]};O.node;var k=new Set([`$$slots`,`$$events`,`$$legacy`]);function ee(e,t){let n=g(t,k);E(e,y(()=>n,{get icon(){return O}}))}var A={name:`letter-b`,size:24,node:[[`path`,{d:`M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8`}]],aliases:[`bold`]};A.node;var j=new Set([`$$slots`,`$$events`,`$$legacy`]);function M(e,t){let n=g(t,j);E(e,y(()=>n,{get icon(){return A}}))}var N={name:`underline`,size:24,node:[[`path`,{d:`M6 4v6a6 6 0 0 0 12 0V4`}],[`line`,{x1:`4`,x2:`20`,y1:`20`,y2:`20`}]]};N.node;var P=new Set([`$$slots`,`$$events`,`$$legacy`]);function F(e,t){let n=g(t,P);E(e,y(()=>n,{get icon(){return N}}))}function I(e){C(e,{variant:`filled`,color:`error`,get icon(){return w},children:(e,t)=>{c();var n=l(`Delete project`);s(e,n)},$$slots:{default:!0}})}var L=`<script lang="ts">
  import { Button } from "#lib/index.js";
  import { Trash2 } from "@lucide/svelte";
<\/script>

<Button variant="filled" color="error" icon={Trash2}>Delete project</Button>
`,R=r(`<div class="flex justify-end gap-2"><!> <!></div>`);function z(e){var n=R(),r=t(n);C(r,{variant:`plain`,children:(e,t)=>{c();var n=l(`Cancel`);s(e,n)},$$slots:{default:!0}});var a=_(r,2);C(a,{variant:`filled`,children:(e,t)=>{c();var n=l(`Save`);s(e,n)},$$slots:{default:!0}}),i(n),s(e,n)}var B=`<script lang="ts">
  import { Button } from "#lib/index.js";
<\/script>

<div class="flex justify-end gap-2">
  <Button variant="plain">Cancel</Button>
  <Button variant="filled">Save</Button>
</div>
`,V=r(`<!> <p class="w-full text-center text-sm"> </p>`,1);function H(e,t){u(t,!0);let r=h(0);function i(e){let t=new ResizeObserver(()=>v(r,e.offsetWidth,!0));return t.observe(e),()=>t.disconnect()}var o=V(),m=f(o);C(m,{[n()]:i,children:(e,t)=>{c();var n=l(`Measure me`);s(e,n)},$$slots:{default:!0}});var g=_(m,2),y=x(g);d(()=>a(y,`This button is ${p(r)??``}px wide.`)),s(e,o),S()}var U=`<script lang="ts">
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
`,W=r(`<form class="flex flex-col items-center gap-3"><div class="flex flex-wrap justify-center gap-2"><!> <!></div> <p class="text-sm" aria-live="polite"> </p></form>`);function G(e){let n=h(``),r=h(``);function u(e){e.preventDefault(),v(r,p(n),!0)}var f=W(),m=t(f),g=t(m);T(g,{type:`email`,"aria-label":`Email`,placeholder:`you@example.com`,required:!0,get value(){return p(n)},set value(e){v(n,e,!0)}});var y=_(g,2);C(y,{type:`submit`,variant:`filled`,children:(e,t)=>{c();var n=l(`Subscribe`);s(e,n)},$$slots:{default:!0}}),i(m);var b=_(m,2),S=x(b,!0);i(f),d(()=>a(S,p(r)?`Subscribed ${p(r)}`:`Not subscribed yet`)),o(`submit`,f,u),s(e,f)}var K=`<script lang="ts">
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
`,q=r(`<div role="group" aria-label="Text style" class="flex gap-1"><!> <!> <!></div>`);function J(e){var n=q(),r=t(n);C(r,{variant:`plain`,get icon(){return M},tooltip:`Bold`});var a=_(r,2);C(a,{variant:`plain`,get icon(){return ee},tooltip:`Italic`});var o=_(a,2);C(o,{variant:`plain`,get icon(){return F},tooltip:`Underline`}),i(n),s(e,n)}var Y=`<script lang="ts">
  import { Button } from "#lib/index.js";
  import { Bold, Italic, Underline } from "@lucide/svelte";
<\/script>

<div role="group" aria-label="Text style" class="flex gap-1">
  <Button variant="plain" icon={Bold} tooltip="Bold" />
  <Button variant="plain" icon={Italic} tooltip="Italic" />
  <Button variant="plain" icon={Underline} tooltip="Underline" />
</div>
`,X=r(`<!> `,1);function Z(e,t){u(t,!0);let n=h(!1);async function r(){p(n)||(v(n,!0),await new Promise(e=>setTimeout(e,1500)),v(n,!1))}C(e,{variant:`filled`,get"aria-busy"(){return p(n)},onclick:r,children:(e,t)=>{var r=X(),i=f(r),o=e=>{D(e,{size:`xs`,color:`inherit`,"aria-hidden":`true`})};m(i,e=>{p(n)&&e(o)});var c=_(i);d(()=>a(c,` ${p(n)?`Saving…`:`Save`}`)),s(e,r)},$$slots:{default:!0}}),S()}var Q=`<script lang="ts">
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
`;function te(e){C(e,{href:`https://svelte.dev/docs/svelte`,variant:`filled`,children:(e,t)=>{c();var n=l(`Get started`);s(e,n)},$$slots:{default:!0}})}var ne=`<script lang="ts">
  import { Button } from "#lib/index.js";
<\/script>

<Button href="https://svelte.dev/docs/svelte" variant="filled">
  Get started
</Button>
`,re=new Set([`$$slots`,`$$events`,`$$legacy`,`el`]);function ie(e,t){u(t,!0);let n=b(t,`el`,15),r=g(t,re);C(e,y({variant:`filled`},()=>r,{get el(){return n()},set el(e){n(e)}})),S()}function ae(e){ie(e,{children:(e,t)=>{c();var n=l(`Save`);s(e,n)},$$slots:{default:!0}})}var oe=`<script lang="ts">
  import { Button, type ButtonProps } from "#lib/index.js";

  let { el = $bindable(), ...props }: ButtonProps = $props();
<\/script>

<Button bind:el variant="filled" {...props} />
`,se=e({docs:()=>$}),$={intro:"Buttons let people take an action, like saving a form, opening a dialog or deleting an item. Give a button an `href` when navigation should look like a button; for links in text, use a [Link](/links).",sections:[{title:`Choosing a variant`,description:`Variants set how much attention a button draws. Give each view one clearly most important action, and step down in emphasis from there.`,table:{heading:`Variant`,rows:[{name:`filled`,use:`The main action in a view, like Save or Submit. Use one per view.`},{name:`tonal`,use:`Secondary actions that still need weight, often next to a filled button.`},{name:`elevated`,use:`Like tonal, with a shadow that separates it from busy or patterned backgrounds.`},{name:`outlined`,use:`The default. Medium emphasis for actions that matter but aren't the main one.`},{name:`plain`,use:`Low emphasis with no container until hover. Good for Cancel, toolbars and icon buttons.`},{name:`text`,use:`The lightest touch: text with a faint tint on hover, for actions inside dense layouts.`}]}},{title:`Choosing a color`,description:`Colors come from your theme. Each variant starts with Material 3's color for it; reach for the others to separate kinds of actions, not for decoration.`,table:{heading:`Color`,rows:[{name:`primary`,use:`The default, for most actions.`},{name:`secondary`,use:`Less prominent actions, in your theme's secondary color.`},{name:`tertiary`,use:`Contrasting accents, in your theme's tertiary color.`},{name:`error`,use:`Destructive actions, like Delete.`},{name:`plain`,use:`Neutral actions that shouldn't draw the eye, like toolbar icons.`},{name:`inherit`,use:`Matches the surrounding text color, for buttons inside colored content.`}]}}],examples:[{title:`Dialog actions`,description:`Pair one filled button for the action with a plain button to back out.`,source:B,component:z},{title:`Destructive action`,description:`Use the error color, and say exactly what will be deleted.`,source:L,component:I},{title:`Icon buttons`,description:"Icon-only buttons need a name. A string `tooltip` provides one, and shows it on hover and keyboard focus.",source:Y,component:J},{title:`Submitting a form`,description:'Buttons default to `type="button"`, unlike HTML. Set `type="submit"` on the button that submits a form.',source:K,component:G},{title:`Showing progress`,description:"Compose a `CircularProgress` inside the label. Keeping the button enabled and ignoring repeat presses keeps keyboard focus in place, which disabling it would lose.",source:Q,component:Z},{title:`Navigating`,description:"With an `href`, Button renders a link. Use it for navigation that should stand out, like a call to action. It keeps link semantics: Enter follows it, and it appears in a screen reader's list of links.",source:ne,component:te}],accessibility:["Button renders a native `<button>`, so Enter and Space activate it and it works inside forms. With an `href`, it renders a native `<a>` instead.",`A focus ring appears for keyboard focus only, not after a mouse click.`,"`disabled` removes the button from the tab order.","Give every icon-only button a name, with a string `tooltip` or an `aria-label`.","A `tooltip` appears on hover and keyboard focus, and screen readers announce it as the button's description."],api:[{rows:[{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,default:`"outlined"`,description:`How much attention the button draws.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:'The theme color the button uses. Each variant defaults to Material 3\'s: `"secondary"` for tonal, `"plain"` for outlined and plain, and `"primary"` for the rest.'},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`Corner rounding.`},{name:`href`,type:`string`,description:"Renders an `<a>` that navigates there, instead of a `<button>`."},{name:`icon`,type:`LucideIcon`,description:`An icon shown before the label.`},{name:`badge`,type:`string | Snippet`,description:"A [Badge](/badge) on the icon's corner, like a count. Needs an `icon`. Put the count in the button's name too, like `aria-label=\"Inbox, 3 unread\"`."},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The row height: 32, 40, 48, 56 or 64 pixels, with text and icon to match. Buttons, inputs and other controls of the same size line up. Icon-only buttons are square.`},{name:`tooltip`,type:`string | Snippet`,description:`Shown on hover and keyboard focus. A string tooltip also names an icon-only button.`},{name:`type`,type:`"button" | "submit" | "reset"`,default:`"button"`,description:"Unlike HTML, defaults to `button`. Set `submit` to submit a form. Not used with `href`."},{name:`el`,type:`HTMLElement`,description:"Bindable. The rendered `<button>`, or `<a>` with `href`."},{name:`class`,type:`ClassValue`,description:"Strings, arrays or objects, like Svelte's `class` attribute. Your classes override the button's."},{name:`children`,type:`Snippet`,description:`The label.`}],note:"Every other attribute of the rendered element (`<button>`, or `<a>` with `href`), every event handler and every attachment passes through to it."}],advanced:[{title:`Reaching the element`,description:"Attachments passed to Button reach its `<button>`. Use `{@attach}` to run code with the element, or `bind:el` to keep a reference to it.",source:U,component:H},{title:`Wrapping Button`,description:`To make your own button, spread the remaining props onto Button. Labels, handlers, classes and attachments all pass through, and your defaults can still be overridden.`,source:oe,component:ae}]};export{se as n,$ as t};