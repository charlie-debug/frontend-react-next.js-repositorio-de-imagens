
import {author} from '@/resources/posts/author'
export interface comments {
  text: string;
  date: string;
  author: {
    id: string;
    name: string;
  };
}