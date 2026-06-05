/** Brand marks for CLI “Where it lives” columns (Simple Icons under `public/logos/stack/`). */
export type CliWhereItLivesLogo = {
  file: string;
  alt: string;
};

export const CLI_WHERE_IT_LIVES_LOGOS: Record<string, CliWhereItLivesLogo[]> = {
  terminal: [{ file: '/logos/stack/windowsterminal.svg', alt: 'Terminal' }],
  slack: [
    { file: '/logos/stack/slack.svg', alt: 'Slack' },
    { file: '/logos/stack/microsoftteams.svg', alt: 'Microsoft Teams' },
  ],
  cloud: [
    { file: '/logos/stack/jira.svg', alt: 'Jira' },
    { file: '/logos/stack/notion.svg', alt: 'Notion' },
    { file: '/logos/stack/pagerduty.svg', alt: 'PagerDuty' },
  ],
};

export function logosForWhereItLivesKind(kind?: string | null): CliWhereItLivesLogo[] {
  if (!kind) return [];
  return CLI_WHERE_IT_LIVES_LOGOS[kind] ?? [];
}
