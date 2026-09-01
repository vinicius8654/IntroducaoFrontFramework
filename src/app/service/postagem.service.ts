import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Token } from '@angular/compiler';
import { Injectable } from '@angular/core';
import { Observable, ObservedValueOf } from 'rxjs';
import { environment } from 'src/environments/environment.prod';
import { Postagem } from '../model/Postagem';

@Injectable({
  providedIn: 'root'
})
export class PostagemService {

  constructor(
    private http: HttpClient
  ) { }

  
  token = {
  headers: new HttpHeaders().set('Authorization', environment.Token)
  }

  getAllPostagens():Observable<Postagem[]>{
    return this.http.get<Postagem[]>('http://localhost:8080/postagem', this.token )
  }
  getByIdPostagem(id: number):Observable<Postagem>{
    return this.http.get<Postagem>(`https://localhost:8080/postagem${id}`,this.token)
  }
  postPostagem(postagem:Postagem): Observable<Postagem>{
    return this.http.post<Postagem>('http://localhost:8080/postagem', postagem, this.token)
  }
  deletePostagem(id:number){
    return this.http.delete(`http://localhost:8080/postagem${id}`, this.token)
  }
  putPostagem(postagem: Postagem): Observable<Postagem>{
    return this.http.put<Postagem>('https://localhost/8080/postagem', postagem,this.token)
  }
}


