'use client'
import { Button, ImageCard, InputText, Template, useNotification } from "@/components";
import { Foto } from "@/resources/foto/foto.resource";
import { useFotoService } from '@/resources'
import Link from "next/link";
import { useState } from "react";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { AuthenticatedPage } from "@/components/AuthenticatedPage";


export default function imagensPage() {
    const notification = useNotification();
    const useService = useFotoService();
    const [foto, setFoto] = useState<Foto[]>([]);
    const [name, setName] = useState<string>("");
    const [tags, setTags] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [extension, setExtension] = useState<string>('')
    const params = useSearchParams();

    useEffect(() => {
        if (params.get("login") === "success") {
            notification.notify("Usuário logado com sucesso", "success");
        }
    }, []);
    useEffect(() => {
        buscarImagem();
    }, []);

    async function buscarImagem() {
        setLoading(true);
        const result = await useService.buscar(name, tags, extension);
        setFoto(result);
        console.table(result)
        setLoading(false);
        if (result.length) {
            notification.notify("fotos carregadas com sucesso!", "success")
        }

    }

    function renderFoto(foto: Foto) {
        return (
            <ImageCard key={foto.url} src={foto.url} dataUpload={foto.uploadDate} name={foto.name} tamanho={foto.size} extension={foto.extension} />
        )
    }
    function renserFotos() {
        return foto.map(renderFoto)

    }

    return (
        <AuthenticatedPage>
            <Template loading={loading}>

                <section className="flex flex-col items-center justify-center my-5">
                    <div className="flex space-x-4">
                        <InputText
                            onChange={event => setName(event.target.value)}
                            placeholder="digite o nome..." style="hover:bg-green-200 border rounded-md p-2"
                        />

                        <InputText
                            onChange={event => setTags(event.target.value)}
                            placeholder="digite a(s) tag(s)..." style="hover:bg-green-200 border rounded-md p-2"
                        />

                        <select onChange={event => setExtension(event.target.value)} className='border px-4 py-2 rounded-lg text-gray-900 hover:bg-green-200 border rounded-md p-2 '>
                            <option value="">All formats</option>
                            <option value="PNG">PNG</option>
                            <option value="JPEG">JPEG</option>
                            <option value="GIF">GIF</option>

                        </select>
                        <Button style="bg-blue-500 hover:bg-blue-300" onClick={buscarImagem} label="buscar" />

                        <Link href={"/formulario"} >

                            <Button style="bg-yellow-500 hover:bg-yellow-300" label="adicionar imagem..." />
                        </Link>
                    </div>
                </section>
                <section className="grid grid-cols-4 gap-8">
                    {
                        renserFotos()
                    }
                </section>

            </Template>
        </AuthenticatedPage>

    )
}