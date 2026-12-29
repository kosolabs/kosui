import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { polyfillClosedBy } from "./closed-by.js";

const INSIDE = { clientX: 150, clientY: 150 };
const BACKDROP = { clientX: 10, clientY: 10 };

let dialog: HTMLDialogElement;
const requestClose = vi.fn();

beforeEach(() => {
  dialog = document.createElement("dialog");
  dialog.setAttribute("closedby", "any");
  dialog.getBoundingClientRect = () => new DOMRect(100, 100, 100, 100);
  dialog.requestClose = requestClose;
  document.body.append(dialog);
  polyfillClosedBy(dialog);
});

afterEach(() => {
  dialog.remove();
  requestClose.mockClear();
});

function press(from: MouseEventInit, to: MouseEventInit) {
  dialog.dispatchEvent(new PointerEvent("pointerdown", from));
  dialog.dispatchEvent(new MouseEvent("click", to));
}

test("a click on the backdrop asks the dialog to close", () => {
  press(BACKDROP, BACKDROP);
  expect(requestClose).toHaveBeenCalledOnce();
});

test("a click inside, or a drag across the edge, doesn't", () => {
  press(INSIDE, INSIDE);
  press(INSIDE, BACKDROP);
  press(BACKDROP, INSIDE);
  expect(requestClose).not.toHaveBeenCalled();
});

test('closedby="closerequest" keeps the backdrop from closing it', () => {
  dialog.setAttribute("closedby", "closerequest");
  press(BACKDROP, BACKDROP);
  expect(requestClose).not.toHaveBeenCalled();
});
