import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Imc } from './imc';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
  peso: number=0;
  altura: number=0;
  resultado: any;
  constructor(private imcService:Imc){}
 calcular(){
  this.imcService.calcular(this.peso, this.altura).subscribe(res=>{
    this.resultado=res;
  })
 }
}
