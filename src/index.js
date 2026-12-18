export const presets = Object.freeze([
  "pop",
  "bounce",
  "jelly",
  "wiggle",
  "float",
  "rise",
  "hop",
  "walk",
  "roll",
  "stretch",
  "breathe",
  "peek",
  "shiver",
  "swish",
  "blink",
  "pulse"
]);

const presetClasses = presets.map((preset) => "poko-" + preset);
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function shouldReduceMotion() {
  return typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(reducedMotionQuery).matches;
}

function assertElement(element) {
  if (!element || !element.classList || typeof element.offsetWidth !== "number") {
    throw new TypeError("Expected an Element as the first argument.");
  }
}

/**
 * Play or replay one of the bundled CSS animations on an element.
 * Returns the element for convenient chaining. Reduced-motion preferences
 * are respected; in that case the function returns without starting motion.
 */
export function playMotion(element, preset) {
  assertElement(element);

  if (!presets.includes(preset)) {
    throw new RangeError("Unknown Poko Motion preset: " + String(preset));
  }

  if (shouldReduceMotion()) return element;

  const className = "poko-" + preset;
  for (const presetClass of presetClasses) {
    element.classList.remove(presetClass);
  }

  // Reading layout restarts the CSS animation after its class is re-added.
  void element.offsetWidth;
  element.classList.add(className);
  return element;
}

/** Remove all Poko Motion preset classes from an element. */
export function stopMotion(element) {
  assertElement(element);
  for (const presetClass of presetClasses) {
    element.classList.remove(presetClass);
  }
  return element;
}

