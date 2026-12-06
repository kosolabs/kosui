import{n as e}from"./XKyaHtl9.js";import{F as t,G as n,K as r,Q as i,St as a,U as o,V as s,Y as c,bt as l,ct as u,dt as d,ft as f,lt as p,mt as m,ot as h,p as g,rt as _,xt as v,yt as y}from"./DE1w6tlj.js";import{n as b}from"./CRQpPrUW.js";import{t as x}from"./DZZexI44.js";var S=o(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Delivery date</label> <!> <p class="text-xs text-m3-on-surface-variant">Today or later.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function C(e,o){let m=n();l(o,!0);let C=new Date().toLocaleDateString(`en-CA`),w=f(``),T=f(`Nothing booked yet.`);function E(e){let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r).toLocaleDateString(void 0,{weekday:`long`,month:`long`,day:`numeric`})}var D=S(),O=h(D),k=p(O,2);x(k,{get id(){return`${m}-date`},type:`date`,get min(){return C},required:!0,get"aria-describedby"(){return`${m}-hint`},get value(){return i(w)},set value(e){d(w,e,!0)}});var A=p(k,2),j=p(A,2);b(j,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,t)=>{v();var n=r(`Book`);s(e,n)},$$slots:{default:!0}});var M=p(j,2),N=u(M,!0);a(D),_(()=>{g(O,`for`,`${m}-date`),g(A,`id`,`${m}-hint`),t(N,i(T))}),c(`submit`,D,e=>{e.preventDefault(),d(T,`Booked for ${E(i(w))}.`)}),s(e,D),y()}var w=o(`<div class="flex w-full max-w-sm flex-col gap-3"><div class="grid grid-cols-2 gap-3"><div class="flex flex-col gap-1"><label class="text-sm font-medium">Check-in</label> <!></div> <div class="flex flex-col gap-1"><label class="text-sm font-medium">Check-out</label> <!></div></div> <p class="text-sm" aria-live="polite"> </p></div>`);function T(e,r){let o=n();l(r,!0);let c=f(``),v=f(``);function b(e){let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r+1).toLocaleDateString(`en-CA`)}let S=m(()=>i(c)&&i(v)?Math.round((Date.parse(i(v))-Date.parse(i(c)))/864e5):0);var C=w(),T=h(C),E=h(T),D=h(E),O=p(D,2);x(O,{get id(){return`${o}-in`},type:`date`,get value(){return i(c)},set value(e){d(c,e,!0)}}),a(E);var k=p(E,2),A=h(k),j=p(A,2);{let e=m(()=>i(c)?b(i(c)):void 0);x(j,{get id(){return`${o}-out`},type:`date`,get min(){return i(e)},get value(){return i(v)},set value(e){d(v,e,!0)}})}a(k),a(T);var M=p(T,2),N=u(M,!0);a(C),_(()=>{g(D,`for`,`${o}-in`),g(A,`for`,`${o}-out`),t(N,i(S)>0?`${i(S)} ${i(S)===1?`night`:`nights`}`:`Choose your dates.`)}),s(e,C),y()}var E=`<script lang="ts">
  import { Button, Input } from "#lib/index.js";

  const id = $props.id();
  const today = new Date().toLocaleDateString("en-CA");
  let date = $state("");
  let booked = $state("Nothing booked yet.");

  function format(value: string) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day).toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  }
<\/script>

<form
  class="flex w-full max-w-sm flex-col gap-1"
  onsubmit={(event) => {
    event.preventDefault();
    booked = \`Booked for \${format(date)}.\`;
  }}
>
  <label for="{id}-date" class="text-sm font-medium">Delivery date</label>
  <Input
    id="{id}-date"
    type="date"
    min={today}
    required
    aria-describedby="{id}-hint"
    bind:value={date}
  />
  <p id="{id}-hint" class="text-xs text-m3-on-surface-variant">
    Today or later.
  </p>
  <Button type="submit" variant="filled" class="mt-2 self-start">Book</Button>
  <p class="text-sm" aria-live="polite">{booked}</p>
</form>
`,D=`<script lang="ts">
  import { Input } from "#lib/index.js";

  const id = $props.id();
  const DAY = 24 * 60 * 60 * 1000;
  let checkIn = $state("");
  let checkOut = $state("");

  function nextDay(value: string) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day + 1).toLocaleDateString("en-CA");
  }

  const nights = $derived(
    checkIn && checkOut
      ? Math.round((Date.parse(checkOut) - Date.parse(checkIn)) / DAY)
      : 0,
  );
<\/script>

<div class="flex w-full max-w-sm flex-col gap-3">
  <div class="grid grid-cols-2 gap-3">
    <div class="flex flex-col gap-1">
      <label for="{id}-in" class="text-sm font-medium">Check-in</label>
      <Input id="{id}-in" type="date" bind:value={checkIn} />
    </div>
    <div class="flex flex-col gap-1">
      <label for="{id}-out" class="text-sm font-medium">Check-out</label>
      <Input
        id="{id}-out"
        type="date"
        min={checkIn ? nextDay(checkIn) : undefined}
        bind:value={checkOut}
      />
    </div>
  </div>
  <p class="text-sm" aria-live="polite">
    {nights > 0
      ? \`\${nights} \${nights === 1 ? "night" : "nights"}\`
      : "Choose your dates."}
  </p>
</div>
`,O=e({docs:()=>k}),k={intro:'For a date or a time, use an [Input](/input) with `type="date"`, `type="time"` or `type="datetime-local"`. Every browser draws its own picker for these: a calendar on the desktop and the system\'s wheels or calendar on phones, in the person\'s language and with their first day of the week. People can type the date too. The field itself has Input\'s variants, sizes and validation, so it lines up with the rest of a form.',examples:[{title:`Form field`,description:'The value is a string, like `"2026-12-06"` for a date, `"09:30"` for a time and `"2026-12-06T09:30"` for both, or `""` when empty. `min`, `max` and `required` take the same format and are checked like any native validation. To show a date, split the string into a local `Date` and format it with `toLocaleDateString`; `new Date("2026-12-06")` reads it as midnight in UTC, which is the day before in the Americas.',source:E,component:C},{title:`Date range`,description:"For a range, use two inputs and set the second one's `min` from the first, so people can't pick a check-out before the check-in.",source:D,component:T}],accessibility:["A date input is a native `<input>`, so screen readers announce it and each part of the date, and the arrow keys change the part with focus. Name it with a `<label>` or `aria-label`.",`The calendar is the browser's own, so it follows the person's language, calendar and accessibility settings.`,'Native validation, like `required` and `min`, shows in the error color once someone has edited the field or tried to submit. Say what\'s allowed in text too, like "Today or later", and connect it with `aria-describedby`.'],api:[{rows:[{name:`type`,type:`"date" | "time" | "datetime-local"`,description:`What the input holds: a date, a time of day, or both.`},{name:`value`,type:`string`,description:'Bindable. `"YYYY-MM-DD"` for a date, `"HH:MM"` for a time, `"YYYY-MM-DDTHH:MM"` for both, or `""` when empty.'},{name:`min, max`,type:`string`,description:"The earliest and latest values allowed, in the same format as `value`."},{name:`step`,type:`number`,description:"For times, the step in seconds, like `900` for quarter hours. For dates, in days."}],note:"These are Input's props for dates and times. Every other Input prop works too, like `variant`, `size` and `required`; see [Input](/input)."}]};export{O as n,k as t};