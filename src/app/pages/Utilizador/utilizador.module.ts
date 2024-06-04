import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UtilizadorRoutingModule } from './utilizador-routing.module';
import { FormularioModule } from '@component/index';
import { UtilizadorListComponent } from './utilizador-list/utilizador-list.component';


@NgModule({
  declarations: [UtilizadorListComponent],
  imports: [
    CommonModule,
    UtilizadorRoutingModule,
    FormularioModule
  ]
})
export class UtilizadorModule { }
