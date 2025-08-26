import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BrowserModule} from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-lista',
  imports: [ReactiveFormsModule, CommonModule, FormsModule],
  templateUrl: './lista.html',
  styleUrl: './lista.css'
})

export class Lista {
lista:any=[];
item: any;
nuevoItem:any;
valor=[];
clickado:boolean =false;
mostrarLLeno:boolean=false;
mostrarVacio:boolean=false;
mostrarMensaje:boolean=false;
mostrarImg:boolean=false;

agregarItem() {
  console.log(this.nuevoItem)
this.mostrarLLeno=false;
this.mostrarVacio=false;

    if ((this.nuevoItem !== '')&& (this.nuevoItem !== undefined)){
      this.lista.push(this.nuevoItem);
      this.nuevoItem = '';
      this.clickado = true;
      if(this.mostrarMensaje===true){
         this.mostrarMensaje=false;
         this.mostrarVacio=false;
      }

    }else{
      this.mostrarMensaje=true;
      this.mostrarVacio=false;
    }
  }
mostrarBowl(){
  this.clickado=false;
  if(this.lista.length <= 0){
    this.mostrarVacio=true;
    // this.mostrarImg=true;
  }else{
    this.mostrarLLeno=true;
  }
}

}
