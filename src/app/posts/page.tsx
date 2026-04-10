'use client'
import { useState } from 'react'
import { usePostService } from '@/resources/posts/post.service'
import { Card, Template, useNotification,AuthenticatedPage } from '@/components'
import { Posts } from '@/resources/posts/post.resource'
import { CardPost } from '@/components'

export default function PostsPage() {
    const useService = usePostService();
    const notification = useNotification();

    const [post, setPost] = useState<Posts | null>(null);
    const [queryID, setQueryID] = useState('');
    // const img = 'https://s.zst.com.br/cms-assets/2021/06/google-tradutor-5.jpg';
    const [loading, setLoading] = useState<boolean>(false)

    async function buscarPostID() {
        setLoading(true)
        console.log("valor digitado:", queryID)
        const result = await useService.buscarId(queryID);
        setPost(result);
        console.table(result);
        setLoading(false)

        if (result != null) {
            notification.notify("post carregado com sucesso!", 'success')
        }

    }

    function mostrarPostID() {
        if (!post) return null;

        return (
            <CardPost

                title={post.title}
                body={post.body}
                date={post.date}
                author={post.author.name}
                comments={post.comments}
            />
        )
    }
    return (
        <AuthenticatedPage>
        <Template loading={loading}>
            <section className="flex flex-col items-center justify-center my-5">
                <div className="flex space-x-4">
                    <input onChange={event => setQueryID(event.target.value)} type="text" className="border px-4 py-2 rounded-lg text-gray-900" />
                    <select className="border  px-3 py-2 rounded-lg text-gray-900" >
                        <option>Todos os posts</option>
                    </select>

                    <button className="bg-blue-500 text-white px-4 py-2 rounded-lg" onClick={buscarPostID}>buscar</button>
                    <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg" >Adicionar post</button>

                </div>
            </section>

            <section className="grid grid-cols-4 gap-8">
                {
                    mostrarPostID()
                }
            </section>
        </Template>
        </AuthenticatedPage>
    )
}