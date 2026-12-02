import{n as e}from"./XKyaHtl9.js";import{B as t,Et as n,G as r,H as i,J as a,P as o,St as s,T as c,V as l,W as u,Z as d,bt as f,ct as p,dt as m,ft as h,lt as g,mt as _,nt as v,ot as y,p as b,st as x,xt as S,yt as C}from"./D64341MQ.js";import{n as w}from"./Cu2MsOBp.js";import{r as T}from"./DYHywLzK.js";var E=i(`<option disabled="">Choose a priority</option> <option>Low</option> <option>Medium</option> <option>High</option>`,1),D=i(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Priority</label> <!> <p class="text-xs text-m3-on-surface-variant">High priority tasks go to the top of everyone's list.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function O(e){let n=u(),i=h(``),c=h(``);var l=D(),f=y(l),_=g(f,2);T(_,{get id(){return`${n}-priority`},required:!0,get"aria-describedby"(){return`${n}-hint`},get value(){return d(i)},set value(e){m(i,e,!0)},children:(e,n)=>{var r=E(),i=x(r);i.value=i.__value=``;var a=g(i,2);a.value=a.__value=`low`;var o=g(a,2);o.value=o.__value=`medium`;var s=g(o,2);s.value=s.__value=`high`,t(e,r)},$$slots:{default:!0}});var C=g(_,2),O=g(C,2);w(O,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,n)=>{S();var i=r(`File task`);t(e,i)},$$slots:{default:!0}});var k=g(O,2),A=p(k,!0);s(l),v(()=>{b(f,`for`,`${n}-priority`),b(C,`id`,`${n}-hint`),o(A,d(c)?`Filed a ${d(c)} priority task.`:`Not filed yet.`)}),a(`submit`,l,e=>{e.preventDefault(),m(c,d(i),!0)}),t(e,l)}var k=i(`<option> </option>`),A=i(`<optgroup></optgroup>`),j=i(`<div class="flex flex-col items-center gap-2"><label class="text-sm font-medium">Time zone</label> <!> <p class="text-sm" aria-live="polite"> </p></div>`);function M(e,r){let i=u();f(r,!0);let a={Americas:{"America/Los_Angeles":`Los Angeles`,"America/New_York":`New York`,"America/Sao_Paulo":`São Paulo`},Europe:{"Europe/London":`London`,"Europe/Paris":`Paris`},Asia:{"Asia/Kolkata":`Kolkata`,"Asia/Tokyo":`Tokyo`}},S=h(`America/Los_Angeles`),w=_(()=>new Date(Date.UTC(2026,0,15,17)).toLocaleTimeString(`en-US`,{timeZone:d(S),hour:`numeric`,minute:`2-digit`}));var E=j(),D=y(E),O=g(D,2);T(O,{get id(){return`${i}-zone`},get value(){return d(S)},set value(e){m(S,e,!0)},children:(e,r)=>{var i=l(),u=x(i);c(u,17,()=>Object.entries(a),([e,t])=>e,(e,r)=>{var i=_(()=>n(d(r),2));let a=()=>d(i)[0],l=()=>d(i)[1];var u=A();c(u,21,()=>Object.entries(l()),([e,t])=>e,(e,r)=>{var i=_(()=>n(d(r),2));let a=()=>d(i)[0],s=()=>d(i)[1];var c=k(),l=p(c,!0),u={};v(()=>{o(l,s()),u!==(u=a())&&(c.value=(c.__value=u)??``)}),t(e,c)}),s(u),v(()=>b(u,`label`,a())),t(e,u)}),t(e,i)},$$slots:{default:!0}});var M=g(O,2),N=p(M);s(E),v(()=>{b(D,`for`,`${i}-zone`),o(N,`The 17:00 UTC standup is at ${d(w)??``}.`)}),t(e,E),C()}var N=`<script lang="ts">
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