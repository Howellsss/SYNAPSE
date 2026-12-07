/** Short, friendly addresses for forms: synapseconnector.com/<name> opens the form /f/<id>. */
export const FORM_LINKS: Record<string, string> = {
  // Lawdeck · Faculty Ambassador application (scripts/forms/lawdeck-ambassadors.ts).
  'lawdeck-ambassadors': 'd75d756a-ae45-484f-9676-0e660ed33753',
};

/** "/lawdeck-ambassadors" (with or without ?…) → the form's id, else null. */
export function formFromShortLink(path: string): string | null {
  const m = path.split('?')[0].match(/^\/([a-z0-9-]+)\/?$/i);
  return (m && FORM_LINKS[m[1].toLowerCase()]) || null;
}
