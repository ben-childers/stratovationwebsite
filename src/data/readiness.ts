/**
 * The innovation readiness test. DRAFT: questions, scoring and result bands
 * are Claude's first draft for the partners to confirm before launch.
 *
 * Eight questions, two per dimension. Each answer scores 0 to 3, so each
 * dimension scores 0 to 6 and the total 0 to 24. The lowest-scoring
 * dimension decides the suggested first move, because that is where the
 * dividend is leaking.
 */

export type DimensionId = 'capacity' | 'direction' | 'guardrails' | 'habits';

export interface Dimension {
  id: DimensionId;
  name: string;
  question: string; // the plain question this dimension answers
}

export interface Option {
  label: string;
  score: 0 | 1 | 2 | 3;
}

export interface Question {
  id: string;
  dimension: DimensionId;
  text: string;
  help?: string;
  options: Option[];
}

export interface Band {
  id: 'early' | 'emerging' | 'ready';
  min: number;
  max: number;
  name: string;
  headline: string;
  summary: string;
}

export interface FirstMove {
  dimension: DimensionId;
  name: string;
  summary: string;
  href: string;
  cta: string;
}

export const dimensions: Dimension[] = [
  { id: 'capacity', name: 'Capacity', question: 'Is time coming back, and does anyone count it?' },
  { id: 'direction', name: 'Direction', question: 'Do you know what the freed time is for?' },
  { id: 'guardrails', name: 'Guardrails', question: 'Has anyone decided what AI should not touch?' },
  { id: 'habits', name: 'Habits', question: 'Can the team carry a change through on its own?' },
];

export const questions: Question[] = [
  {
    id: 'q1',
    dimension: 'capacity',
    text: 'How is your team using AI tools today?',
    options: [
      { label: 'Hardly at all, or a few people experimenting on their own', score: 0 },
      { label: 'Widely, but informally: people use what they like for drafting and summarizing', score: 1 },
      { label: 'In a few agreed places, with shared tools and some basic training', score: 2 },
      { label: 'Deliberately, across the organization, with named uses and someone responsible for them', score: 3 },
    ],
  },
  {
    id: 'q2',
    dimension: 'capacity',
    text: 'Does anyone know how much time AI is actually saving?',
    help: 'Not a precise audit, just whether the hours have ever been counted.',
    options: [
      { label: 'No, and we have never tried', score: 0 },
      { label: 'We have a feeling it helps, but no numbers', score: 1 },
      { label: 'We have rough estimates for a few tasks', score: 2 },
      { label: 'Yes, we track it and talk about it as a team', score: 3 },
    ],
  },
  {
    id: 'q3',
    dimension: 'direction',
    text: 'When time is saved, where does it usually go?',
    options: [
      { label: 'It disappears into more email and meetings, honestly', score: 0 },
      { label: 'People catch up on backlog, which never gets shorter', score: 1 },
      { label: 'Some of it goes to things we have been meaning to do', score: 2 },
      { label: 'We have decided together what it is for, and we point it there', score: 3 },
    ],
  },
  {
    id: 'q4',
    dimension: 'direction',
    text: 'Is there a shared picture of what your organization wants to build next?',
    help: 'A new program, service, product or way of working, agreed by the people who would deliver it.',
    options: [
      { label: 'Not really; ideas come up in meetings and stay there', score: 0 },
      { label: 'There are a few favourite ideas, but no agreement on which comes first', score: 1 },
      { label: 'Leadership has a direction, and the team is partly on board', score: 2 },
      { label: 'Yes, we can say it in a sentence and most people would say the same one', score: 3 },
    ],
  },
  {
    id: 'q5',
    dimension: 'guardrails',
    text: 'Have you decided what AI should and should not touch at your organization?',
    options: [
      { label: 'No; it has not come up formally', score: 0 },
      { label: 'There is a draft policy, or an email from leadership, that few people remember', score: 1 },
      { label: 'We have agreed rules for the obvious cases, such as donor data and public writing', score: 2 },
      { label: 'Yes, the team helped write them, they are short, and people actually use them', score: 3 },
    ],
  },
  {
    id: 'q6',
    dimension: 'guardrails',
    text: 'If a staff member wanted to use AI for something new, who would decide?',
    options: [
      { label: 'Nobody knows, so people either do it quietly or do not do it', score: 0 },
      { label: 'It would go to the executive director or IT, and sit there', score: 1 },
      { label: 'A manager could decide for routine cases', score: 2 },
      { label: 'There is a clear, quick path, and people use it', score: 3 },
    ],
  },
  {
    id: 'q7',
    dimension: 'habits',
    text: 'How did the last significant change at your organization go?',
    help: 'A new system, a restructure, a new way of working.',
    options: [
      { label: 'It was announced, and people are still working around it', score: 0 },
      { label: 'It landed eventually, with more friction than anyone wanted', score: 1 },
      { label: 'It went reasonably well, because a few people carried it', score: 2 },
      { label: 'It went well, and the people affected helped design it', score: 3 },
    ],
  },
  {
    id: 'q8',
    dimension: 'habits',
    text: 'If a new idea were approved tomorrow, who would have the capacity to lead it?',
    options: [
      { label: 'Nobody; everyone who could is already full', score: 0 },
      { label: 'One person, on top of everything else they do', score: 1 },
      { label: 'A small group could, if something else were taken off their plate', score: 2 },
      { label: 'We have people and time set aside for exactly this', score: 3 },
    ],
  },
];

