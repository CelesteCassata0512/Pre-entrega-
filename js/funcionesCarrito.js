import {
  guardarCarrito,
  obtenerCarrito,
  vaciarCarritoStorage,
} from "./storage.js";
import { actualizarContador, mostrarMensaje } from "./ui.js";

export const agregarAlCarrito = (producto) => {
  
  const carrito = obtenerCarrito();
  carrito.push(producto);

  
  guardarCarrito(carrito);

  actualizarContador(carrito);
  mostrarMensaje("El producto se agregó correctamente")
};

export const eliminarProducto = (indice) => {
  
  const carrito = obtenerCarrito();
  carrito.splice(indice, 1);

  
  guardarCarrito(carrito);

  
  actualizarContador(carrito);
  mostrarMensaje("Estás seguro que querés eliminar el producto?")
};

export const vaciarCarrito = () => {
  vaciarCarritoStorage();
  actualizarContador([]);
  mostrarMensaje("Estás seguro que querés vaciar el carrito?")
};