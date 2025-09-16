import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const analyzeSnack = async (productData) => {
  try {
    // For demo purposes, return mock analysis if no API key
    if (!import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_OPENAI_API_KEY === 'demo-key') {
      return generateMockAnalysis(productData)
    }

    const nutritionalInfo = productData.nutriments || {}
    const ingredients = productData.ingredients_text || ''
    
    const prompt = `
    Analyze this snack and provide a health score from 1-10 and explanation:
    
    Product: ${productData.product_name}
    Nutritional Info (per 100g):
    - Calories: ${nutritionalInfo['energy-kcal_100g'] || 'N/A'}
    - Sugar: ${nutritionalInfo['sugars_100g'] || 'N/A'}g
    - Fiber: ${nutritionalInfo['fiber_100g'] || 'N/A'}g
    - Protein: ${nutritionalInfo['proteins_100g'] || 'N/A'}g
    - Fat: ${nutritionalInfo['fat_100g'] || 'N/A'}g
    - Sodium: ${nutritionalInfo['sodium_100g'] || 'N/A'}mg
    
    Ingredients: ${ingredients}
    
    Provide:
    1. A health score from 1-10 (10 being healthiest)
    2. A brief explanation (2-3 sentences) of why this score was given
    
    Format as JSON: {"score": X.X, "explanation": "..."}
    `

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a nutrition expert. Analyze snacks and provide health scores with explanations. Be concise but informative.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 200,
    })

    const result = JSON.parse(response.choices[0].message.content)
    return result
  } catch (error) {
    console.error('AI Analysis error:', error)
    return generateMockAnalysis(productData)
  }
}

const generateMockAnalysis = (productData) => {
  const nutritionalInfo = productData.nutriments || {}
  const calories = nutritionalInfo['energy-kcal_100g'] || 400
  const sugar = nutritionalInfo['sugars_100g'] || 15
  const fiber = nutritionalInfo['fiber_100g'] || 3
  const protein = nutritionalInfo['proteins_100g'] || 8

  // Simple scoring algorithm for demo
  let score = 5.0
  
  // Adjust score based on nutritional content
  if (calories < 300) score += 1
  else if (calories > 500) score -= 1
  
  if (sugar < 10) score += 1
  else if (sugar > 20) score -= 1.5
  
  if (fiber > 5) score += 1
  else if (fiber < 2) score -= 0.5
  
  if (protein > 10) score += 1
  else if (protein < 5) score -= 0.5
  
  // Ensure score is between 1-10
  score = Math.max(1, Math.min(10, score))
  score = Math.round(score * 10) / 10 // Round to 1 decimal

  const explanations = {
    high: "This snack has excellent nutritional balance with good protein, fiber, and controlled sugar content.",
    medium: "This snack offers moderate nutrition with some beneficial nutrients but may be high in sugar or calories.",
    low: "This snack is high in calories and sugar with limited nutritional benefits. Consider healthier alternatives."
  }

  const explanation = score >= 7.5 ? explanations.high : 
                    score >= 5.5 ? explanations.medium : 
                    explanations.low

  return { score, explanation }
}