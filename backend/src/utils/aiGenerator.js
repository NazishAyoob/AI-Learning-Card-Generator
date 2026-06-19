import { OpenAI } from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateLearningCards(topic) {
  try {
    const prompt = `Generate exactly 3 learning cards for the topic: "${topic}". 
    
    Format the response as a JSON array with 3 objects, each containing:
    - keyConcept: A 2-3 sentence explanation of the main concept
    - funFact: An interesting fact related to the topic
    
    Return ONLY valid JSON, no markdown code blocks or extra text.
    Example format:
    [
      {
        "keyConcept": "Concept explanation here...",
        "funFact": "Interesting fact here..."
      }
    ]`;

    const message = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
    });

    const content = message.choices[0].message.content;
    
    // Extract JSON from response
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error('Could not parse AI response as JSON');
    }

    const cards = JSON.parse(jsonMatch[0]);

    // Ensure we have exactly 3 cards
    return cards.slice(0, 3);
  } catch (error) {
    console.error('AI Generator error:', error);
    throw new Error(`Failed to generate cards: ${error.message}`);
  }
}
