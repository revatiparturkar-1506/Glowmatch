let data = []

try {
  const response = await fetch('/api/products')
  if (response.ok) data = await response.json()
} catch (error) {
  console.error('Could not load products', error)
}

export const products = data