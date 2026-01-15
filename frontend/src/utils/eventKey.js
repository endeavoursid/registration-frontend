export function getEventKey() {
  return "EVT-REG-" + Math.floor(Date.now() / 86_400_000); // rotates daily
}
