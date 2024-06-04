import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CaixaRoutingModule } from './caixa-routing.module';
import { FormsModule } from '@angular/forms';
import { FormularioModule } from '../formulario.module';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    CaixaRoutingModule,
    FormsModule,
    FormularioModule,
  ]
})
export class CaixaModule { }
