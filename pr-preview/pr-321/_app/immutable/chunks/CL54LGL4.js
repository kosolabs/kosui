import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as r,F as i,H as a,K as o,R as s,Tt as c,U as l,bt as u,dt as d,gt as f,it as p,mt as m,nt as h,p as g,pt as _,tt as v,yt as y}from"./CC0BzYSy.js";import{n as b}from"./R0SF3KNx.js";import{t as x}from"./CSswbexL.js";var S=n(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Delivery date</label> <!> <p class="text-xs text-m3-on-surface-variant">Today or later.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function C(e,n){let f=a();u(n,!0);let C=new Date().toLocaleDateString(`en-CA`),w=m(``),T=m(`Nothing booked yet.`);function E(e){let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r).toLocaleDateString(void 0,{weekday:`long`,month:`long`,day:`numeric`})}var D=S(),O=t(D),k=h(O,2);x(k,{get id(){return`${f}-date`},type:`date`,get min(){return C},required:!0,get"aria-describedby"(){return`${f}-hint`},get value(){return p(w)},set value(e){_(w,e,!0)}});var A=h(k,2),j=h(A,2);b(j,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,t)=>{c();var n=l(`Book`);s(e,n)},$$slots:{default:!0}});var M=h(j,2),N=v(M,!0);r(D),d(()=>{g(O,`for`,`${f}-date`),g(A,`id`,`${f}-hint`),i(N,p(T))}),o(`submit`,D,e=>{e.preventDefault(),_(T,`Booked for ${E(p(w))}.`)}),s(e,D),y()}var w=n(`<div class="flex w-full max-w-sm flex-col gap-3"><div class="grid grid-cols-2 gap-3"><div class="flex flex-col gap-1"><label class="text-sm font-medium">Check-in</label> <!></div> <div class="flex flex-col gap-1"><label class="text-sm font-medium">Check-out</label> <!></div></div> <p class="text-sm" aria-live="polite"> </p></div>`);function T(e,n){let o=a();u(n,!0);let c=m(``),l=m(``);function b(e){let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r+1).toLocaleDateString(`en-CA`)}let S=f(()=>p(c)&&p(l)?Math.round((Date.parse(p(l))-Date.parse(p(c)))/864e5):0);var C=w(),T=t(C),E=t(T),D=t(E),O=h(D,2);x(O,{get id(){return`${o}-in`},type:`date`,get value(){return p(c)},set value(e){_(c,e,!0)}}),r(E);var k=h(E,2),A=t(k),j=h(A,2);{let e=f(()=>p(c)?b(p(c)):void 0);x(j,{get id(){return`${o}-out`},type:`date`,get min(){return p(e)},get value(){return p(l)},set value(e){_(l,e,!0)}})}r(k),r(T);var M=h(T,2),N=v(M,!0);r(C),d(()=>{g(D,`for`,`${o}-in`),g(A,`for`,`${o}-out`),i(N,p(S)>0?`${p(S)} ${p(S)===1?`night`:`nights`}`:`Choose your dates.`)}),s(e,C),y()}var E=`<script lang="ts">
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