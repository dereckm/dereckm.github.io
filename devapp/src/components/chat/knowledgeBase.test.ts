import { describe, it, expect } from 'vitest';
import { buildSystemPrompt } from './knowledgeBase';

describe('knowledgeBase', () => {
  it('includes core profile and education facts', () => {
    const prompt = buildSystemPrompt('Where did Dereck study?', 'en');
    expect(prompt).toContain('Dereck Melancon');
    expect(prompt).toContain('École de technologie supérieure');
    expect(prompt).toContain('Greater Montreal');
  });

  it('retrieves leadership and team scope for management questions in English and French', () => {
    const enPrompt = buildSystemPrompt('How big is the team he manages?', 'en');
    expect(enPrompt).toContain('10–12 technical direct reports');
    expect(enPrompt).toContain('Engineering Manager or Staff Engineer');

    const frPrompt = buildSystemPrompt('Quelle est la taille de son équipe ?', 'fr');
    expect(frPrompt).toContain('10–12 technical direct reports');
    expect(frPrompt).toContain('default to French');
  });

  it('retrieves recent Bug Reporter / R6 and AI chatbot initiatives', () => {
    const prompt = buildSystemPrompt('Tell me about his recent AI and Rainbow Six work', 'en');
    expect(prompt).toContain('Rainbow Six Siege');
    expect(prompt).toContain('AI chatbot');
  });

  it('retrieves hobbies when asked about personal interests', () => {
    const prompt = buildSystemPrompt('What are his hobbies outside work?', 'en');
    expect(prompt).toContain('1200 rapid ELO');
    expect(prompt).toContain('Path of Exile');
    expect(prompt).toContain('woodworking');
  });
});
