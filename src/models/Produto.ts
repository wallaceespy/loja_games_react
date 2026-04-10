import { NumericTransformer } from "../utils/NumericTransformer";
import type Categoria from "./Categoria";



 transformer: new NumericTransformer() 


export default interface Produto {
    id: number;
    nome: string;
    preco: number;
    foto: string;
    categoria: Categoria | null;
}