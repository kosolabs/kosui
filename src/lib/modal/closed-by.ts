/** Closes a `closedby="any"` dialog from its backdrop in browsers without `closedby`. */
export function polyfillClosedBy(dialog: HTMLDialogElement) {
  if ("closedBy" in HTMLDialogElement.prototype) return;

  let pressedBackdrop = false;

  function isOnBackdrop(event: MouseEvent) {
    if (event.target !== dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  }

  function onpointerdown(event: PointerEvent) {
    pressedBackdrop = isOnBackdrop(event);
  }

  function onclick(event: MouseEvent) {
    if (dialog.getAttribute("closedby") !== "any") return;
    if (pressedBackdrop && isOnBackdrop(event)) dialog.requestClose();
  }

  dialog.addEventListener("pointerdown", onpointerdown);
  dialog.addEventListener("click", onclick);

  return () => {
    dialog.removeEventListener("pointerdown", onpointerdown);
    dialog.removeEventListener("click", onclick);
  };
}
