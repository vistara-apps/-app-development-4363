export const searchProduct = async (barcode) => {
  try {
    const response = await fetch(`https://world.openfoodfacts.org/api/v0/product/${barcode}.json`)
    const data = await response.json()
    
    if (data.status === 1 && data.product) {
      return data.product
    }
    
    throw new Error('Product not found')
  } catch (error) {
    console.error('Product search error:', error)
    // Return mock data for demo
    return {
      product_name: `Product ${barcode}`,
      brands: 'Demo Brand',
      nutriments: {
        'energy-kcal_100g': Math.floor(Math.random() * 400) + 200,
        'sugars_100g': Math.floor(Math.random() * 20) + 5,
        'fiber_100g': Math.floor(Math.random() * 8) + 2,
        'proteins_100g': Math.floor(Math.random() * 15) + 5,
      },
      ingredients_text: 'Demo ingredients for testing purposes',
    }
  }
}