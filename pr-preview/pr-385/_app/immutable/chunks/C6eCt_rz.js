import{n}from"./BLXQ4ufn.js";import{$ as x,B as e,Et as r,I as i,N as a,R as o,Tt as s,V as c,W as l,Z as u,bt as d,et as p,f,ft as m,gt as h,lt as g,nt as _,pt as v,yt as y}from"./5qOUCoW0.js";import{n as b}from"./CDzUtwvK.js";import{t}from"./CAZSoQnN.js";var S=o(`<form class="flex w-full max-w-sm flex-col gap-1"><label class="text-sm font-medium">Delivery date</label> <!> <p class="text-xs text-m3-on-surface-variant">Today or later.</p> <!> <p class="text-sm" aria-live="polite"> </p></form>`),C=o(`<div class="flex w-full max-w-sm flex-col gap-3"><div class="grid grid-cols-2 gap-3"><div class="flex flex-col gap-1"><label class="text-sm font-medium">Check-in</label> <!></div> <div class="flex flex-col gap-1"><label class="text-sm font-medium">Check-out</label> <!></div></div> <p class="text-sm" aria-live="polite"> </p></div>`),w=n({docs:()=>T}),T={intro:'For a date or a time, use an [Input](/input) with `type="date"`, `type="time"` or `type="datetime-local"`. Every browser draws its own picker for these: a calendar on the desktop and the system\'s wheels or calendar on phones, in the person\'s language and with their first day of the week. People can type the date too. The field itself has Input\'s variants, sizes and validation, so it lines up with the rest of a form.',examples:[{title:`Form field`,description:'The value is a string, like `"2026-12-06"` for a date, `"09:30"` for a time and `"2026-12-06T09:30"` for both, or `""` when empty. `min`, `max` and `required` take the same format and are checked like any native validation. To show a date, split the string into a local `Date` and format it with `toLocaleDateString`; `new Date("2026-12-06")` reads it as midnight in UTC, which is the day before in the Americas.',source:`<script lang="ts">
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
`,component:function(n,o){let h=e();d(o,!0);let C=new Date().toLocaleDateString(`en-CA`),w=v(``),T=v(`Nothing booked yet.`);var E=S(),D=u(E),O=p(D,2);t(O,{get id(){return`${h}-date`},type:`date`,get min(){return C},required:!0,get"aria-describedby"(){return`${h}-hint`},get value(){return _(w)},set value(n){m(w,n,!0)}});var k=p(O,2),A=p(k,2);b(A,{type:`submit`,variant:`filled`,class:`mt-2 self-start`,children:(n,x)=>{s();var e=c(`Book`);i(n,e)},$$slots:{default:!0}});var j=p(A,2),M=x(j,!0);r(E),g(()=>{f(D,`for`,`${h}-date`),f(k,`id`,`${h}-hint`),a(M,_(T))}),l(`submit`,E,n=>{n.preventDefault(),m(T,`Booked for ${function(n){let[x,e,r]=n.split(`-`).map(Number);return new Date(x,e-1,r).toLocaleDateString(void 0,{weekday:`long`,month:`long`,day:`numeric`})}(_(w))}.`)}),i(n,E),y()}},{title:`Date range`,description:"For a range, use two inputs and set the second one's `min` from the first, so people can't pick a check-out before the check-in.",source:`<script lang="ts">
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
`,component:function(n,o){let s=e();d(o,!0);let c=v(``),l=v(``),b=h(()=>_(c)&&_(l)?Math.round((Date.parse(_(l))-Date.parse(_(c)))/864e5):0);var S=C(),w=u(S),T=u(w),E=u(T),D=p(E,2);t(D,{get id(){return`${s}-in`},type:`date`,get value(){return _(c)},set value(n){m(c,n,!0)}}),r(T);var O=p(T,2),k=u(O),A=p(k,2);{let n=h(()=>_(c)?function(n){let[x,e,r]=n.split(`-`).map(Number);return new Date(x,e-1,r+1).toLocaleDateString(`en-CA`)}(_(c)):void 0);t(A,{get id(){return`${s}-out`},type:`date`,get min(){return _(n)},get value(){return _(l)},set value(n){m(l,n,!0)}})}r(O),r(w);var j=p(w,2),M=x(j,!0);r(S),g(()=>{f(E,`for`,`${s}-in`),f(k,`for`,`${s}-out`),a(M,_(b)>0?`${_(b)} ${_(b)===1?`night`:`nights`}`:`Choose your dates.`)}),i(n,S),y()}}],accessibility:["A date input is a native `<input>`, so screen readers announce it and each part of the date, and the arrow keys change the part with focus. Name it with a `<label>` or `aria-label`.",`The calendar is the browser's own, so it follows the person's language, calendar and accessibility settings.`,'Native validation, like `required` and `min`, shows in the error color once someone has edited the field or tried to submit. Say what\'s allowed in text too, like "Today or later", and connect it with `aria-describedby`.'],api:[{rows:[{name:`type`,type:`"date" | "time" | "datetime-local"`,description:`What the input holds: a date, a time of day, or both.`},{name:`value`,type:`string`,description:'Bindable. `"YYYY-MM-DD"` for a date, `"HH:MM"` for a time, `"YYYY-MM-DDTHH:MM"` for both, or `""` when empty.'},{name:`min, max`,type:`string`,description:"The earliest and latest values allowed, in the same format as `value`."},{name:`step`,type:`number`,description:"For times, the step in seconds, like `900` for quarter hours. For dates, in days."}],note:"These are Input's props for dates and times. Every other Input prop works too, like `variant`, `size` and `required`; see [Input](/input)."}]};export{w as n,T as t};