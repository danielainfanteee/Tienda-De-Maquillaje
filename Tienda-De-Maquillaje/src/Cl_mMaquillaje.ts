export interface iMaquillaje {
    marca: string;
    producto: string;
    codigo: string;
    precio: number;
}

export class Cl_mMaquillaje {
    private _marca: string = "";
    private _producto: string = "";
    private _codigo: string = "";
    private _precio: number = 0;

    constructor({marca, producto, codigo, precio,}: {marca: string,
        producto: string;
        codigo: string;
        precio: number;}) {
        this.marca = marca;
        this.producto = producto;
        this.codigo = codigo;
        this.precio = precio;
    }
    set marca(marca: string){
        this._marca = marca.trim().toUpperCase();
    }
    get marca(): string {
        return this._marca;
    }
    set producto(producto: string){
        this._producto = producto.trim().toUpperCase();
    }
    get producto(): string {
        return this._producto;
    }
    set codigo(codigo: string){
        this._codigo = codigo.trim().toUpperCase();
    }
    get codigo(): string {
        return this._codigo;
    }
    set precio (precio: number){
        this._precio = +precio.toFixed(2);
    }
    get precio(): number {
        return this._precio;
    }
    error(): string | false {
    const errores: string[] = [];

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

    return false}

    toJSON(): iMaquillaje {
        return {
            marca: this._marca,
            producto: this._producto,
            codigo: this._codigo,
            precio: this._precio
        
        }

    }




}






        
    
