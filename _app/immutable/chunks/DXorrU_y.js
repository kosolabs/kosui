import{n as e}from"./BLXQ4ufn.js";import{Et as t,G as n,H as r,L as i,P as a,Q as o,Tt as s,V as c,bt as l,et as u,f as d,gt as f,mt as p,pt as m,rt as h,tt as g,ut as _,yt as v,z as y}from"./ItJrAwJh.js";import{n as b}from"./axD4XGDC.js";import{t as x}from"./BuCmo8Tb.js";var S=y(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Delivery date</label> <!> <p class="text-xs text-m3-on-surface-variant">Today or later.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`),C=y(`<div class="flex w-full max-w-sm flex-col gap-3"><div class="grid grid-cols-2 gap-3"><div class="flex flex-col gap-1"><label class="text-sm font-medium">Check-in</label> <!></div> <div class="flex flex-col gap-1"><label class="text-sm font-medium">Check-out</label> <!></div></div> <p class="text-sm" aria-live="polite"> </p></div>`),w=e({docs:()=>T}),T={intro:'For a date or a time, use an [Input](/input) with `type="date"`, `type="time"` or `type="datetime-local"`. Every browser draws its own picker for these: a calendar on the desktop and the system\'s wheels or calendar on phones, in the person\'s language and with their first day of the week. People can type the date too. The field itself has Input\'s variants, sizes and validation, so it lines up with the rest of a form.',examples:[{title:`Form field`,description:'The value is a string, like `"2026-12-06"` for a date, `"09:30"` for a time and `"2026-12-06T09:30"` for both, or `""` when empty. `min`, `max` and `required` take the same format and are checked like any native validation. To show a date, split the string into a local `Date` and format it with `toLocaleDateString`; `new Date("2026-12-06")` reads it as midnight in UTC, which is the day before in the Americas.',source:`<script lang="ts">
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
`,component:function(e,f){let y=c();l(f,!0);let C=new Date().toLocaleDateString(`en-CA`),w=p(``),T=p(`Nothing booked yet.`);var E=S(),D=o(E),O=g(D,2);x(O,{get id(){return`${y}-date`},type:`date`,get min(){return C},required:!0,get"aria-describedby"(){return`${y}-hint`},get value(){return h(w)},set value(e){m(w,e,!0)}});var k=g(O,2),A=g(k,2);b(A,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(e,t)=>{s();var n=r(`Book`);i(e,n)},$$slots:{default:!0}});var j=g(A,2),M=u(j,!0);t(E),_(()=>{d(D,`for`,`${y}-date`),d(k,`id`,`${y}-hint`),a(M,h(T))}),n(`submit`,E,e=>{e.preventDefault(),m(T,`Booked for ${function(e){let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r).toLocaleDateString(void 0,{weekday:`long`,month:`long`,day:`numeric`})}(h(w))}.`)}),i(e,E),v()}},{title:`Date range`,description:"For a range, use two inputs and set the second one's `min` from the first, so people can't pick a check-out before the check-in.",source:`<script lang="ts">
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
`,component:function(e,n){let r=c();l(n,!0);let s=p(``),y=p(``),b=f(()=>h(s)&&h(y)?Math.round((Date.parse(h(y))-Date.parse(h(s)))/864e5):0);var S=C(),w=o(S),T=o(w),E=o(T),D=g(E,2);x(D,{get id(){return`${r}-in`},type:`date`,get value(){return h(s)},set value(e){m(s,e,!0)}}),t(T);var O=g(T,2),k=o(O),A=g(k,2);{let e=f(()=>h(s)?function(e){let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r+1).toLocaleDateString(`en-CA`)}(h(s)):void 0);x(A,{get id(){return`${r}-out`},type:`date`,get min(){return h(e)},get value(){return h(y)},set value(e){m(y,e,!0)}})}t(O),t(w);var j=g(w,2),M=u(j,!0);t(S),_(()=>{d(E,`for`,`${r}-in`),d(k,`for`,`${r}-out`),a(M,h(b)>0?`${h(b)} ${h(b)===1?`night`:`nights`}`:`Choose your dates.`)}),i(e,S),v()}}],accessibility:["A date input is a native `<input>`, so screen readers announce it and each part of the date, and the arrow keys change the part with focus. Name it with a `<label>` or `aria-label`.",`The calendar is the browser's own, so it follows the person's language, calendar and accessibility settings.`,'Native validation, like `required` and `min`, shows in the error color once someone has edited the field or tried to submit. Say what\'s allowed in text too, like "Today or later", and connect it with `aria-describedby`.'],api:[{rows:[{name:`type`,type:`"date" | "time" | "datetime-local"`,description:`What the input holds: a date, a time of day, or both.`},{name:`value`,type:`string`,description:'Bindable. `"YYYY-MM-DD"` for a date, `"HH:MM"` for a time, `"YYYY-MM-DDTHH:MM"` for both, or `""` when empty.'},{name:`min, max`,type:`string`,description:"The earliest and latest values allowed, in the same format as `value`."},{name:`step`,type:`number`,description:"For times, the step in seconds, like `900` for quarter hours. For dates, in days."}],note:"These are Input's props for dates and times. Every other Input prop works too, like `variant`, `size` and `required`; see [Input](/input)."}]};export{w as n,T as t};