// Works the password out away from the screen, so the motion never stops.
importScripts('argon2.js');
onmessage = async ({ data: [id, password, salt, m, t] }) => {
  try { postMessage([id, await hashwasm.argon2id({ password, salt, memorySize: m, iterations: t, parallelism: 1, hashLength: 32, outputType: 'binary' })]); } catch (e) { postMessage([id, null, String(e)]); }
};
