import { Request,Response } from "express";
import AbstractController from "./AbstractController";
import { CuponModel } from "../modelsNOSQL/Cupon";

export default class CuponController extends AbstractController{
    //Singleton
    //Atributos de clase
    private static _instance:CuponController;
    //Métodos de clase
    public static get instance():CuponController{
        return this._instance || 
        (this._instance = new this("Cupon"));
    }
    //Metodo de instancia
    protected initRoutes(): void {
        this.router.get('/listarCupones',
            this.getListarCupones.bind(this));
        this.router.post('/crearCupon',
            this.postCrearCupon.bind(this));    
    }

    private async getListarCupones(req:Request,res:Response):Promise<void>{
        //SELECT
        try{
            const cupones = await CuponModel.find().sort({createdAt:-1});
            res.status(200).json(cupones);
        }catch(err){
            console.log(err);
            res.status(500).json(err)
        }
        
    }
    private async postCrearCupon(req:Request,res:Response):Promise<void>{
        //CREATE
        try{
            console.log(req.body);
            await CuponModel.create(req.body);
            res.status(200).json({message:"Registro de cupon exitoso"});
        }catch(err){
            console.log(err);
            res.status(500).json(err)
        }
    }

}
