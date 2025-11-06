export default class Cl_mTienda {
    constructor() {
        this.tienda = [];
    }
    agregarMaquillaje({ maquillaje, callback, }) {
        let error = maquillaje.error();
        if (error) {
            callback(error);
            return;
        }
        let existe = this.tienda.find((t) => t.codigo === maquillaje.codigo);
        if (existe) {
            callback("El código del maquillaje ya está registrado.");
            return;
        }
        this.tienda.push(maquillaje);
        callback(false);
    }
    listar() {
        let lista = [];
        this.tienda.forEach((maquillaje) => {
            lista.push({
                marca: maquillaje.marca,
                producto: maquillaje.producto,
                codigo: maquillaje.codigo,
                precio: maquillaje.precio,
            });
        });
        return lista;
    }
}
