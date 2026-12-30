import{n as e}from"./BLXQ4ufn.js";import{$ as E,C,Dt as r,Et as i,G as a,H as o,L as s,P,Q as l,R as u,Tt as d,V as g,_t as p,bt as m,et as h,f,gt as _,mt as v,pt as y,rt as b,tt as x,ut as S,xt as T,z as w}from"./BfAz6tnD.js";import{n}from"./gkDgEVcP.js";import{t}from"./BqjXTamd.js";var D=w(`<option disabled="">Choose a priority</option> <option>Low</option> <option>Medium</option> <option>High</option>`,1),O=w(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Priority</label> <!> <p class="text-xs text-m3-on-surface-variant">High priority tasks go to the top of everyone's list.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`),k=w(`<option> </option>`),A=w(`<optgroup></optgroup>`),j=w(`<div class="flex flex-col items-center gap-2"><label class="text-sm font-medium">Time zone</label> <!> <p class="text-sm" aria-live="polite"> </p></div>`),M=e({docs:()=>N}),N={intro:`Selects let people pick one option from a list, like a priority or a time zone. To let people filter a long list by typing, use Autocomplete.`,examples:[{title:`Form field`,description:"Name a select with a `<label>`. To make people choose, start on a disabled option with an empty value and mark the select `required`: it shows in the error color if someone tries to submit without choosing.",source:`<script lang="ts">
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
`,component:function(e){let C=g(),u=v(``),d=v(``);var p=O(),m=l(p),_=x(m,2);t(_,{get id(){return`${C}-priority`},required:!0,get"aria-describedby"(){return`${C}-hint`},get value(){return b(u)},set value(e){y(u,e,!0)},children:(e,C)=>{var r=D(),i=E(r);i.value=i.__value=``;var a=x(i,2);a.value=a.__value=`low`;var o=x(a,2);o.value=o.__value=`medium`;var P=x(o,2);P.value=P.__value=`high`,s(e,r)},$$slots:{default:!0}});var T=x(_,2),w=x(T,2);n(w,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,E)=>{i();var C=o(`File task`);s(e,C)},$$slots:{default:!0}});var k=x(w,2),A=h(k,!0);r(p),S(()=>{f(m,`for`,`${C}-priority`),f(T,`id`,`${C}-hint`),P(A,b(d)?`Filed a ${b(d)} priority task.`:`Not filed yet.`)}),a(`submit`,p,e=>{e.preventDefault(),y(d,b(u),!0)}),s(e,p)}},{title:`Grouped options`,description:"Group options under headings with `<optgroup>`. A select can apply its choice right away, with no form or submit button.",source:`<script lang="ts">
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
`,component:function(e,i){let a=g();T(i,!0);let o={Americas:{"America/Los_Angeles":`Los Angeles`,"America/New_York":`New York`,"America/Sao_Paulo":`São Paulo`},Europe:{"Europe/London":`London`,"Europe/Paris":`Paris`},Asia:{"Asia/Kolkata":`Kolkata`,"Asia/Tokyo":`Tokyo`}},w=v(`America/Los_Angeles`),n=p(()=>new Date(Date.UTC(2026,0,15,17)).toLocaleTimeString(`en-US`,{timeZone:b(w),hour:`numeric`,minute:`2-digit`}));var D=j(),O=l(D),M=x(O,2);t(M,{get id(){return`${a}-zone`},get value(){return b(w)},set value(e){y(w,e,!0)},children:(e,i)=>{var a=u(),l=E(a);C(l,17,()=>Object.entries(o),([e,E])=>e,(e,E)=>{let i=_(()=>d(b(E),2));var a=A();C(a,21,()=>Object.entries(b(i)[1]),([e,E])=>e,(e,E)=>{let C=_(()=>d(b(E),2));var r=k(),i=h(r,!0),a={};S(()=>{P(i,b(C)[1]),a!==(a=b(C)[0])&&(r.value=(r.__value=a)??``)}),s(e,r)}),r(a),S(()=>f(a,`label`,b(i)[0])),s(e,a)}),s(e,a)},$$slots:{default:!0}});var N=x(M,2),c=h(N);r(D),S(()=>{f(O,`for`,`${a}-zone`),P(c,`The 17:00 UTC standup is at ${b(n)??``}.`)}),s(e,D),m()}}],accessibility:["Select renders a native `<select>`, so the keyboard, screen readers and touch work the way they do everywhere else on the platform. Give it a name with a `<label>` or `aria-label`.",`Where the browser supports customizable select, the open list looks like a Kosui Menu. Elsewhere, the browser shows its own list.`,`Focus draws a 2-pixel outline in the select's color, in every variant and color.`,'Invalid selects turn the error color: after someone submits a `required` select without choosing, or whenever `aria-invalid` is `"true"`. Describe the error in text too, and connect it with `aria-describedby`.'],api:[{rows:[{name:`value`,type:`any`,description:`Bindable. The value of the selected option. Options can have any value, not only strings.`},{name:`children`,type:`Snippet`,description:"The `<option>` and `<optgroup>` elements."},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for selects that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:"The row height: 32, 40, 48, 56 or 64 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus. Selects line up with inputs and buttons of the same size."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLSelectElement`,description:"Bindable. The `<select>`."},{name:`class`,type:`ClassValue`,description:`Classes for the select. Your classes override the select's.`}],note:"Every other attribute, event handler and attachment passes through to the `<select>`, including `name`, `required`, `disabled` and `autocomplete`. Select picks one option, so it doesn't take `multiple`."}]};export{M as n,N as t};