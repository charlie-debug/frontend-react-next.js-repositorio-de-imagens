import { Foto } from '@/resources/foto/foto.resource'
import {useUserService} from '@/resources'
import { UserSessionToken } from '../users/user.resource';
 
class FotoService {

    BaseURL: string;
    auth = useUserService();
    

    constructor() {
        this.BaseURL = 'http://localhost:8080/fotos'; // ou sua URL real
    }


    async buscar(name: string="", tags: string="", extension:string=""): Promise<Foto[]> {
        const userSession = this.auth.getUserSesion();
          //http://localhost:8080/fotos?name=img1&tags=tag1&extension=png
        const url = `${this.BaseURL}?name=${name}&tags=${tags}&extension=${extension}`
        const response = await fetch(url, {
            headers:{
                "Authorization": `Bearer ${userSession?.accessToken}`
            }
        });
        return await response.json();

    }
    async salvar(dados: FormData): Promise<string> {
        const userSession = this.auth.getUserSesion();
        const response = await fetch(this.BaseURL, {
            method: 'POST',
            body: dados,
            headers:{
                "Authorization": `Bearer ${userSession?.accessToken}`
            }

        });

        if (!response.ok && response.status !== 201) {
            throw new Error('Erro ao salvar imagem');
        }

        return response.headers.get('location') ?? 'sucesso';
    }    
    
}



export const useFotoService = () => new FotoService();