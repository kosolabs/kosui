import { untrack } from "svelte";

type Layer = { el: HTMLDialogElement; opener?: HTMLElement };

/** Open modal dialogs, bottom to top. A modal makes everything outside it inert. */
let layers: Layer[] = $state.raw([]);

export function topModal(): HTMLDialogElement | undefined {
  return layers.at(-1)?.el;
}

export function openLayer(el: HTMLDialogElement): Layer {
  return untrack(() => {
    const layer = { el, opener: focusedElement() };
    layers = [...layers, layer];
    if (!el.open) el.showModal();
    return layer;
  });
}

export function closeLayer(layer: Layer) {
  const above = untrack(() => removeLayer(layer));
  if (!above && layer.opener?.isConnected) layer.opener.focus();
}

/** Shows `el` again, above the modals opened after it, and focuses `focus`. */
export function raise(el: HTMLDialogElement, focus?: HTMLElement) {
  untrack(() => {
    const layer = layers.find((open) => open.el === el);
    if (!layer || layer === layers.at(-1)) return;
    removeLayer(layer);
    layer.opener = focusedElement();
    el.close();
    el.showModal();
    layers = [...layers, layer];
    focus?.focus();
  });
}

/** Removes `layer`, handing its opener to the layer above when that needs one. */
function removeLayer(layer: Layer): Layer | undefined {
  const index = layers.indexOf(layer);
  const above = layers[index + 1];
  layers = layers.toSpliced(index, 1);
  if (
    above &&
    (!above.opener?.isConnected || layer.el.contains(above.opener))
  ) {
    above.opener = layer.opener;
  }
  return above;
}

function focusedElement() {
  const active = document.activeElement;
  return active instanceof HTMLElement && active !== document.body
    ? active
    : undefined;
}
