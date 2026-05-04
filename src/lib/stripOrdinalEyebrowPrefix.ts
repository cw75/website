/** Removes legacy leading `NN —` / `NN -` from section eyebrow strings (CMS or fallbacks). */
export function stripOrdinalEyebrowPrefix(raw: string | undefined): string | undefined {
  if (raw == null || raw === '') return undefined;
  const stripped = raw.replace(/^\s*\d{2}\s+[—–-]\s+/, '').trimStart();
  return stripped === '' ? undefined : stripped;
}
