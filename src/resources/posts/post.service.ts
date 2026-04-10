import {Posts} from '@/resources/posts/post.resource'

class PostService{
    baseURL: string = "http://localhost:8080/posts"

      async buscarId(id:string=""): Promise<Posts>{
        const url= `${this.baseURL}/${id}`
        const response = await fetch(url);
        return await response.json();
      }
}
export const  usePostService = ()=> new PostService;
