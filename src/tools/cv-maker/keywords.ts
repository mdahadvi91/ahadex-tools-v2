/**
 * Keyword map for the Free CV Builder / CV Maker tool.
 * Targets high-intent resume/CV queries without cannibalizing other tools.
 */

export interface KeywordMap {
  primary: string;
  secondary: readonly string[];
  longTail: readonly string[];
  intents: readonly ('transactional' | 'informational' | 'comparison')[];
}

export const keywords: KeywordMap = {
  primary: 'free cv builder',
  secondary: [
    'resume maker',
    'cv maker online',
    'create cv for free',
    'ats friendly resume maker',
    'mobile cv builder pdf',
    'browser cv maker no signup',
  ],
  longTail: [
    'create cv for free online and download pdf',
    'mobile friendly cv builder for all professions',
    'free resume maker with 20 templates and autosave',
    'make professional cv in browser without account',
    'live preview resume builder with a4 letter legal pdf',
    'editable cv templates for trades painter electrician and office jobs',
  ],
  intents: ['transactional', 'informational'],
};

export default keywords;
