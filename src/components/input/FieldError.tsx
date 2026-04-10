interface FildErrorProps{
    error?: any | null 
}

export const FieldError: React.FC<FildErrorProps> = ({error} : FildErrorProps)=>{
  if(error){
    return(
        <span className="text-red-500 text-sm">{error}</span>
    )
  }
  return false
  
}