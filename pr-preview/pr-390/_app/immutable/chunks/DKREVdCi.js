import{n as e}from"./BLXQ4ufn.js";import{$ as E,Dt as T,Et as r,G as i,H as a,L as o,P,Q as c,R as l,Tt as u,V as d,_t as f,bt as _,et as m,gt as h,mt as g,p,pt as v,rt as y,tt as b,ut as x,w,xt as C,z as S}from"./Cbzvd-rd.js";import{n}from"./B8bGonwP.js";import{t}from"./DwJszoC5.js";var D=S(`<option disabled="">Choose a priority</option> <option>Low</option> <option>Medium</option> <option>High</option>`,1),O=S(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Priority</label> <!> <p class="text-xs text-m3-on-surface-variant">High priority tasks go to the top of everyone's list.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`),k=S(`<option> </option>`),A=S(`<optgroup></optgroup>`),j=S(`<div class="flex flex-col items-center gap-2"><label class="text-sm font-medium">Time zone</label> <!> <p class="text-sm" aria-live="polite"> </p></div>`),M=e({docs:()=>N}),N={intro:`Selects let people pick one option from a list, like a priority or a time zone. To let people filter a long list by typing, use Autocomplete.`,examples:[{title:`Form field`,description:"Name a select with a `<label>`. To make people choose, start on a disabled option with an empty value and mark the select `required`: it shows in the error color if someone tries to submit without choosing.",source:`<script lang="ts">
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
`,component:function(e){let l=d(),u=g(``),f=g(``);var _=O(),h=c(_),w=b(h,2);t(w,{get id(){return`${l}-priority`},required:!0,get"aria-describedby"(){return`${l}-hint`},get value(){return y(u)},set value(e){v(u,e,!0)},children:(e,T)=>{var r=D(),i=E(r);i.value=i.__value=``;var a=b(i,2);a.value=a.__value=`low`;var P=b(a,2);P.value=P.__value=`medium`;var c=b(P,2);c.value=c.__value=`high`,o(e,r)},$$slots:{default:!0}});var C=b(w,2),S=b(C,2);n(S,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,E)=>{r();var T=a(`File task`);o(e,T)},$$slots:{default:!0}});var k=b(S,2),A=m(k,!0);T(_),x(()=>{p(h,`for`,`${l}-priority`),p(C,`id`,`${l}-hint`),P(A,y(f)?`Filed a ${y(f)} priority task.`:`Not filed yet.`)}),i(`submit`,_,e=>{e.preventDefault(),v(f,y(u),!0)}),o(e,_)}},{title:`Grouped options`,description:"Group options under headings with `<optgroup>`. A select can apply its choice right away, with no form or submit button.",source:`<script lang="ts">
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
`,component:function(e,r){let i=d();C(r,!0);let a={Americas:{"America/Los_Angeles":`Los Angeles`,"America/New_York":`New York`,"America/Sao_Paulo":`São Paulo`},Europe:{"Europe/London":`London`,"Europe/Paris":`Paris`},Asia:{"Asia/Kolkata":`Kolkata`,"Asia/Tokyo":`Tokyo`}},S=g(`America/Los_Angeles`),n=f(()=>new Date(Date.UTC(2026,0,15,17)).toLocaleTimeString(`en-US`,{timeZone:y(S),hour:`numeric`,minute:`2-digit`}));var D=j(),O=c(D),M=b(O,2);t(M,{get id(){return`${i}-zone`},get value(){return y(S)},set value(e){v(S,e,!0)},children:(e,r)=>{var i=l(),c=E(i);w(c,17,()=>Object.entries(a),([e,E])=>e,(e,E)=>{let r=h(()=>u(y(E),2));var i=A();w(i,21,()=>Object.entries(y(r)[1]),([e,E])=>e,(e,E)=>{let T=h(()=>u(y(E),2));var r=k(),i=m(r,!0),a={};x(()=>{P(i,y(T)[1]),a!==(a=y(T)[0])&&(r.value=(r.__value=a)??``)}),o(e,r)}),T(i),x(()=>p(i,`label`,y(r)[0])),o(e,i)}),o(e,i)},$$slots:{default:!0}});var N=b(M,2),s=m(N);T(D),x(()=>{p(O,`for`,`${i}-zone`),P(s,`The 17:00 UTC standup is at ${y(n)??``}.`)}),o(e,D),_()}}],accessibility:["Select renders a native `<select>`, so the keyboard, screen readers and touch work the way they do everywhere else on the platform. Give it a name with a `<label>` or `aria-label`.",`Where the browser supports customizable select, the open list looks like a Kosui Menu. Elsewhere, the browser shows its own list.`,`Focus draws a 2-pixel outline in the select's color, in every variant and color.`,'Invalid selects turn the error color: after someone submits a `required` select without choosing, or whenever `aria-invalid` is `"true"`. Describe the error in text too, and connect it with `aria-describedby`.'],api:[{rows:[{name:`value`,type:`any`,description:`Bindable. The value of the selected option. Options can have any value, not only strings.`},{name:`children`,type:`Snippet`,description:"The `<option>` and `<optgroup>` elements."},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for selects that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"md"`,description:"The row height: 32, 40, 48, 56 or 64 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus. Selects line up with inputs and buttons of the same size."},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLSelectElement`,description:"Bindable. The `<select>`."},{name:`class`,type:`ClassValue`,description:`Classes for the select. Your classes override the select's.`}],note:"Every other attribute, event handler and attachment passes through to the `<select>`, including `name`, `required`, `disabled` and `autocomplete`. Select picks one option, so it doesn't take `multiple`."}]};export{M as n,N as t};