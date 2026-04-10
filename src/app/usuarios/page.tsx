'use client'
import { Template, ImageCard, Card, Button, InputText, useNotification, AuthenticatedPage } from "@/components";
import { User } from "@/resources/users/user.resource";
import { useUserService } from '@/resources/users/user.service'
import { useState } from 'react';
import Link from "next/link";




export default function UsuariosPage() {
    /*  const Imagem1 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtflbTwKvhCgFjvjOG0AoKTXkpoFfrqKagrg&s";
      const Imagem2 = "https://img.freepik.com/fotos-gratis/fotografia-em-close-up-dos-farois-de-um-carro-vermelho-moderno_181624-25381.jpg?semt=ais_wordcount_boost&w=740&q=80";
      const frente = "Frente";
      const farol = "farol"
      const [codigoImagem, setCodigoImagem] = useState<number>(1);
      const [urlImagem, setUrlImagem] = useState<string>(Imagem1);
      const [posicao, setPosicao] = useState<string>(frente);
  
      function MudarImagem() {
          if (codigoImagem == 1) {
              setCodigoImagem(2)
              setUrlImagem(Imagem2);
              setPosicao(farol);
          } else {
              setCodigoImagem(1)
              setUrlImagem(Imagem1)
              setPosicao(frente)
          }
  
      }*/
    const notification = useNotification();
    const useService = useUserService();
    const [user, setUser] = useState<User[]>([]);
    const [query, setQuery] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false)

    async function buscarUsuario() {
        setLoading(true)
        console.log("valor digitadoo:", query)
        const result = await useService.buscar();
        setUser(result);
        console.table(result)
        setLoading(false)
        if (result.length) {
            notification.notify("usuários carregados", "success")
        }

    }
    function renderUser(usuario: User) {
        return (
            <Card key={usuario.email} name={usuario.name} email={usuario.email} />
        )
    }
    function renderUsers() {
        return user.map(renderUser)
    }

    return (
        <AuthenticatedPage>
            <Template loading={loading}>
                <section className="flex flex-col items-center justify-center my-5">
                    <div className="flex space-x-4">
                        <InputText onChange={event => setQuery(event.target.value)} style="hover:bg-green-200" placeholder="digite o nome do usuário..." />
                        <select className="border  px-3 py-2 rounded-lg text-gray-900 hover:bg-green-200">
                            <option>Todos os usuários</option>
                        </select>
                        <Button style="bg-blue-500 hover:bg-blue-300" label="buscar" onClick={buscarUsuario} />

                        <Link href={"/formulario"} >

                            <Button style="bg-yellow-500 hover:bg-yellow-300" label="adicionar usuario..." />
                        </Link>


                    </div>
                </section>

                <section className="grid grid-cols-4 gap-8">
                    {
                        renderUsers()
                    }
                </section>
            </Template>
        </AuthenticatedPage>


    )
}