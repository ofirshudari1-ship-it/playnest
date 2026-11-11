import { showToast } from './toast';

type Listener = (name: string | null) => void;
let listener: Listener | null = null;

// The App shows a "Starting <game>" overlay while this is set.
export function onLaunching(l: Listener) {
  listener = l;
  return () => { listener = null; };
}

export async function launchGame(id: string, name: string, failText: string) {
  listener?.(name);
  const result = await window.playnest.launchItem(id);
  if (!result.ok) {
    listener?.(null);
    showToast(result.error || failText, 'error');
  }
  return result;
}
