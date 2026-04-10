import * as Yup from 'yup'
export interface FormProps {
    name: string;
    tags: string;
    file: string | Blob
}
export const formScheme: FormProps = { name: '', tags: '', file: '' }
export const formValidationScheme = Yup.object().shape({
    name: Yup.string().trim()
        .required("nome da imagem é obrigatório!").max(50, "limite permitido 8 caracteres"),
    tags: Yup.string().trim()
        .required("tag(s) da imagem(ns) é obrigatório!").max(50, "limite permitido 8 caracteres"),
    file: Yup.mixed<Blob>().required("selecione uma imagem para fazer upload")
        .test('size', "a imagem não pode ser maior que 4MB", (file) => {
            return file.size < 4000000;
        })
        .test('type', 'tipos permitidos: jpeg, gif, png', (file) => {
            return file.type === 'image/jpeg' || file.type === 'image/gif' || file.type === 'image/png';
        })

})