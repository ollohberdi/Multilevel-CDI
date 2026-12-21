import {
  evaluateWritingTaskWithGemini,
  validateWritingInput,
} from '../src/utils/writingRubric.js';

export default async function handler(
  req: {
    method?: string;
    body?: unknown;
  },
  res: {
    status: (code: number) => { json: (data: unknown) => void };
    json: (data: unknown) => void;
  }
) {
  if (req.method && req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed', code: 'method_not_allowed' });
    return;
  }

  const validated = validateWritingInput(req.body);
  if (!validated.ok) {
    res.status(400).json({ error: validated.error, code: 'invalid_input' });
    return;
  }

  try {
    const result = await evaluateWritingTaskWithGemini(validated.value);
    if (!result.ok) {
      res.status(result.status).json({ error: result.error, code: result.code });
      return;
    }
    res.json(result.data);
  } catch {
    res.status(502).json({
      error: 'Unexpected error while grading writing.',
      code: 'upstream_error',
    });
  }
}
