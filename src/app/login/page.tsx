'use client'
import { Template, RenderIF, InputText, Button, FieldError, useNotification } from "@/components"
import { useState } from "react";
import { LoginForm, ValidationScheme, formScheme } from '@/app/login/FormScheme'
import { useFormik } from 'formik'
import { useUserService } from '@/resources'
import { useRouter } from 'next/navigation'
import { AccessToken, Credentials, User } from "@/resources/users/user.resource";


export default function LoginPage() {
   const [loading, setLoading] = useState<boolean>(false);
   const [newUser, setNewUser] = useState<boolean>(false);
   const auth = useUserService();
   const notification = useNotification();
   const router = useRouter();

   const formik = useFormik<LoginForm>({
      initialValues: formScheme,
      validationSchema: ValidationScheme,
      onSubmit: onSubmit
   })
   async function onSubmit(values: LoginForm) {
      if (!newUser) {
         const credentials: Credentials = { email: values.email, password: values.password }
         try {
            const accessToken: AccessToken = await auth.authenticate(credentials);
            auth.initSession(accessToken)
             console.log("sessão está válida?", auth.isSessionValid());
            router.push("/imagens?login=success");

         } catch (error: any) {
            const message = error?.message;
            notification.notify(message, "error");
         }
      } else {
        const user : User = {name: values.name, email: values.email, password: values.password}
       try {
         await auth.save(user)
         notification.notify("usuário cadastrado com sucesso!", "success")
         formik.resetForm();
         setNewUser(false);
       } catch (error : any) {
         const message = error?.message;
         notification.notify(message, "error")
       }
      }
      console.log(values)
   }
   return (
      <Template loading={loading}>
         <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">

            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
               <h2 className="mt-10 text-center text-1xl font-bold leading-9 tracking-light text-gray-900">
                  {newUser ? "Criar novo usuário" : "Login da conta"}</h2>
            </div>

            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
               <form className="space-y-2" onSubmit={formik.handleSubmit}>
                  <RenderIF condition={newUser}>
                     <div>
                        <label className="block text-sm font-medium leading-6 text-gray-900 ">Name:</label>
                     </div>
                     <div className="mt-2">
                        <InputText style="w-full" name="name" value={formik.values.name} onChange={formik.handleChange} />
                        <FieldError error={formik.errors.name} />
                     </div>
                  </RenderIF>

                  <div>
                     <label className="block text-sm font-medium leading-6 text-gray-900 ">email:</label>
                  </div>
                  <div className="mt-2">
                     <InputText style="w-full" name="email" value={formik.values.email} onChange={formik.handleChange} />
                     <FieldError error={formik.touched.email && formik.errors.email} />
                  </div>
                  <div>
                     <label className="block text-sm font-medium leading-6 text-gray-900 ">senha:</label>
                  </div>
                  <div className="mt-2">
                     <InputText style="w-full" type="password" name="password" value={formik.values.password} onChange={formik.handleChange} />
                     <FieldError error={formik.errors.password} />
                  </div>

                  <RenderIF condition={newUser}>
                     <div>
                        <label className="block text-sm font-medium leading-6 text-gray-900 "> confirmar senha:</label>
                     </div>
                     <div className="mt-2">
                        <InputText style="w-full" type="password" name="passwordMath" value={formik.values.passwordMath} onChange={formik.handleChange} />
                        <FieldError error={formik.errors.passwordMath} />
                     </div>
                  </RenderIF>

                  <div>
                     <RenderIF condition={newUser}>
                        <Button type="submit" style="bg-indigo-700 hover:bg-indigo-500" label="cadastrar"
                        />
                        <Button type="button" style="bg-red-700 hover:bg-red-500 mx-2" label="cancelar"
                           onClick={event => setNewUser(false)} />
                     </RenderIF>
                     <RenderIF condition={!newUser}>
                        <Button type="submit" style="bg-indigo-700 hover:bg-indigo-500" label="entrar"
                        />
                        <Button type="button" style="bg-red-700 hover:bg-red-500 mx-2" label="novo usuário"
                           onClick={event => setNewUser(true)} />

                     </RenderIF>
                  </div>


               </form>

            </div>

         </div>
      </Template>
   )
}