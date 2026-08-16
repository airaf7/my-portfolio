// src/utils/haptics.js

export const triggerVibration = (pattern = 50) => {
  // Check if we are in a browser and if the device supports vibration
  if (typeof window !== "undefined" && navigator.vibrate) {
    // A single number (e.g., 50) is a quick tap.
    // An array (e.g., [50, 100, 50]) is a pattern: vibrate 50ms, pause 100ms, vibrate 50ms.
    navigator.vibrate(pattern);
  }
};
