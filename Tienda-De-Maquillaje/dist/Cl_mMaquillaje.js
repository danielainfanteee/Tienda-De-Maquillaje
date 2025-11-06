export class Cl_mMaquillaje {
    constructor({ marca, producto, codigo, precio, }) {
        this._marca = "";
        this._producto = "";
        this._codigo = "";
        this._precio = 0;
        this.marca = marca;
        this.producto = producto;
        this.codigo = codigo;
        this.precio = precio;
    }
    set marca(marca) {
        this._marca = marca.trim().toUpperCase();
    }
    get marca() {
        return this._marca;
    }
    set producto(producto) {
        this._producto = producto.trim().toUpperCase();
    }
    get producto() {
        return this._producto;
    }
    set codigo(codigo) {
        this._codigo = codigo.trim().toUpperCase();
    }
    get codigo() {
        return this._codigo;
    }
    set precio(precio) {
        this._precio = +precio.toFixed(2);
    }
    get precio() {
        return this._precio;
    }
    error() {
        const errores = [];
        if (this._marca.length === 0) {
            errores.push("La marca no puede estar vacía.");
        }
        if (this._codigo.length === 0) {
            errores.push("El código no puede estar vacío.");
        }
        if (errores.length > 0) {
            alert(errores.join("\n")); // Muestra todos los errores en una sola alerta
            return errores.join(" ");
        }
        return false;
    }
    toJSON() {
        return {
            marca: this._marca,
            producto: this._producto,
            codigo: this._codigo,
            precio: this._precio
        };
    }
}
