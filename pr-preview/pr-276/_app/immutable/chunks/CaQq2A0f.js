import{n as e}from"./XKyaHtl9.js";import{E as t,Et as n,F as r,G as i,H as a,K as o,Q as s,St as c,U as l,V as u,Y as d,bt as f,ct as p,dt as m,ft as h,lt as g,mt as _,ot as v,p as y,rt as b,st as x,xt as S,yt as C}from"./DE1w6tlj.js";import{n as w}from"./k9SR-AZJ.js";import{r as T}from"./pRTtMyDn.js";var E=l(`<option disabled="">Choose a priority</option> <option>Low</option> <option>Medium</option> <option>High</option>`,1),D=l(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Priority</label> <!> <p class="text-xs text-m3-on-surface-variant">High priority tasks go to the top of everyone's list.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function O(e){let t=i(),n=h(``),a=h(``);var l=D(),f=v(l),_=g(f,2);T(_,{get id(){return`${t}-priority`},required:!0,get"aria-describedby"(){return`${t}-hint`},get value(){return s(n)},set value(e){m(n,e,!0)},children:(e,t)=>{var n=E(),r=x(n);r.value=r.__value=``;var i=g(r,2);i.value=i.__value=`low`;var a=g(i,2);a.value=a.__value=`medium`;var o=g(a,2);o.value=o.__value=`high`,u(e,n)},$$slots:{default:!0}});var C=g(_,2),O=g(C,2);w(O,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,t)=>{S();var n=o(`File task`);u(e,n)},$$slots:{default:!0}});var k=g(O,2),A=p(k,!0);c(l),b(()=>{y(f,`for`,`${t}-priority`),y(C,`id`,`${t}-hint`),r(A,s(a)?`Filed a ${s(a)} priority task.`:`Not filed yet.`)}),d(`submit`,l,e=>{e.preventDefault(),m(a,s(n),!0)}),u(e,l)}var k=l(`<option> </option>`),A=l(`<optgroup></optgroup>`),j=l(`<div class="flex flex-col items-center gap-2"><label class="text-sm font-medium">Time zone</label> <!> <p class="text-sm" aria-live="polite"> </p></div>`);function M(e,o){let l=i();f(o,!0);let d={Americas:{"America/Los_Angeles":`Los Angeles`,"America/New_York":`New York`,"America/Sao_Paulo":`São Paulo`},Europe:{"Europe/London":`London`,"Europe/Paris":`Paris`},Asia:{"Asia/Kolkata":`Kolkata`,"Asia/Tokyo":`Tokyo`}},S=h(`America/Los_Angeles`),w=_(()=>new Date(Date.UTC(2026,0,15,17)).toLocaleTimeString(`en-US`,{timeZone:s(S),hour:`numeric`,minute:`2-digit`}));var E=j(),D=v(E),O=g(D,2);T(O,{get id(){return`${l}-zone`},get value(){return s(S)},set value(e){m(S,e,!0)},children:(e,i)=>{var o=a(),l=x(o);t(l,17,()=>Object.entries(d),([e,t])=>e,(e,i)=>{var a=_(()=>n(s(i),2));let o=()=>s(a)[0],l=()=>s(a)[1];var d=A();t(d,21,()=>Object.entries(l()),([e,t])=>e,(e,t)=>{var i=_(()=>n(s(t),2));let a=()=>s(i)[0],o=()=>s(i)[1];var c=k(),l=p(c,!0),d={};b(()=>{r(l,o()),d!==(d=a())&&(c.value=(c.__value=d)??``)}),u(e,c)}),c(d),b(()=>y(d,`label`,o())),u(e,d)}),u(e,o)},$$slots:{default:!0}});var M=g(O,2),N=p(M);c(E),b(()=>{y(D,`for`,`${l}-zone`),r(N,`The 17:00 UTC standup is at ${s(w)??``}.`)}),u(e,E),C()}var N=`<script lang="ts">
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
`,F=e({docs:()=>I}),I={intro:`Selects let people pick one option from a list, like a priority or a time zone. To let people filter a long list by typing, use Autocomplete.`,examples:[{title:`Form field`,description:"Name a select with a `<label>`. To make people choose, start on a disabled option with an empty value and mark the select `required`: it shows in the error color if someone tries to submit without choosing.",source:N,component:O},{title:`Grouped options`,description:"Group options under headings with `<optgroup>`. A select can apply its choice right away, with no form or submit button.",source:P,component:M}],accessibility:["Select renders a native `<select>`, so the keyboard, screen readers and touch work the way they do everywhere else on the platform. Give it a name with a `<label>` or `aria-label`.",`Where the browser supports customizable select, the open list looks like a Kosui Menu. Elsewhere, the browser shows its own list.`,`Focus draws a 2-pixel outline in the select's color, in every variant and color.`,'Invalid selects turn the error color: after someone submits a `required` select without choosing, or whenever `aria-invalid` is `"true"`. Describe the error in text too, and connect it with `aria-describedby`.'],api:[{rows:[{name:`value`,type:`any`,description:`Bindable. The value of the selected option. Options can have any value, not only strings.`},{name:`children`,type:`Snippet`,description:"The `<option>` and `<optgroup>` elements."},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for selects that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:"The row height: 28, 36, 44, 52 or 60 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus. Selects line up with inputs and buttons of the same size."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLSelectElement`,description:"Bindable. The `<select>`."},{name:`class`,type:`ClassValue`,description:`Classes for the select. Your classes override the select's.`}],note:"Every other attribute, event handler and attachment passes through to the `<select>`, including `name`, `required`, `disabled` and `autocomplete`. Select picks one option, so it doesn't take `multiple`."}]};export{F as n,I as t};