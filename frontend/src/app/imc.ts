import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Imc {
  constructor(private http:HttpClient){}
  calcular(peso:number,altura:number){
    return this.http.get<any>(`http://localhost:3000/imc/calcular?peso=${peso}&altura=${altura}`);
  }

}
 