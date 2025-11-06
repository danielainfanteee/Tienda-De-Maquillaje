// Tipo de maquillaje
type Makeup = {
  marca: string;
  producto: string;
  codigo: string;
  precio: number;
  getFullName: () => string;
};

// Función para formatear un objeto de maquillaje como texto
function formatearMaquillaje(maquillajeObj: Makeup): string {
  const marca = maquillajeObj.marca;
  const producto = maquillajeObj.producto;
  const codigo = maquillajeObj.codigo;
  const precio = maquillajeObj.precio.toFixed(2);

  return `Marca: ${marca}, Producto: ${producto}, Código: ${codigo}, Precio: $${precio}`;
}

export { formatearMaquillaje };
