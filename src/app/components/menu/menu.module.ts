import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MenuRoutingModule } from './menu-routing.module';
import { MenuListComponent } from './menu-list/menu-list.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '@shared/shared.module';


@NgModule({
  declarations: [MenuListComponent],
  imports: [
    CommonModule,
    MenuRoutingModule,
    NgbModule,
    FormsModule,
    SharedModule,
  ]
})
export class MenuModule { }

