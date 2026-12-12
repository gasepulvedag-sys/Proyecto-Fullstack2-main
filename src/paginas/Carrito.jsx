
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { Button, Table, Alert } from 'react-bootstrap'

function formatearPrecio(valor) {
  const numero = Number(valor)

  if (!Number.isFinite(numero)) return '$0'

  return numero.toLocaleString('es-CL', {
    style: 'currency',
    currency: 'CLP',
  })
}

function Carrito() {
  const { cart, removeOne, removeItem, clearCart, totalPrice } = useCart()
  const [mensaje, setMensaje] = useState('')

  // Todavía falta implementar el endpoint de pedidos en el backend.
  const handleFinalizarCompra = () => {
    setMensaje(
      'La compra todavía no está habilitada: falta implementar el endpoint de pedidos en el backend. Tus productos siguen guardados en el carrito.'
    )
  }

  return (
    <main className="container py-4">
      <header>
        <h1 className="mb-4">🛒 Tu carrito</h1>
      </header>

      {mensaje && (
        <Alert variant="warning" role="alert">
          {mensaje}
        </Alert>
      )}

      {cart.length === 0 ? (
        <Alert variant="info">
          Tu carrito está vacío. ¡Agrega productos desde el catálogo!
        </Alert>
      ) : (
        <>
          <Table responsive striped bordered hover>
            <thead>
              <tr>
                <th scope="col">Producto</th>
                <th scope="col">Precio</th>
                <th scope="col">Cantidad</th>
                <th scope="col">Subtotal</th>
                <th scope="col">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td>{item.nombre}</td>
                  <td>{formatearPrecio(item.precio)}</td>

                  <td>
                    <Button
                      aria-label={`Quitar una unidad de ${item.nombre}`}
                      variant="outline-secondary"
                      size="sm"
                      onClick={() => removeOne(item.id)}
                    >
                      -
                    </Button>

                    <span className="mx-2">{item.quantity}</span>
                  </td>

                  <td>
                    {formatearPrecio(
                      Number(item.precio) * item.quantity
                    )}
                  </td>

                  <td>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => removeItem(item.id)}
                    >
                      Eliminar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          <section className="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-4">
            <h2 className="h4">
              Total: {formatearPrecio(totalPrice)}
            </h2>

            <div>
              <Button
                variant="warning"
                className="me-2"
                onClick={clearCart}
              >
                Vaciar carrito
              </Button>

              <Button
                variant="success"
                onClick={handleFinalizarCompra}
              >
                Finalizar compra
              </Button>
            </div>
          </section>
        </>
      )}
    </main>
  )
}

export default Carrito
