// Función para formatear un objeto de maquillaje como texto
function formatearMaquillaje(maquillajeObj) {
    const marca = maquillajeObj.marca;
    const producto = maquillajeObj.producto;
    const codigo = maquillajeObj.codigo;
    const precio = maquillajeObj.precio.toFixed(2);
    return `Marca: ${marca}, Producto: ${producto}, Código: ${codigo}, Precio: $${precio}`;
}
export { formatearMaquillaje };
