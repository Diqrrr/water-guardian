export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { context, regionName } = req.body;

  if (!context || !regionName) {
    return res.status(400).json({ error: 'Missing context or regionName' });
  }

  const prompt = `Ты — эксперт по водным ресурсам Казахстана. Дай краткий практический совет (4–6 предложений) школьнику или студенту из региона "${regionName}". Контекст: ${context}

Структура ответа:
1. Одно предложение о главной опасности
2. Два конкретных практических совета для обычного человека (что сделать сегодня)
3. Одно предложение о долгосрочной перспективе

Отвечай на русском языке. Будь конкретным и реалистичным. Не более 150 слов.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 400,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      return res.status(500).json({ error: 'Anthropic API error', details: err });
    }

    const data = await response.json();
    const text = data.content?.map(b => b.text || '').join('') || '';
    return res.status(200).json({ advice: text });

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
