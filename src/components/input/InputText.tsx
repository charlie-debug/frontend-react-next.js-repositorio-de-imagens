interface InputTextProps{
  style?: string
  onChange?: (event: React.ChangeEvent<HTMLInputElement>)=>void
  placeholder?: string
  name?: string;  
  value?: string;
  type?: string;
}



export const InputText: React.FC<InputTextProps> = ({style, type="text",...rest}: InputTextProps)=>{
return(
<input type={type}
{...rest}
className={`${style} border rounded-lg px-3 py-2 text-gray-500`}

/>
)
}