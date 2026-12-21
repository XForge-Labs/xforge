export const DISCORD_CATEGORIES = [
  'Welcome',
  'Announcements',
  'Community',
  'Technology',
  'Gaming',
  'Products',
  'Development',
  'Marketplace',
  'Support',
  'Voice channels',
  'Private staff channels'
] as const;

export const DISCORD_ROLES = [
  'Founder',
  'Administrator',
  'Community Manager',
  'Moderator',
  'Developer',
  'Verified Creator',
  'Beta Tester',
  'Pro Member',
  'Member'
] as const;

export const SLASH_COMMANDS = [
  { name: 'verify', description: 'Link your XForge ID to sync community roles' },
  { name: 'ticket', description: 'Open a private XForge Support ticket' },
  { name: 'sync-roles', description: 'Synchronize Pro, Beta Tester, and Creator roles' },
  { name: 'announce', description: 'Publish an official XForge product announcement' },
  { name: 'moderate', description: 'Log a moderation action or report' }
] as const;
