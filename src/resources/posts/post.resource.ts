import { author } from "./author";
import {comments} from '@/resources/posts/comments'

export interface Posts {
  id?: string;
  date: string; // Date no backend vira string no JSON
  title: string;
  body: string;
  author: author;
  comments: comments[];
}