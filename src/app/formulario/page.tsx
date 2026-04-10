'use client'
import { Button, InputText, Template, RenderIF, FieldError, useNotification,AuthenticatedPage } from '@/components'
import { useFotoService } from '@/resources/foto/foto.service'
import Link from 'next/link'
import { Formik, useFormik } from 'formik'
import { useState } from 'react';
import { FormProps, formScheme, formValidationScheme } from '@/app/formulario/FormScheme'


export default function FormularioPage() {
    const [loading, setLoading] = useState<boolean>(false);

    const [imagePreview, setImagePreview] = useState<string>();

    const service = useFotoService();
    const notification = useNotification();

    const formik = useFormik<FormProps>({
        initialValues: formScheme,
        onSubmit: handleSubmit,
        validationSchema: formValidationScheme
    })
    async function handleSubmit(dados: FormProps) {
        try {
            setLoading(true)

            const formData = new FormData();

            if (dados.file) {
                formData.append("file", dados.file)
            }

            formData.append("name", dados.name)
            formData.append("tags", dados.tags)

            await service.salvar(formData);

            setLoading(false);
            notification.notify("Cadastrado com sucesso!", "success");
            formik.resetForm();
            setImagePreview(undefined);

        } catch (error) {
            console.error(error)
            notification.notify("erro ao cadastrar", 'error');

        } finally {
            setLoading(false) // 👈 SEMPRE EXECUTA
        }
    }
    function onFileUpload(event: React.ChangeEvent<HTMLInputElement>) {
        if (event.target.files) {
            const file = event.target.files[0]

            formik.setFieldValue("file", file)
            // formik.setFieldTouched("file", true) <-- REMOVA ISSO

            const imageURL = URL.createObjectURL(file)
            setImagePreview(imageURL)
        }
    }
    return (
        <AuthenticatedPage>
            <Template loading={loading}>
                <section className='flex flex-col items-center justify-center my-5'>
                    <h5 className='mt-3 mb-10 text-3xl font-extrabold tracking-light text-gray-900'>Nova Imagem</h5>
                    <form onSubmit={formik.handleSubmit}>
                        <div className='grid grid-cols-1'>
                            <label className='block text-sm font-mediun leading-6 text-gray-700'>Name: *</label>

                            <input
                                type="text"
                                name="name"
                                onChange={formik.handleChange}
                                value={formik.values.name}
                                placeholder="digite o nome da imagem..."
                                className="hover:bg-green-200 border rounded-md p-2"
                            />
                            <FieldError error={formik.touched.name && formik.errors.name} />

                        </div>
                        <div className='grid grid-cols-1'>
                            <label className='block text-sm font-mediun leading-6 text-gray-700'>Tags: *</label>
                            <input
                                type="text"
                                name="tags"
                                onChange={formik.handleChange}
                                value={formik.values.tags}
                                placeholder="digite o nome da tag..."
                                className="hover:bg-green-200 border rounded-md p-2"
                            />
                            <FieldError error={formik.touched.tags && formik.errors.tags} />
                        </div>
                        <div className='mt-5 grid grid-cols-1'>
                            <label className='block text-sm font-mediun leading-6 text-gray-700'>Imagem: *</label>
                            <FieldError error={formik.touched.file && formik.errors.file} />
                            <div className='mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10 hover:bg-green-200'>
                                <div className='text-center'>
                                    <RenderIF condition={!imagePreview}>
                                        <svg className="w-20 h-20  ml-15 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                            <path fillRule="evenodd" d="M13 10a1 1 0 0 1 1-1h.01a1 1 0 1 1 0 2H14a1 1 0 0 1-1-1Z" clipRule="evenodd" />
                                            <path fillRule="evenodd" d="M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12c0 .556-.227 1.06-.593 1.422A.999.999 0 0 1 20.5 20H4a2.002 2.002 0 0 1-2-2V6Zm6.892 12 3.833-5.356-3.99-4.322a1 1 0 0 0-1.549.097L4 12.879V6h16v9.95l-3.257-3.619a1 1 0 0 0-1.557.088L11.2 18H8.892Z" clipRule="evenodd" />
                                        </svg>
                                    </RenderIF>
                                    <div className='mt-4 flex- text-sm leanding-6 text-gray-600'>
                                        <label className='relative cursor-poiter rounded-md bg-white font-semibold text-indigo-600'>

                                            <RenderIF condition={!imagePreview}>
                                                <span>Clique para o upload da imagem</span>
                                            </RenderIF>

                                            <RenderIF condition={!!imagePreview}>
                                                <img src={imagePreview} width={250} className='rounded-md' />

                                            </RenderIF>


                                            <input
                                                key={imagePreview} // força re-render
                                                onChange={onFileUpload}
                                                type='file'
                                                className='sr-only'
                                            />
                                        </label>

                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='mt-5 flex items-center justify-end gap-x-6'>

                            <Button
                                style='bg-blue-500 hover:bg-blue-300 hover:w-18'
                                type='submit'
                                label='enviar'
                            />


                            <Link href="/usuarios">
                                <Button style='bg-red-500 hover:bg-red-300 hover:w-23' type='button' label='cancelar' />
                            </Link>

                        </div>
                    </form>

                </section>

            </Template>
        </AuthenticatedPage>




    )
}