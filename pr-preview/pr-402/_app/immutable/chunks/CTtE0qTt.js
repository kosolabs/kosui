import{n}from"./BLXQ4ufn.js";import{B as p,Et as e,I as r,Q as i,R as a,Tt as o,V as s,Z as c,et as l,f,lt as d}from"./5qOUCoW0.js";import{n as u}from"./CDzUtwvK.js";import{t}from"./C1jl0dw7.js";var m=a(`<h3 class="text-lg font-medium">Weekly report</h3> <p class="text-sm">12 tasks done, 3 in progress and 1 blocked.</p> <!>`,1),h=a(`<div class="flex items-center gap-2"><span class="font-medium">Sync engine</span> <!> <!></div>`),g=n({docs:()=>_}),_={intro:"A Surface is a `<div>` that speaks the [design language](/design-language): it takes `variant`, `color` and `shape`, and everything else is yours to set with `class`. Cards, panels and labels are surfaces, and so are Alert, Avatar, Chip and Skeleton, which are built on it.",examples:[{title:`Card`,description:'A surface that groups content people navigate to can be a landmark: give it `role="region"` and name it after its heading.',source:`<script lang="ts">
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
`,component:function(n){let e=p();t(n,{variant:`elevated`,shape:`md`,role:`region`,get"aria-labelledby"(){return`${e}-title`},class:`flex max-w-sm flex-col gap-2 p-4`,children:(n,p)=>{var a=m(),c=i(a),t=l(c,4);u(t,{variant:`tonal`,class:`self-end`,children:(n,p)=>{o();var e=s(`Open report`);r(n,e)},$$slots:{default:!0}}),d(()=>f(c,`id`,`${e}-title`)),r(n,a)},$$slots:{default:!0}})}},{title:`Labels`,description:"Small surfaces make labels. Layout, padding and text size come from `class`.",source:`<script lang="ts">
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
`,component:function(n){var p=h(),i=l(c(p),2);t(i,{variant:`tonal`,color:`tertiary`,shape:`full`,class:`px-2 text-xs`,children:(n,p)=>{o();var e=s(`Beta`);r(n,e)},$$slots:{default:!0}});var a=l(i,2);t(a,{variant:`filled`,color:`secondary`,shape:`xs`,class:`px-1 text-xs`,children:(n,p)=>{o();var e=s(`+3`);r(n,e)},$$slots:{default:!0}}),e(p),r(n,p)}}],accessibility:['A surface is a `<div>` with no role, so on its own it adds nothing for screen readers. Give it a role when it means something, like `role="region"` with `aria-labelledby`.','The `filled` and `tonal` variants set the text color with the background, from your theme\'s matching "on" color, so text stays readable.'],api:[{rows:[{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,description:`The surface's container style. Without one, the surface has no background or outline.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:`The theme color the surface uses.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,description:`Corner rounding.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The surface's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the surface. Your classes override the surface's.`},{name:`children`,type:`Snippet`,description:`The surface's content.`}],note:"Every other attribute, event handler and attachment passes through to the surface's `<div>`."}]};export{g as n,_ as t};