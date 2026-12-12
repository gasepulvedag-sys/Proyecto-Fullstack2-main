
import { describe, it, expect, beforeEach } from 'vitest'
import {
  render,
  screen,
  act,
  cleanup,
} from '@testing-library/react'

import {
  CartProvider,
  useCart,
} from '../context/CartContext'

function PanelPrueba() {
  const {
    cart,
    addToCart,
    totalItems,
    totalPrice,
    clearCart,
  } = useCart()

  return (
    <div>
      <span data-testid="cantidad">{totalItems}</span>
      <span data-testid="total">{totalPrice}</span>
      <span data-testid="lineas">{cart.length}</span>

      <button
        onClick={() =>
          addToCart({
            id: 1,
            nombre: 'Juego',
            precio: 10000,
            stock: 2,
          })
        }
      >
        Agregar
      </button>

      <button onClick={clearCart}>Vaciar</button>
    </div>
  )
}

describe('CartContext', () => {
  beforeEach(() => {
    cleanup()
    localStorage.clear()
  })

  it('agrega productos y calcula cantidad y total', () => {
    render(
      <CartProvider>
        <PanelPrueba />
      </CartProvider>
    )

    act(() => screen.getByText('Agregar').click())

    expect(
      screen.getByTestId('cantidad').textContent
    ).toBe('1')

    expect(
      screen.getByTestId('total').textContent
    ).toBe('10000')
  })

  it('no permite superar el stock disponible', () => {
    render(
      <CartProvider>
        <PanelPrueba />
      </CartProvider>
    )

    act(() => {
      screen.getByText('Agregar').click()
      screen.getByText('Agregar').click()
      screen.getByText('Agregar').click()
    })

    expect(
      screen.getByTestId('cantidad').textContent
    ).toBe('2')
  })

  it('guarda el carrito en localStorage', () => {
    render(
      <CartProvider>
        <PanelPrueba />
      </CartProvider>
    )

    act(() => screen.getByText('Agregar').click())

    const guardado = JSON.parse(
      localStorage.getItem('levelup_cart')
    )

    expect(guardado).toHaveLength(1)
    expect(guardado[0].quantity).toBe(1)
  })

  it('recupera el carrito después de montar nuevamente el proveedor', () => {
    localStorage.setItem(
      'levelup_cart',
      JSON.stringify([
        {
          id: 5,
          nombre: 'Consola',
          precio: 20000,
          stock: 4,
          quantity: 2,
        },
      ])
    )

    render(
      <CartProvider>
        <PanelPrueba />
      </CartProvider>
    )

    expect(
      screen.getByTestId('cantidad').textContent
    ).toBe('2')

    expect(
      screen.getByTestId('total').textContent
    ).toBe('40000')
  })
})
