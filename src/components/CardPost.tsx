import { author } from '@/resources/posts/author'
import { comments } from '@/resources/posts/comments'
import { text } from 'stream/consumers';



interface CardPostProps {
    id?: string;
    date?: string;
    title?: string;
    body?: string;
    author?: string;
    comments: comments[];
   src?: string;
}



export const CardPost: React.FC<CardPostProps> = ({ id, date, title, body, author, comments , src}: CardPostProps) => {
    //a função download não está funcionando desse modo, pois a imagem não está em um dos nossos repositórios...
    function download(){
        window.open(src,"_blank")
    }
    return (
        <div  className="card relative bg-white rounded-md shadow-md transition-transform  ease-in duration-300 transform hover:shadow-lg hover:-translate-y-2">
            <div onClick={download} className="card-body p-4 bg-yellow-200">
                <img  onClick={download} src="https://tse2.mm.bing.net/th/id/OIP.LyGBYa2Ep_JbwKRw4DeUpQHaCU?rs=1&pid=ImgDetMain&o=7&rm=3" />
                DATA: <p className="text-gray-600">{date}</p>
                TÍTULO:<p className="text-gray-600">{title}</p>
                CORPO:<p className="text-gray-600">{body}</p>
                AUTOR:<p className="text-gray-600">{author}</p>
             
             
              <div className='bg-indigo-500 text-white rounded-md px-4 py-8'>
                 COMENTÁRIOS:{comments.map(comment => (
                    <div key={comment.date}>
                        <strong>{comment.author.name}</strong>: {comment.text}
                    </div>
                ))}
                </div> 


            </div>
        </div>
    )
}