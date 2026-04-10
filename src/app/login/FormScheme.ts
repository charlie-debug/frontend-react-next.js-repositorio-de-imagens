import * as Yup from 'yup'

export interface LoginForm {
    name?: string;
    email: string;
    password: string;
    passwordMath?: string;
}
export const ValidationScheme = Yup.object().shape({  
    email: Yup.string().trim().required("email obrigatório!").email("digite um email válido!"),
    password: Yup.string().required("senha obrigatória!").min(8, "a senha deve ter no mínimo 8 caracteres!"),
     passwordMath: Yup.string().oneOf([Yup.ref("password")], "as senhas não são iguais!")
})
export const formScheme: LoginForm = { name: "", email: "", password: "", passwordMath: "" }

