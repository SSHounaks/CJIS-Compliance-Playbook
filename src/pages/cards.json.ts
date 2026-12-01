import type { APIRoute } from 'astro';
import { getCollection, getEntry } from 'astro:content';

/**
 * The whole quiz bank as one card list for /review.
 *
 * Served as an endpoint rather than inlined: the bank is ~200KB raw, which is
 * fine to fetch once and cache but wasteful to ship inside the page.
 */
export const GET: APIRoute = async () => {
  const quizzes = (await getCollection('quizzes')).sort((a, b) => a.id.localeCompare(b.id));

  const cards = [];
  for (const quiz of quizzes) {
    const module = await getEntry(quiz.data.module);
    for (const q of quiz.data.questions) {
      cards.push({
        id: `${quiz.id}#${q.id}`,
        module: quiz.id,
        moduleTitle: module?.data.shortTitle ?? module?.data.title ?? quiz.id,
        family: module?.data.family ?? null,
        prompt: q.prompt,
        type: q.type,
        options: q.options,
        correct: q.correct,
        explanation: q.explanation,
        citation: q.citation,
      });
    }
  }

  return new Response(JSON.stringify({ count: cards.length, cards }), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
