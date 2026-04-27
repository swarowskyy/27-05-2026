import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('imc')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('calcular')
  calcularImc(@Query('peso')peso:string, @Query('altura')altura:string,){
    //casting de variavel
  const p = parseFloat(peso);
  const h = parseFloat(altura);
  const imc = p/(h*h);
  let resultado= '';
  if(imc<18.5){
    resultado="Abaixo do peso normal.";
  }
  else if(imc<24.9){
     resultado="Peso normal.";
   }
  else if(imc<29.9){
     resultado="Acima do peso.";

   }else{
    resultado="Obesidade.";
   }
   return{
    imc:imc.toFixed(2),
   resultado:resultado

   };
  }
}
