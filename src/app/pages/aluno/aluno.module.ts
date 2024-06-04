import { FormularioModule } from '@component/index';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AlunoRoutingModule } from './aluno-routing.module';
import { FormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SharedModule } from '@shared/shared.module';
import { AlunoComponent } from './aluno.component';

//import { AlunoFormComponent } from '@components/Aluno-Form/AlunoFormComponent';


@NgModule({
  declarations: [AlunoComponent, ],
  imports: [
   // CommonModule,
    AlunoRoutingModule,
    NgbModule,
    FormsModule,
    FormularioModule,
  ],

})
export class AlunoModule { }
