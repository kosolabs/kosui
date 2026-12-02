import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,J as i,P as a,T as o,Tt as s,V as c,W as l,Z as u,at as d,bt as f,ct as p,dt as m,nt as h,ot as g,p as _,pt as v,st as y,ut as b,vt as x,xt as S,yt as C}from"./CLlS_O9K.js";import{n as w}from"./C5FeLgoE.js";import{r as T}from"./BIzRhQvY.js";var E=r(`<option disabled="">Choose a priority</option> <option>Low</option> <option>Medium</option> <option>High</option>`,1),D=r(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Priority</label> <!> <p class="text-xs text-m3-on-surface-variant">High priority tasks go to the top of everyone's list.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function O(e){let r=l(),o=m(``),s=m(``);var c=D(),v=d(c),x=p(v,2);T(x,{get id(){return`${r}-priority`},required:!0,get"aria-describedby"(){return`${r}-hint`},get value(){return u(o)},set value(e){b(o,e,!0)},children:(e,n)=>{var r=E(),i=g(r);i.value=i.__value=``;var a=p(i,2);a.value=a.__value=`low`;var o=p(a,2);o.value=o.__value=`medium`;var s=p(o,2);s.value=s.__value=`high`,t(e,r)},$$slots:{default:!0}});var C=p(x,2),O=p(C,2);w(O,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,r)=>{f();var i=n(`File task`);t(e,i)},$$slots:{default:!0}});var k=p(O,2),A=y(k,!0);S(c),h(()=>{_(v,`for`,`${r}-priority`),_(C,`id`,`${r}-hint`),a(A,u(s)?`Filed a ${u(s)} priority task.`:`Not filed yet.`)}),i(`submit`,c,e=>{e.preventDefault(),b(s,u(o),!0)}),t(e,c)}var k=r(`<option> </option>`),A=r(`<optgroup></optgroup>`),j=r(`<div class="flex flex-col items-center gap-2"><label class="text-sm font-medium">Time zone</label> <!> <p class="text-sm" aria-live="polite"> </p></div>`);function M(e,n){let r=l();C(n,!0);let i={Americas:{"America/Los_Angeles":`Los Angeles`,"America/New_York":`New York`,"America/Sao_Paulo":`São Paulo`},Europe:{"Europe/London":`London`,"Europe/Paris":`Paris`},Asia:{"Asia/Kolkata":`Kolkata`,"Asia/Tokyo":`Tokyo`}},f=m(`America/Los_Angeles`),w=v(()=>new Date(Date.UTC(2026,0,15,17)).toLocaleTimeString(`en-US`,{timeZone:u(f),hour:`numeric`,minute:`2-digit`}));var E=j(),D=d(E),O=p(D,2);T(O,{get id(){return`${r}-zone`},get value(){return u(f)},set value(e){b(f,e,!0)},children:(e,n)=>{var r=c(),l=g(r);o(l,17,()=>Object.entries(i),([e,t])=>e,(e,n)=>{var r=v(()=>s(u(n),2));let i=()=>u(r)[0],c=()=>u(r)[1];var l=A();o(l,21,()=>Object.entries(c()),([e,t])=>e,(e,n)=>{var r=v(()=>s(u(n),2));let i=()=>u(r)[0],o=()=>u(r)[1];var c=k(),l=y(c,!0),d={};h(()=>{a(l,o()),d!==(d=i())&&(c.value=(c.__value=d)??``)}),t(e,c)}),S(l),h(()=>_(l,`label`,i())),t(e,l)}),t(e,r)},$$slots:{default:!0}});var M=p(O,2),N=y(M);S(E),h(()=>{_(D,`for`,`${r}-zone`),a(N,`The 17:00 UTC standup is at ${u(w)??``}.`)}),t(e,E),x()}var N=`<script lang="ts">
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