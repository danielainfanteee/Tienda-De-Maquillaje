import { Cl_mMaquillaje } from "./Cl_mMaquillaje.js";
import type { iMaquillaje } from "./Cl_mMaquillaje.js";

export default class Cl_mTienda {
    private tienda: Cl_mMaquillaje[] = [];
    agregarMaquillaje({
        maquillaje,
        callback,
    }: {
        maquillaje: Cl_mMaquillaje;
        callback: (error: string | false) => void;
    }): void {
        let error = maquillaje.error();
        if(error){
            callback (error);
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
    listar(): iMaquillaje[] {
        let lista: iMaquillaje[] = [];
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