import{n as e}from"./BLXQ4ufn.js";import{$ as t,C as n,Et as r,G as i,H as a,L as o,P as s,Q as c,R as l,Tt as u,V as d,bt as f,et as p,f as m,gt as h,mt as g,pt as _,rt as v,tt as y,ut as b,wt as x,yt as S,z as C}from"./ItJrAwJh.js";import{n as w}from"./axD4XGDC.js";import{t as T}from"./DgCM3iDX.js";var E=C(`<option disabled="">Choose a priority</option> <option>Low</option> <option>Medium</option> <option>High</option>`,1),D=C(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Priority</label> <!> <p class="text-xs text-m3-on-surface-variant">High priority tasks go to the top of everyone's list.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`),O=C(`<option> </option>`),k=C(`<optgroup></optgroup>`),A=C(`<div class="flex flex-col items-center gap-2"><label class="text-sm font-medium">Time zone</label> <!> <p class="text-sm" aria-live="polite"> </p></div>`),j=e({docs:()=>M}),M={intro:`Selects let people pick one option from a list, like a priority or a time zone. To let people filter a long list by typing, use Autocomplete.`,examples:[{title:`Form field`,description:"Name a select with a `<label>`. To make people choose, start on a disabled option with an empty value and mark the select `required`: it shows in the error color if someone tries to submit without choosing.",source:`<script lang="ts">
  import { Button, Select } from "#lib/index.js";

  const id = $props.id();
  let priority = $state("");
  let filed = $state("");
<\/script>

<form
  class="flex w-full max-w-sm flex-col gap-1"
  onsubmit={(event) => {
    event.preventDefault();
    filed = priority;
  }}
>
  <label for="{id}-priority" class="text-sm font-medium">Priority</label>
  <Select
    id="{id}-priority"
    required
    aria-describedby="{id}-hint"
    bind:value={priority}
  >
    <option value="" disabled>Choose a priority</option>
    <option value="low">Low</option>
    <option value="medium">Medium</option>
    <option value="high">High</option>
  </Select>
  <p id="{id}-hint" class="text-xs text-m3-on-surface-variant">
    High priority tasks go to the top of everyone's list.
  </p>
  <Button type="submit" variant="filled" class="mt-2 self-start">
    File task
  </Button>
  <p class="text-sm" aria-live="polite">
    {filed ? \`Filed a \${filed} priority task.\` : "Not filed yet."}
  </p>
</form>
`,component:function(e){let n=d(),l=g(``),f=g(``);var h=D(),x=c(h),S=y(x,2);T(S,{get id(){return`${n}-priority`},required:!0,get"aria-describedby"(){return`${n}-hint`},get value(){return v(l)},set value(e){_(l,e,!0)},children:(e,n)=>{var r=E(),i=t(r);i.value=i.__value=``;var a=y(i,2);a.value=a.__value=`low`;var s=y(a,2);s.value=s.__value=`medium`;var c=y(s,2);c.value=c.__value=`high`,o(e,r)},$$slots:{default:!0}});var C=y(S,2),O=y(C,2);w(O,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,t)=>{u();var n=a(`File task`);o(e,n)},$$slots:{default:!0}});var k=y(O,2),A=p(k,!0);r(h),b(()=>{m(x,`for`,`${n}-priority`),m(C,`id`,`${n}-hint`),s(A,v(f)?`Filed a ${v(f)} priority task.`:`Not filed yet.`)}),i(`submit`,h,e=>{e.preventDefault(),_(f,v(l),!0)}),o(e,h)}},{title:`Grouped options`,description:"Group options under headings with `<optgroup>`. A select can apply its choice right away, with no form or submit button.",source:`<script lang="ts">
  import { Select } from "#lib/index.js";

  const ZONES = {
    Americas: {
      "America/Los_Angeles": "Los Angeles",
      "America/New_York": "New York",
      "America/Sao_Paulo": "São Paulo",
    },
    Europe: {
      "Europe/London": "London",
      "Europe/Paris": "Paris",
    },
    Asia: {
      "Asia/Kolkata": "Kolkata",
      "Asia/Tokyo": "Tokyo",
    },
  };

  const id = $props.id();
  let zone = $state("America/Los_Angeles");
  const time = $derived(
    new Date(Date.UTC(2026, 0, 15, 17)).toLocaleTimeString("en-US", {
      timeZone: zone,
      hour: "numeric",
      minute: "2-digit",
    }),
  );
<\/script>

<div class="flex flex-col items-center gap-2">
  <label for="{id}-zone" class="text-sm font-medium">Time zone</label>
  <Select id="{id}-zone" bind:value={zone}>
    {#each Object.entries(ZONES) as [region, cities] (region)}
      <optgroup label={region}>
        {#each Object.entries(cities) as [value, city] (value)}
          <option {value}>{city}</option>
        {/each}
      </optgroup>
    {/each}
  </Select>
  <p class="text-sm" aria-live="polite">The 17:00 UTC standup is at {time}.</p>
</div>
`,component:function(e,i){let a=d();f(i,!0);let u={Americas:{"America/Los_Angeles":`Los Angeles`,"America/New_York":`New York`,"America/Sao_Paulo":`São Paulo`},Europe:{"Europe/London":`London`,"Europe/Paris":`Paris`},Asia:{"Asia/Kolkata":`Kolkata`,"Asia/Tokyo":`Tokyo`}},C=g(`America/Los_Angeles`),w=h(()=>new Date(Date.UTC(2026,0,15,17)).toLocaleTimeString(`en-US`,{timeZone:v(C),hour:`numeric`,minute:`2-digit`}));var E=A(),D=c(E),j=y(D,2);T(j,{get id(){return`${a}-zone`},get value(){return v(C)},set value(e){_(C,e,!0)},children:(e,i)=>{var a=l(),c=t(a);n(c,17,()=>Object.entries(u),([e,t])=>e,(e,t)=>{var i=h(()=>x(v(t),2));let a=()=>v(i)[0],c=()=>v(i)[1];var l=k();n(l,21,()=>Object.entries(c()),([e,t])=>e,(e,t)=>{var n=h(()=>x(v(t),2));let r=()=>v(n)[0],i=()=>v(n)[1];var a=O(),c=p(a,!0),l={};b(()=>{s(c,i()),l!==(l=r())&&(a.value=(a.__value=l)??``)}),o(e,a)}),r(l),b(()=>m(l,`label`,a())),o(e,l)}),o(e,a)},$$slots:{default:!0}});var M=y(j,2),N=p(M);r(E),b(()=>{m(D,`for`,`${a}-zone`),s(N,`The 17:00 UTC standup is at ${v(w)??``}.`)}),o(e,E),S()}}],accessibility:["Select renders a native `<select>`, so the keyboard, screen readers and touch work the way they do everywhere else on the platform. Give it a name with a `<label>` or `aria-label`.",`Where the browser supports customizable select, the open list looks like a Kosui Menu. Elsewhere, the browser shows its own list.`,`Focus draws a 2-pixel outline in the select's color, in every variant and color.`,'Invalid selects turn the error color: after someone submits a `required` select without choosing, or whenever `aria-invalid` is `"true"`. Describe the error in text too, and connect it with `aria-describedby`.'],api:[{rows:[{name:`value`,type:`any`,description:`Bindable. The value of the selected option. Options can have any value, not only strings.`},{name:`children`,type:`Snippet`,description:"The `<option>` and `<optgroup>` elements."},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for selects that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:"The row height: 32, 40, 48, 56 or 64 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus. Selects line up with inputs and buttons of the same size."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLSelectElement`,description:"Bindable. The `<select>`."},{name:`class`,type:`ClassValue`,description:`Classes for the select. Your classes override the select's.`}],note:"Every other attribute, event handler and attachment passes through to the `<select>`, including `name`, `required`, `disabled` and `autocomplete`. Select picks one option, so it doesn't take `multiple`."}]};export{j as n,M as t};