import { modelOptions,prop,getModelForClass } from "@typegoose/typegoose";

@modelOptions({
    schemaOptions:{
        collection:'cupones',
        timestamps:false //agregar dos atributos createdAt y updatedAt

    }
})

export class Cupon{
    @prop({required:true,trim:true, unique:true})
    public codigo!:string;
    @prop({required:true})
    public descuento_porcentaje!:number;
    @prop({required:true, default:true})
    public activo!:boolean;
}
export const CuponModel = getModelForClass(Cupon);
