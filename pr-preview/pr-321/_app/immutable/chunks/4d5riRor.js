import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as r,F as i,H as a,K as o,R as s,Tt as c,U as l,bt as u,dt as d,et as f,gt as p,it as m,mt as h,nt as g,p as _,pt as v,tt as y,w as b,wt as x,yt as S,z as C}from"./CC0BzYSy.js";import{n as w}from"./R0SF3KNx.js";import{t as T}from"./D8oP6uJK.js";var E=n(`<option disabled="">Choose a priority</option> <option>Low</option> <option>Medium</option> <option>High</option>`,1),D=n(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Priority</label> <!> <p class="text-xs text-m3-on-surface-variant">High priority tasks go to the top of everyone's list.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function O(e){let n=a(),u=h(``),p=h(``);var b=D(),x=t(b),S=g(x,2);T(S,{get id(){return`${n}-priority`},required:!0,get"aria-describedby"(){return`${n}-hint`},get value(){return m(u)},set value(e){v(u,e,!0)},children:(e,t)=>{var n=E(),r=f(n);r.value=r.__value=``;var i=g(r,2);i.value=i.__value=`low`;var a=g(i,2);a.value=a.__value=`medium`;var o=g(a,2);o.value=o.__value=`high`,s(e,n)},$$slots:{default:!0}});var C=g(S,2),O=g(C,2);w(O,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,t)=>{c();var n=l(`File task`);s(e,n)},$$slots:{default:!0}});var k=g(O,2),A=y(k,!0);r(b),d(()=>{_(x,`for`,`${n}-priority`),_(C,`id`,`${n}-hint`),i(A,m(p)?`Filed a ${m(p)} priority task.`:`Not filed yet.`)}),o(`submit`,b,e=>{e.preventDefault(),v(p,m(u),!0)}),s(e,b)}var k=n(`<option> </option>`),A=n(`<optgroup></optgroup>`),j=n(`<div class="flex flex-col items-center gap-2"><label class="text-sm font-medium">Time zone</label> <!> <p class="text-sm" aria-live="polite"> </p></div>`);function M(e,n){let o=a();u(n,!0);let c={Americas:{"America/Los_Angeles":`Los Angeles`,"America/New_York":`New York`,"America/Sao_Paulo":`São Paulo`},Europe:{"Europe/London":`London`,"Europe/Paris":`Paris`},Asia:{"Asia/Kolkata":`Kolkata`,"Asia/Tokyo":`Tokyo`}},l=h(`America/Los_Angeles`),w=p(()=>new Date(Date.UTC(2026,0,15,17)).toLocaleTimeString(`en-US`,{timeZone:m(l),hour:`numeric`,minute:`2-digit`}));var E=j(),D=t(E),O=g(D,2);T(O,{get id(){return`${o}-zone`},get value(){return m(l)},set value(e){v(l,e,!0)},children:(e,t)=>{var n=C(),a=f(n);b(a,17,()=>Object.entries(c),([e,t])=>e,(e,t)=>{var n=p(()=>x(m(t),2));let a=()=>m(n)[0],o=()=>m(n)[1];var c=A();b(c,21,()=>Object.entries(o()),([e,t])=>e,(e,t)=>{var n=p(()=>x(m(t),2));let r=()=>m(n)[0],a=()=>m(n)[1];var o=k(),c=y(o,!0),l={};d(()=>{i(c,a()),l!==(l=r())&&(o.value=(o.__value=l)??``)}),s(e,o)}),r(c),d(()=>_(c,`label`,a())),s(e,c)}),s(e,n)},$$slots:{default:!0}});var M=g(O,2),N=y(M);r(E),d(()=>{_(D,`for`,`${o}-zone`),i(N,`The 17:00 UTC standup is at ${m(w)??``}.`)}),s(e,E),S()}var N=`<script lang="ts">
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
`,P=`<script lang="ts">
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
`,F=e({docs:()=>I}),I={intro:`Selects let people pick one option from a list, like a priority or a time zone. To let people filter a long list by typing, use Autocomplete.`,examples:[{title:`Form field`,description:"Name a select with a `<label>`. To make people choose, start on a disabled option with an empty value and mark the select `required`: it shows in the error color if someone tries to submit without choosing.",source:N,component:O},{title:`Grouped options`,description:"Group options under headings with `<optgroup>`. A select can apply its choice right away, with no form or submit button.",source:P,component:M}],accessibility:["Select renders a native `<select>`, so the keyboard, screen readers and touch work the way they do everywhere else on the platform. Give it a name with a `<label>` or `aria-label`.",`Where the browser supports customizable select, the open list looks like a Kosui Menu. Elsewhere, the browser shows its own list.`,`Focus draws a 2-pixel outline in the select's color, in every variant and color.`,'Invalid selects turn the error color: after someone submits a `required` select without choosing, or whenever `aria-invalid` is `"true"`. Describe the error in text too, and connect it with `aria-describedby`.'],api:[{rows:[{name:`value`,type:`any`,description:`Bindable. The value of the selected option. Options can have any value, not only strings.`},{name:`children`,type:`Snippet`,description:"The `<option>` and `<optgroup>` elements."},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for selects that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:"The row height: 32, 40, 48, 56 or 64 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus. Selects line up with inputs and buttons of the same size."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLSelectElement`,description:"Bindable. The `<select>`."},{name:`class`,type:`ClassValue`,description:`Classes for the select. Your classes override the select's.`}],note:"Every other attribute, event handler and attachment passes through to the `<select>`, including `name`, `required`, `disabled` and `autocomplete`. Select picks one option, so it doesn't take `multiple`."}]};export{F as n,I as t};