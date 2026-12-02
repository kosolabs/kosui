import{n as e}from"./XKyaHtl9.js";import{B as t,Et as n,G as r,H as i,J as a,P as o,St as s,T as c,Tt as l,V as u,W as d,Z as f,a as p,bt as m,c as h,ct as g,d as _,dt as v,ft as y,h as b,j as x,lt as S,mt as C,n as w,nt as T,ot as E,p as D,st as O,t as k,xt as A,yt as j}from"./D64341MQ.js";import{n as M,v as N}from"./Cu2MsOBp.js";import{r as P,t as F}from"./DZC1TdyM.js";var I=N(`[appearance:base-select] supports-[appearance:base-select]:inline-flex supports-[appearance:base-select]:items-center [&::picker-icon]:text-m3-on-surface-variant [&::picker-icon]:transition-transform open:[&::picker-icon]:rotate-180 motion-reduce:[&::picker-icon]:transition-none`,`[&::picker(select)]:[appearance:base-select] [&::picker(select)]:my-1.5 [&::picker(select)]:border-0 [&::picker(select)]:m3-menu`,`supports-[appearance:base-select]:[&_option]:m3-menu-item supports-[appearance:base-select]:[&_option:enabled:is(:hover,:focus-visible)]:bg-current/10`),L=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`el`,`class`,`variant`,`color`,`size`,`shape`,`children`]),R=i(`<select><!></select>`);function z(e,n){m(n,!0);let r=k(n,`value`,15),i=k(n,`el`,15),a=k(n,`variant`,3,`outlined`),o=k(n,`color`,3,`primary`),s=k(n,`size`,3,`sm`),c=k(n,`shape`,3,`xs`),d=w(n,L);var f=R();_(f,e=>({class:e,...d}),[()=>N(P({variant:a(),color:o(),shape:c()}),F[s()],I,n.class)]),h(f,()=>{var e=E(f),r=u(),i=O(r);x(i,()=>n.children??l),t(e,r)}),p(f,e=>i(e),()=>i()),b(f,r),t(e,f),j()}var B=i(`<option disabled="">Choose a priority</option> <option>Low</option> <option>Medium</option> <option>High</option>`,1),V=i(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Priority</label> <!> <p class="text-xs text-m3-on-surface-variant">High priority tasks go to the top of everyone's list.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function H(e){let n=d(),i=y(``),c=y(``);var l=V(),u=E(l),p=S(u,2);z(p,{get id(){return`${n}-priority`},required:!0,get"aria-describedby"(){return`${n}-hint`},get value(){return f(i)},set value(e){v(i,e,!0)},children:(e,n)=>{var r=B(),i=O(r);i.value=i.__value=``;var a=S(i,2);a.value=a.__value=`low`;var o=S(a,2);o.value=o.__value=`medium`;var s=S(o,2);s.value=s.__value=`high`,t(e,r)},$$slots:{default:!0}});var m=S(p,2),h=S(m,2);M(h,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,n)=>{A();var i=r(`File task`);t(e,i)},$$slots:{default:!0}});var _=S(h,2),b=g(_,!0);s(l),T(()=>{D(u,`for`,`${n}-priority`),D(m,`id`,`${n}-hint`),o(b,f(c)?`Filed a ${f(c)} priority task.`:`Not filed yet.`)}),a(`submit`,l,e=>{e.preventDefault(),v(c,f(i),!0)}),t(e,l)}var U=i(`<option> </option>`),W=i(`<optgroup></optgroup>`),G=i(`<div class="flex flex-col items-center gap-2"><label class="text-sm font-medium">Time zone</label> <!> <p class="text-sm" aria-live="polite"> </p></div>`);function K(e,r){let i=d();m(r,!0);let a={Americas:{"America/Los_Angeles":`Los Angeles`,"America/New_York":`New York`,"America/Sao_Paulo":`São Paulo`},Europe:{"Europe/London":`London`,"Europe/Paris":`Paris`},Asia:{"Asia/Kolkata":`Kolkata`,"Asia/Tokyo":`Tokyo`}},l=y(`America/Los_Angeles`),p=C(()=>new Date(Date.UTC(2026,0,15,17)).toLocaleTimeString(`en-US`,{timeZone:f(l),hour:`numeric`,minute:`2-digit`}));var h=G(),_=E(h),b=S(_,2);z(b,{get id(){return`${i}-zone`},get value(){return f(l)},set value(e){v(l,e,!0)},children:(e,r)=>{var i=u(),l=O(i);c(l,17,()=>Object.entries(a),([e,t])=>e,(e,r)=>{var i=C(()=>n(f(r),2));let a=()=>f(i)[0],l=()=>f(i)[1];var u=W();c(u,21,()=>Object.entries(l()),([e,t])=>e,(e,r)=>{var i=C(()=>n(f(r),2));let a=()=>f(i)[0],s=()=>f(i)[1];var c=U(),l=g(c,!0),u={};T(()=>{o(l,s()),u!==(u=a())&&(c.value=(c.__value=u)??``)}),t(e,c)}),s(u),T(()=>D(u,`label`,a())),t(e,u)}),t(e,i)},$$slots:{default:!0}});var x=S(b,2),w=g(x);s(h),T(()=>{D(_,`for`,`${i}-zone`),o(w,`The 17:00 UTC standup is at ${f(p)??``}.`)}),t(e,h),j()}var q=`<script lang="ts">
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
`,J=`<script lang="ts">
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
`,Y=e({docs:()=>X}),X={intro:`Selects let people pick one option from a list, like a priority or a time zone. To let people filter a long list by typing, use Autocomplete.`,examples:[{title:`Form field`,description:"Name a select with a `<label>`. To make people choose, start on a disabled option with an empty value and mark the select `required`: it shows in the error color if someone tries to submit without choosing.",source:q,component:H},{title:`Grouped options`,description:"Group options under headings with `<optgroup>`. A select can apply its choice right away, with no form or submit button.",source:J,component:K}],accessibility:["Select renders a native `<select>`, so the keyboard, screen readers and touch work the way they do everywhere else on the platform. Give it a name with a `<label>` or `aria-label`.",`Where the browser supports customizable select, the open list looks like a Kosui Menu. Elsewhere, the browser shows its own list.`,`Focus draws a 2-pixel outline in the select's color, in every variant and color.`,'Invalid selects turn the error color: after someone submits a `required` select without choosing, or whenever `aria-invalid` is `"true"`. Describe the error in text too, and connect it with `aria-describedby`.'],api:[{rows:[{name:`value`,type:`any`,description:`Bindable. The value of the selected option. Options can have any value, not only strings.`},{name:`children`,type:`Snippet`,description:"The `<option>` and `<optgroup>` elements."},{name:`variant`,type:`"outlined" | "filled" | "plain"`,default:`"outlined"`,description:`An outline, a fill with a bottom line, or no container for selects that sit in their own surface.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the focus outline.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The row height: 28, 36, 44, 52 or 60 pixels, with text to match. Selects line up with inputs and buttons of the same size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"xs"`,description:`Corner rounding.`},{name:`el`,type:`HTMLSelectElement`,description:"Bindable. The `<select>`."},{name:`class`,type:`ClassValue`,description:`Classes for the select. Your classes override the select's.`}],note:"Every other attribute, event handler and attachment passes through to the `<select>`, including `name`, `required`, `disabled` and `autocomplete`. Select picks one option, so it doesn't take `multiple`."}]};export{Y as n,z as r,X as t};