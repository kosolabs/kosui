import{n as e}from"./BLXQ4ufn.js";import{$ as E,B as T,C,Et as i,I as a,L as o,N,Q as c,R as l,Tt as u,V as d,W as g,Z as p,bt as m,et as h,f,ft as _,gt as v,ht as y,lt as b,nt as x,pt as S,wt as r,yt as w}from"./5qOUCoW0.js";import{n}from"./CDzUtwvK.js";import{t}from"./33aRlayM.js";var D=l(`<option disabled="">Choose a priority</option> <option>Low</option> <option>Medium</option> <option>High</option>`,1),O=l(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Priority</label> <!> <p class="text-xs text-m3-on-surface-variant">High priority tasks go to the top of everyone's list.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`),k=l(`<option> </option>`),A=l(`<optgroup></optgroup>`),j=l(`<div class="flex flex-col items-center gap-2"><label class="text-sm font-medium">Time zone</label> <!> <p class="text-sm" aria-live="polite"> </p></div>`),M=e({docs:()=>s}),s={intro:`Selects let people pick one option from a list, like a priority or a time zone. To let people filter a long list by typing, use Autocomplete.`,examples:[{title:`Form field`,description:"Name a select with a `<label>`. To make people choose, start on a disabled option with an empty value and mark the select `required`: it shows in the error color if someone tries to submit without choosing.",source:`<script lang="ts">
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
`,component:function(e){let C=T(),o=S(``),l=S(``);var m=O(),v=p(m),y=h(v,2);t(y,{get id(){return`${C}-priority`},required:!0,get"aria-describedby"(){return`${C}-hint`},get value(){return x(o)},set value(e){_(o,e,!0)},children:(e,E)=>{var T=D(),C=c(T);C.value=C.__value=``;var i=h(C,2);i.value=i.__value=`low`;var o=h(i,2);o.value=o.__value=`medium`;var N=h(o,2);N.value=N.__value=`high`,a(e,T)},$$slots:{default:!0}});var r=h(y,2),w=h(r,2);n(w,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,E)=>{u();var T=d(`File task`);a(e,T)},$$slots:{default:!0}});var k=h(w,2),A=E(k,!0);i(m),b(()=>{f(v,`for`,`${C}-priority`),f(r,`id`,`${C}-hint`),N(A,x(l)?`Filed a ${x(l)} priority task.`:`Not filed yet.`)}),g(`submit`,m,e=>{e.preventDefault(),_(l,x(o),!0)}),a(e,m)}},{title:`Grouped options`,description:"Group options under headings with `<optgroup>`. A select can apply its choice right away, with no form or submit button.",source:`<script lang="ts">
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
`,component:function(e,l){let u=T();m(l,!0);let d={Americas:{"America/Los_Angeles":`Los Angeles`,"America/New_York":`New York`,"America/Sao_Paulo":`São Paulo`},Europe:{"Europe/London":`London`,"Europe/Paris":`Paris`},Asia:{"Asia/Kolkata":`Kolkata`,"Asia/Tokyo":`Tokyo`}},g=S(`America/Los_Angeles`),n=v(()=>new Date(Date.UTC(2026,0,15,17)).toLocaleTimeString(`en-US`,{timeZone:x(g),hour:`numeric`,minute:`2-digit`}));var D=j(),O=p(D),M=h(O,2);t(M,{get id(){return`${u}-zone`},get value(){return x(g)},set value(e){_(g,e,!0)},children:(e,T)=>{var l=o(),u=c(l);C(u,17,()=>Object.entries(d),([e,E])=>e,(e,T)=>{let o=y(()=>r(x(T),2));var c=A();C(c,21,()=>Object.entries(x(o)[1]),([e,E])=>e,(e,T)=>{let C=y(()=>r(x(T),2));var i=k(),o=E(i,!0),c={};b(()=>{N(o,x(C)[1]),c!==(c=x(C)[0])&&(i.value=(i.__value=c)??``)}),a(e,i)}),i(c),b(()=>f(c,`label`,x(o)[0])),a(e,c)}),a(e,l)},$$slots:{default:!0}});var s=h(M,2),P=E(s);i(D),b(()=>{f(O,`for`,`${u}-zone`),N(P,`The 17:00 UTC standup is at ${x(n)??``}.`)}),a(e,D),w()}}],accessibility:["Select renders a native `<select>`, so the keyboard, screen readers and touch work the way they do everywhere else on the platform. Give it a name with a `<label>` or `aria-label`.",`Where the browser supports customizable select, the open list looks like a Kosui Menu. Elsewhere, the browser shows its own list.`,`Focus draws a 2-pixel outline in the select's color, in every variant and color.`,'Invalid selects turn the error color: after someone submits a `required` select without choosing, or whenever `aria-invalid` is `"true"`. Describe the error in text too, and connect it with `aria-describedby`.'],api:[{rows:[{name:`value`,type:`any`,description:`Bindable. The value of the selected option. Options can have any value, not only strings.`},{name:`children`,type:`Snippet`,description:"The `<option>` and `<optgroup>` elements."},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for selects that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:"The row height: 32, 40, 48, 56 or 64 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus. Selects line up with inputs and buttons of the same size."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLSelectElement`,description:"Bindable. The `<select>`."},{name:`class`,type:`ClassValue`,description:`Classes for the select. Your classes override the select's.`}],note:"Every other attribute, event handler and attachment passes through to the `<select>`, including `name`, `required`, `disabled` and `autocomplete`. Select picks one option, so it doesn't take `multiple`."}]};export{M as n,s as t};