import { ipcRenderer } from "electron";

import {
  PASSWORD_AUTOFILL_LOOKUP_CHANNEL,
  PRIMARY_PASTE_DISABLED_ARGUMENT,
} from "./preview/GuestProtocol.ts";
import "./preview/PickPreload.ts";
import { installPasswordAutofill } from "./preview/PasswordAutofill.ts";

installPasswordAutofill(() => ipcRenderer.invoke(PASSWORD_AUTOFILL_LOOKUP_CHANNEL));

// Electron hands webPreferences.additionalArguments to sandboxed preloads in process.argv.
if (process.argv.includes(PRIMARY_PASTE_DISABLED_ARGUMENT)) {
  // Same guard as the app preload: Blink pastes PRIMARY on an uncancelled middle mouseup.
  window.addEventListener(
    "mouseup",
    (event) => {
      if (event.button === 1) event.preventDefault();
    },
    true,
  );
}
