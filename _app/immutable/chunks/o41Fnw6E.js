import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,W as i,at as a,bt as o,ct as s,nt as c,ot as l,p as u,xt as d}from"./CLlS_O9K.js";import{n as f}from"./C5FeLgoE.js";import{t as p}from"./Cn0Ge8oG.js";var m=r(`<h3 class="text-lg font-medium">Weekly report</h3> <p class="text-sm">12 tasks done, 3 in progress and 1 blocked.</p> <!>`,1);function h(e){let r=i();p(e,{variant:`elevated`,shape:`md`,role:`region`,get"aria-labelledby"(){return`${r}-title`},class:`flex max-w-sm flex-col gap-2 p-4`,children:(e,i)=>{var a=m(),d=l(a),p=s(d,4);f(p,{variant:`tonal`,class:`self-end`,children:(e,r)=>{o();var i=n(`Open report`);t(e,i)},$$slots:{default:!0}}),c(()=>u(d,`id`,`${r}-title`)),t(e,a)},$$slots:{default:!0}})}var g=r(`<div class="flex items-center gap-2"><span class="font-medium">Sync engine</span> <!> <!></div>`);function _(e){var r=g(),i=s(a(r),2);p(i,{variant:`tonal`,color:`tertiary`,shape:`full`,class:`px-2 text-xs`,children:(e,r)=>{o();var i=n(`Beta`);t(e,i)},$$slots:{default:!0}});var c=s(i,2);p(c,{variant:`filled`,color:`secondary`,shape:`xs`,class:`px-1 text-xs`,children:(e,r)=>{o();var i=n(`+3`);t(e,i)},$$slots:{default:!0}}),d(r),t(e,r)}var v=`<script lang="ts">
  import { Button, Surface } from "#lib/index.js";

  const id = $props.id();
<\/script>

<Surface
  variant="elevated"
  shape="md"
  role="region"
  aria-labelledby="{id}-title"
  class="flex max-w-sm flex-col gap-2 p-4"
>
  <h3 id="{id}-title" class="text-lg font-medium">Weekly report</h3>
  <p class="text-sm">12 tasks done, 3 in progress and 1 blocked.</p>
  <Button variant="tonal" class="self-end">Open report</Button>
</Surface>
`,y=`<script lang="ts">
  import { Surface } from "#lib/index.js";
<\/script>

<div class="flex items-center gap-2">
  <span class="font-medium">Sync engine</span>
  <Surface variant="tonal" color="tertiary" shape="full" class="px-2 text-xs">
    Beta
  </Surface>
  <Surface variant="filled" color="secondary" shape="xs" class="px-1 text-xs">
    +3
  </Surface>
</div>
`,b=e({docs:()=>x}),x={intro:"A Surface is a `<div>` that speaks the [design language](/design-language): it takes `variant`, `color` and `shape`, and everything else is yours to set with `class`. Cards, panels and labels are surfaces, and so are Alert, Avatar, Chip and Skeleton, which are built on it.",examples:[{title:`Card`,description:'A surface that groups content people navigate to can be a landmark: give it `role="region"` and name it after its heading.',source:v,component:h},{title:`Labels`,description:"Small surfaces make labels. Layout, padding and text size come from `class`.",source:y,component:_}],accessibility:['A surface is a `<div>` with no role, so on its own it adds nothing for screen readers. Give it a role when it means something, like `role="region"` with `aria-labelledby`.','The `filled` and `tonal` variants set the text color with the background, from your theme\'s matching "on" color, so text stays readable.'],api:[{rows:[{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,description:`The surface's container style. Without one, the surface has no background or outline.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:`The theme color the surface uses.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,description:`Corner rounding.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The surface's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the surface. Your classes override the surface's.`},{name:`children`,type:`Snippet`,description:`The surface's content.`}],note:"Every other attribute, event handler and attachment passes through to the surface's `<div>`."}]};export{b as n,x as t};