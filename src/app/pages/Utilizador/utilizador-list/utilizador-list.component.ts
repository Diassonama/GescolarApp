import { Component,Injector, Input, OnInit} from '@angular/core';
import { BasePage } from '@shared/base-page';
import { User } from '@core/models/index';
import {  Subject } from 'rxjs';
import { DecimalPipe } from '@angular/common';
import { ModalDismissReasons, NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UsersService } from '@service/index';
import { UtilizadorFormComponent } from '../utilizador-form/utilizador-form.component';
import { takeUntil } from 'rxjs/operators';



@Component({
  selector: 'app-utilizador-list',
  templateUrl: './utilizador-list.component.html',
  styleUrls: ['./utilizador-list.component.scss']
})
export class UtilizadorListComponent extends BasePage implements OnInit {
  private destroySubject: Subject<void> = new Subject();
  constructor(injector: Injector, private service: UsersService, public pipe: DecimalPipe, private modalService: NgbModal, public activeModal: NgbActiveModal,) {
    super(injector);
  }

  @Input() selected : string;
  user: User[] = [];
  error$ = new Subject<boolean>();
  public page = 1;
  public pageSize = 5;
  localUser : User[] = [];
  collectionSize = 0;
  closeResult = '';

  ngOnInit(): void {
    this.lista();
  }

  lista() {
    this.service.loadAll({}).pipe(takeUntil(this.destroySubject)).subscribe((data: any) => {
      this.user = data;
      this.localUser = data;
       if (this.localUser && this.localUser.length) {
        this.collectionSize = this.localUser.length;
      }
    });
  }

  applyFilter(filterValue: string) {
    let filterValueLower = filterValue.toLowerCase();
    if(filterValue === '' ) {
        this.lista();
    }
    else {
      this.user = this.localUser.filter((employee) => employee.Utilizador.toLowerCase().includes(filterValueLower))
    }
 }

  onAdd() {
    this.modalService.open(UtilizadorFormComponent, { ariaLabelledBy: 'modal-basic-title', size: 'lg' }).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
      this.lista();
    }
     , (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      this.lista();
    });
  }

  onEdit(employee: any){
    const modalref = this.modalService.open(UtilizadorFormComponent, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
    modalref.componentInstance.dados = employee;
    modalref.componentInstance.isReadOnly = true;
    modalref.result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
      this.lista();
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      this.lista();
    });
  }
 /*  onDelete(id: any) {
    this.showLoadingView();
    this.service.delete(id).subscribe((response: any) => {
      this.showMessageWithConfirm('Sucesso', 'Menu atualizado com sucesso', 'success').then(()=> this.activeModal.close('Update click'));
    }, (error: any) => {
      this.showMessage('Erro', 'Ocorreu um erro ao atualizar user, Tente novamente', 'error').then(()=> this.activeModal.close('Update click'));
    });
} */

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return `with: ${reason}`;
    }
  }

  ngOnDestroy() {
    // Unsubscribe from all observables
    this.destroySubject.next();
    this.destroySubject.complete();
  }

}
