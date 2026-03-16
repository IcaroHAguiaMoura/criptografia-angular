import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  senha = "";
  resultado: string = "";

  constructor(private http: HttpClient){}

  criptografar(){

    this.http.post<any>(
      'http://localhost:8080/api/criptografia/criptografar',
      {senha: this.senha}
    ).subscribe(res =>{
      
      this.resultado = res.resultado;

    });

  }


  descriptografar(){

  this.http.post<any>(
    'http://localhost:8080/api/criptografia/descriptografar',
    {senha: this.senha}
  ).subscribe(res =>{
    this.resultado = res.resultado;
  });

}

}