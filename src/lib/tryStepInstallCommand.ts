/** Titles that should render as the copyable CLI panel instead of a heading. */
export function getTryStepInstallCommand(title: string): string | undefined {
  const trimmed = title.trim();
  if (!trimmed) return undefined;
  if (trimmed.includes('npm install')) return trimmed;
  if (/^[a-z][\w-]*$/i.test(trimmed)) return trimmed;
  return undefined;
}
