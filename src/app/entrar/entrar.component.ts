import { Component, OnInit } from '@angular/core';
import { AuthService } from '../service/auth.service';
import { UserLogin } from '../model/UserLogin';
import { Router } from '@angular/router';
import { User } from '../model/User';
import { environment } from 'src/environments/environment.prod';
import { error } from '@angular/compiler/src/util';

@Component({
  selector: 'app-entrar',
  templateUrl: './entrar.component.html',
  styleUrls: ['./entrar.component.css']
})
export class EntrarComponent implements OnInit {

  userLogin: UserLogin = new UserLogin()
  constructor(
    private auth: AuthService,
    private router: Router
  ) { }

  ngOnInit() {
    window.scroll(0,0)
  }
entrar(){
  this.auth.entrar(this.userLogin).subscribe((resp: UserLogin)=>{
    this.userLogin=resp

    environment.foto = this.userLogin.foto
    environment.id = this.userLogin.id
    environment.nome = this.userLogin.nome
    environment.Token = this.userLogin.token

    this.router.navigate(['/inicio'])
  }, error=>{
    if (error.status === 500){
        alert('Usuario ou senha estão incorretos!!!')
      }
    })
  }

}
