import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,Et as i,F as a,H as o,K as s,R as c,Tt as l,U as u,_t as d,bt as f,dt as p,et as m,ht as h,it as g,mt as _,nt as v,p as y,tt as b,w as x,xt as S,z as C}from"./DaaopOMg.js";import{n as w}from"./Dtu5FW1l.js";import{t as T}from"./D0XizFHD.js";var E=n(`<option disabled="">Choose a priority</option> <option>Low</option> <option>Medium</option> <option>High</option>`,1),D=n(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Priority</label> <!> <p class="text-xs text-m3-on-surface-variant">High priority tasks go to the top of everyone's list.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function O(e){let n=o(),l=h(``),d=h(``);var f=D(),x=t(f),S=v(x,2);T(S,{get id(){return`${n}-priority`},required:!0,get"aria-describedby"(){return`${n}-hint`},get value(){return g(l)},set value(e){_(l,e,!0)},children:(e,t)=>{var n=E(),r=m(n);r.value=r.__value=``;var i=v(r,2);i.value=i.__value=`low`;var a=v(i,2);a.value=a.__value=`medium`;var o=v(a,2);o.value=o.__value=`high`,c(e,n)},$$slots:{default:!0}});var C=v(S,2),O=v(C,2);w(O,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,t)=>{i();var n=u(`File task`);c(e,n)},$$slots:{default:!0}});var k=v(O,2),A=b(k,!0);r(f),p(()=>{y(x,`for`,`${n}-priority`),y(C,`id`,`${n}-hint`),a(A,g(d)?`Filed a ${g(d)} priority task.`:`Not filed yet.`)}),s(`submit`,f,e=>{e.preventDefault(),_(d,g(l),!0)}),c(e,f)}var k=n(`<option> </option>`),A=n(`<optgroup></optgroup>`),j=n(`<div class="flex flex-col items-center gap-2"><label class="text-sm font-medium">Time zone</label> <!> <p class="text-sm" aria-live="polite"> </p></div>`);function M(e,n){let i=o();S(n,!0);let s={Americas:{"America/Los_Angeles":`Los Angeles`,"America/New_York":`New York`,"America/Sao_Paulo":`São Paulo`},Europe:{"Europe/London":`London`,"Europe/Paris":`Paris`},Asia:{"Asia/Kolkata":`Kolkata`,"Asia/Tokyo":`Tokyo`}},u=h(`America/Los_Angeles`),w=d(()=>new Date(Date.UTC(2026,0,15,17)).toLocaleTimeString(`en-US`,{timeZone:g(u),hour:`numeric`,minute:`2-digit`}));var E=j(),D=t(E),O=v(D,2);T(O,{get id(){return`${i}-zone`},get value(){return g(u)},set value(e){_(u,e,!0)},children:(e,t)=>{var n=C(),i=m(n);x(i,17,()=>Object.entries(s),([e,t])=>e,(e,t)=>{var n=d(()=>l(g(t),2));let i=()=>g(n)[0],o=()=>g(n)[1];var s=A();x(s,21,()=>Object.entries(o()),([e,t])=>e,(e,t)=>{var n=d(()=>l(g(t),2));let r=()=>g(n)[0],i=()=>g(n)[1];var o=k(),s=b(o,!0),u={};p(()=>{a(s,i()),u!==(u=r())&&(o.value=(o.__value=u)??``)}),c(e,o)}),r(s),p(()=>y(s,`label`,i())),c(e,s)}),c(e,n)},$$slots:{default:!0}});var M=v(O,2),N=b(M);r(E),p(()=>{y(D,`for`,`${i}-zone`),a(N,`The 17:00 UTC standup is at ${g(w)??``}.`)}),c(e,E),f()}var N=`<script lang="ts">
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