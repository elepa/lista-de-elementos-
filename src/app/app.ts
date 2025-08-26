import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Lista } from './lista/lista';
import { FormsModule  } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Lista],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'lista-Frutas';
}
