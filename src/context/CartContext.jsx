
import { createContext, useEffect, useState, useContext } from 'react'

const CartContext = createContext()
const CART_STORAGE_KEY = 'levelup_cart'

function cargarCarrito() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]')

    return Array.isArray(guardado)
      ? guardado.filter(
          (item) => item && item.id != null && Number(item.quantity) > 0
        )
      : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(cargarCarrito)

  // Guarda el carrito para que no se pierda al recargar la página.
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  const addToCart = (product) => {
    if (!product || product.id == null) return

    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id)
      const stock = Number(product.stock)
      const limite = Number.isFinite(stock) ? Math.max(0, stock) : Infinity

      if (limite < 1) return prev

      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? {
                ...item,
                ...product,
                quantity: Math.min(item.quantity + 1, limite),
              }
            : item
        )
      }

      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeOne = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const removeItem = (id) =>
    setCart((prev) => prev.filter((item) => item.id !== id))

  const clearCart = () => setCart([])

  const totalItems = cart.reduce(
    (acc, item) => acc + Number(item.quantity || 0),
    0
  )

  const totalPrice = cart.reduce(
    (acc, item) =>
      acc + Number(item.precio || 0) * Number(item.quantity || 0),
    0
  )

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeOne,
        removeItem,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart debe usarse dentro de <CartProvider>')
  }

  return context
}
