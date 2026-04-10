interface CardProps{
    id?: string;
    name?: string;
    email?: string;
    src?: string;
}

export const Card: React.FC<CardProps> = ({name,email,src}:  CardProps)=>{
    return(
        <div className="card relative bg-white rounded-md shadow-md transition-transform  ease-in duration-300 transform hover:shadow-lg hover:-translate-y-2">
               <div className="card-body p-4">
            <h5 className="text-xl font-semibold mb-2 text-red-500">{name}</h5>
            <p className="text-red-600">{email}</p>
            
           

        </div>
        </div>
    )
}