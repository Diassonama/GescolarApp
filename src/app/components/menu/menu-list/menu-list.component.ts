import { Component, EventEmitter, Injector, Input, OnInit, Output, PipeTransform } from '@angular/core';
import { BasePage } from '@shared/base-page';
import { Menu2Service } from '@service/menu2.service';
import { MenuService } from '@service/menu.service';
import { Menu } from '@core/models/index';
import { Observable, Subject, empty } from 'rxjs';
import { catchError, map, startWith, takeUntil } from 'rxjs/operators';
import { FormControl } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { ModalDismissReasons, NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { MenuFormComponent } from '../menu-form/menu-form.component';




@Component({
  selector: 'app-menu-list',
  templateUrl: './menu-list.component.html',
  styleUrls: ['./menu-list.component.scss'],
})
export class MenuListComponent extends BasePage implements OnInit {
  [x: string]: any;
  private destroySubject: Subject<void> = new Subject();
  constructor(injector: Injector, private menuService: Menu2Service,public activeModal: NgbActiveModal,
    public pipe: DecimalPipe, private modalService: NgbModal,private menuService2: MenuService) {
    super(injector);
  }
  menu: Menu[] = [];
  error$ = new Subject<boolean>();
  public page = 1;
  public pageSize = 5;
  @Input() selected : string;

  localMenu : Menu[] = [];
  collectionSize = 0;
  closeResult = '';


  ngOnInit(): void {
    this.lista();
  }

  lista() {
    this.menuService.list().pipe(takeUntil(this.destroySubject)).subscribe((data: any) => {
      this.menu = data;
      this.localMenu = data;
       if (this.localMenu && this.localMenu.length) {
        this.collectionSize = this.localMenu.length;
      }
    });
  }

  applyFilter(filterValue: string) {
    let filterValueLower = filterValue.toLowerCase();
    if(filterValue === '' ) {
        this.lista();
    }
    else {
      this.menu = this.localMenu.filter((employee) => employee.Nome.toLowerCase().includes(filterValueLower)
      || employee.Path.toLowerCase().includes(filterValueLower))
    }
 }

 delete(id: any) {
  this.showLoadingView();
  this.menuService2.delete(id).pipe(takeUntil(this.destroySubject)).subscribe((response: any) => {
      this.showMessage('Sucesso', 'Menu apagado com sucesso', 'success').then(()=> this.activeModal.close('Update click'));
  }, (error: any) => {
    this.showMessage('Erro', 'Ocorreu um erro ao apagar Menu, Tente novamente', 'error').then(()=> this.activeModal.close('Update click'));
  });
}

  onAdd() {
    this.modalService.open(MenuFormComponent, { ariaLabelledBy: 'modal-basic-title', size: 'lg' }).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
      console.log('Modal close result', this.closeResult);
      this.lista();

    }
     , (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      console.log('Modal close result', this.closeResult);
      this.lista();

    });
  }

  onEdit(employee: any){
    const modalref = this.modalService.open(MenuFormComponent, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
    modalref.componentInstance.dados = employee;
    modalref.componentInstance.isReadOnly = true;
    modalref.result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
      console.log('Modal close result', this.closeResult);
      this.lista();
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      console.log('Modal close result', this.closeResult);
      this.lista();
    });
  }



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