export const bands: Band[] = [
  {
    id: 'early',
    min: 0,
    max: 8,
    name: 'The dividend is invisible',
    headline: 'Time is probably coming back already. Nobody can see it yet.',
    summary:
      'Your answers suggest AI is in the building but the time it saves has not been counted, pointed anywhere or protected. That is the most common place to be, and it is also the easiest to change, because the first step is simply to make the dividend visible. Once a team can see the hours, the conversation about what they are for starts on its own.',
  },
  {
    id: 'emerging',
    min: 9,
    max: 16,
    name: 'The dividend is emerging',
    headline: 'You can see some of the time coming back. The question is what it is for.',
    summary:
      'Your organization has moved past experimenting and is starting to use AI on purpose, but the freed capacity is still mostly going to backlog and busyness rather than to something new. The work now is direction and guardrails: agreeing what you will build with the time, and settling what AI should not touch so the question stops coming up.',
  },
  {
    id: 'ready',
    min: 17,
    max: 24,
    name: 'Ready to spend the dividend',
    headline: 'You have named the dividend. Now build something with it.',
    summary:
      'Your answers suggest the hard groundwork is done: you count the time, you know roughly what it is for, and your team can carry a change. Organizations in this position are ready to move from capacity to innovation, which usually means picking the first new product, service or program and giving it a real path to launch.',
  },
];

/** The suggested first move, chosen by the weakest dimension. */
export const firstMoves: FirstMove[] = [
  {
    dimension: 'capacity',
    name: 'Count the dividend',
    summary:
      'Your weakest area is capacity: the time is not being counted, so it cannot be spent. The Divi-Mini starts with a short discovery across your team to make the hours visible, then solves one everyday use case so everyone can see what the dividend looks like in practice.',
    href: '/services/mission-dividend',
    cta: 'See how the Divi-Mini works',
  },
  {
    dimension: 'direction',
    name: 'Agree a north star',
    summary:
      'Your weakest area is direction: the time is coming back but there is no shared picture of what to build with it. A North Star is a short series of interviews and workshops that ends with a one-page vision the people who will deliver it actually agree on.',
    href: '/services/product-service-innovation',
    cta: 'See how a North Star works',
  },
  {
    dimension: 'guardrails',
    name: 'Write the guardrails together',
    summary:
      'Your weakest area is guardrails: nobody has settled what AI should not touch or who decides, so people either freeze or improvise. The Mission Dividend roadmap includes a guardrails session in which your team writes the rules in a page, with a quick path for new ideas.',
    href: '/services/mission-dividend',
    cta: 'See how Mission Dividend works',
  },
  {
    dimension: 'habits',
    name: 'Fix how change lands',
    summary:
      'Your weakest area is habits: the last change was done to the team rather than with it, and nobody has the capacity to lead the next one. A root cause workshop gets underneath that in a single session and gives you a plain account of why the change needs to happen that everyone can repeat.',
    href: '/services/change-management',
    cta: 'See how the root cause workshop works',
  },
];

export const maxPerDimension = 6;
export const maxTotal = questions.length * 3;

export interface Result {
  total: number;
  band: Band;
  byDimension: Record<DimensionId, number>;
  weakest: DimensionId;
  firstMove: FirstMove;
}

export function score(answers: Record<string, number>): Result {
  const byDimension: Record<DimensionId, number> = { capacity: 0, direction: 0, guardrails: 0, habits: 0 };
  let total = 0;
  for (const q of questions) {
    const s = answers[q.id] ?? 0;
    byDimension[q.dimension] += s;
    total += s;
  }
  const band = bands.find((b) => total >= b.min && total <= b.max) ?? bands[0];
  // Lowest dimension wins; ties go to the order in `dimensions`, which is the
  // order the work usually has to happen in (count it, point it, protect it, carry it).
  let weakest: DimensionId = dimensions[0].id;
  for (const d of dimensions) {
    if (byDimension[d.id] < byDimension[weakest]) weakest = d.id;
  }
  const firstMove = firstMoves.find((m) => m.dimension === weakest)!;
  return { total, band, byDimension, weakest, firstMove };
}
