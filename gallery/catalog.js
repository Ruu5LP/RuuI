import actions from "./scenes/actions.js";
import controls from "./scenes/controls.js";
import feedback from "./scenes/feedback.js";
import files from "./scenes/files.js";
import forms from "./scenes/forms.js";
import media from "./scenes/media.js";
import messages from "./scenes/messages.js";
import navigation from "./scenes/navigation.js";
export const groups = [controls, forms, navigation, feedback, messages, files, media, actions];
const ids = new Set();
for (const { scenes } of groups) {
  for (const { id, label, period, draw } of scenes) {
    if (
      !Number.isSafeInteger(id) ||
      id < 1 ||
      ids.has(id) ||
      !label ||
      !Number.isFinite(period) ||
      period <= 0 ||
      typeof draw !== "function"
    )
      throw new Error(`Invalid or duplicate motion: ${id}`);
    ids.add(id);
  }
}
