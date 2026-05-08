export async function safeCall(fn: Function, label: string) {
  try {
    return await fn();
  } catch (e) {
    console.error(label, e);
    return null;
  }
}
