import { DecimalPipe } from '@angular/common';
import {  Component, Injector, OnInit, PipeTransform } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ModalDismissReasons, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { debounceTime, map, startWith, takeUntil } from 'rxjs/operators';
import { Turma, ListaNominal } from '@core/models/index';
import { TurmaService,ReportServerService  } from '@service/index';
import { TurmaFormComponent } from '../turma-form/turma-form.component';
import {BasePage} from '@shared/base-page'
import { Publico } from '@shared/publico';
import { Subject } from 'rxjs';


@Component({
  selector: 'app-turma-list',
  templateUrl: './turma-list.component.html',
  styleUrls: ['./turma-list.component.scss']
})
export class TurmaListComponent extends BasePage  implements OnInit {
  [x: string]: any;
  private destroySubject: Subject<void> = new Subject();
  constructor(injector: Injector,
    private modalService: NgbModal,
    public pipe: DecimalPipe,
    private publico: Publico,
    private reportServico: ReportServerService,
    private turmaService: TurmaService
    ) {
    super(injector);
  }

  turmas : Turma[] = [];
  localTurmas : Turma[] = [];
  listaNominal: any;
  public page = 1;
  public pageSize = 5;
  config: any;
  termoBuscaChanged: Subject<string> = new Subject<string>();
  collectionSize = 0;
  closeResult = '';
  filter = new FormControl('');
  validar = {
    Ano: 0,
    Turma: 0,
    Tipo: ''

};

ngOnInit(): void {
    this.publico.verificaLincenca();
    this.loadalunos();

    this.config = {
      ItemsPerPage: 5,
      currentPage: 1,
      filter: "",
      page: 1}

  }

  loadalunos() {

    this.config
  this.showLoadingView();
    this.turmaService.filtro(this.config).pipe(takeUntil(this.destroySubject)).subscribe((response: any) => {
        this.localTurmas = response.data;
        this.turmas = response.data;
        this.pagination = response.pagination;
        this.config = {
                      currentPage: response.currentPage,
                      page: 1,
                      filter: response.pagination.filter,
                      totalItems: response.total
                      }
       this.collectionSize = response.total;
        this.showContentView();
      }, error => {
        console.log('Error a efetuar requisicao', error);
       // this.showLoadingView();
      });
  }

  pageChanged(event: any) {
    this.pagination.page = event;
    this.config.page = event;
    this.filtro();
   }

  applyFilter(filterValue: string) {
        if (this.termoBuscaChanged.observers.length === 0) {
          this.termoBuscaChanged
            .pipe(debounceTime(1000))
            .subscribe((filtrarPor) => {
              this.config.filter = filtrarPor;
              this.filtro();
            });
        }
        this.termoBuscaChanged.next(filterValue);
     }

  filtro(){
      if (this.config.filter == null){
        this.config.filter = ""
      }
      this.config.ItemsPerPage = this.pageSize;
      this.loadalunos();
    }

report(data: any, Tipo: any) {
  this.validar.Ano =  parseInt(data.Ano);
  this.validar.Turma = data.IdTurma;
  this.validar.Tipo = Tipo;
  this.reportServico.listaNominal(this.validar).pipe(takeUntil(this.destroySubject)).subscribe((response: Blob | MediaSource) => {
    const fileURL = URL.createObjectURL(response);
      const link = document.createElement('a');
      link.href = fileURL;
      link.download = 'ListaNominal.pdf';
      link.click();
      window.URL.revokeObjectURL(link.href);
  })
}

onAddTurma() {
    this.modalService.open(TurmaFormComponent, { ariaLabelledBy: 'modal-basic-title', size: 'lg' }).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
      this.filtro();

    }
     , (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      this.filtro();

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
onEditTurma(employee: any){
    const modalref = this.modalService.open(TurmaFormComponent, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
    modalref.componentInstance.turma = employee;
    modalref.componentInstance.isReadOnly = true;
    modalref.result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
      console.log('fechou');

      this.filtro();
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      this.filtro();
    });
  }
  ngOnDestroy() {
    // Unsubscribe from all observables
    this.destroySubject.next();
    this.destroySubject.complete();
  }
}

