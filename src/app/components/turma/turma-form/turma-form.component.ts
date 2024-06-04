import { DecimalPipe } from '@angular/common';
import {  Component, Injector, Input, OnInit, PipeTransform } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UtilsService, TurmaService, DadosPessoaisService } from '@service/index';
import {Turno, Classe, DadosPessoais } from '@core/models/index';
import {BasePage} from '@shared/base-page';
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
//import { DadosPessoaisService } from 'src/app/core/services/dados-pessoais.service';
//import { DadosPessoais } from 'src/app/core/models';

@Component({
  selector: 'app-turma-form',
  templateUrl: './turma-form.component.html',
  styleUrls: ['./turma-form.component.scss']
})
export class TurmaFormComponent extends BasePage  implements OnInit {
  [x: string]: any;
  private destroySubject: Subject<void> = new Subject();
  constructor(injector: Injector , public activeModal: NgbActiveModal,
    private _formBuilder: FormBuilder,
    private modalService: NgbModal,
    private turmaService: TurmaService,
    private dadosPessoaisService: DadosPessoaisService,
    private utilservice: UtilsService) { super(injector);  }

    TurmaForm  =  this._formBuilder.group({
      IdTurma: [''],
      Turma1: ['', Validators.required],
      Ano: ['', Validators.required],
      Sala: ['', Validators.required],
      NumMaximoAluno: ['', Validators.required],
      Turno: ['', Validators.required],
      ValorMatricula: ['', Validators.required],
      ValorReconfirmacao: ['', Validators.required],
      ValorPropina: ['', Validators.required],
      Ordem: [0, Validators.required],
      IdClasse: ['', Validators.required],
      Coordenador: ['', Validators.required],


    });

    turno: Turno[];
    dadosPessoais: DadosPessoais[]= [];
    classe: Observable<Classe[]>;
    @Input() public turma: any;
    @Input() public isReadOnly: boolean = false;
    dropdownSettings = {};
    vJuri: { IdTurma: any; IdFuncionario: [] }[] = [];
    tableData = {};
    dropform: FormGroup;
    conselho: any;
  ngOnInit(): void {
    this.dropform = this._formBuilder.group({
      Juri: ['']
    });
    this.dropdownSettings = {
      singleSelection: false,
      idField: 'IdFuncionario',
      textField: 'Nome',
      selectAllText: 'Selecionar tudo',
      unSelectAllText: 'Desmarcar tudo',
      // itemsShowLimit: 10,
      searchPlaceholderText: 'Consultar',
      allowSearchFilter: true,
    };
    //linha alterada
/* 
      this.turno = this.utilservice.buscaTurno();
      this.classe = this.utilservice.BuscaClasse();
 */


      this.loadData();
      if (this.isReadOnly) {
        this.loadById();
      }
  }

  onItemSelect(item: any) : void {
    this.vJuri.push({
     IdTurma: this.TurmaForm.get('IdTurma')?.value,
     IdFuncionario: item.IdFuncionario,
   });

   this.tableData = {
     ClasseDisciplinas: this.vJuri,
   };
   console.log(this.vJuri);
 }

 onItemDeSelect(dado: any) {
   this.vJuri.splice(this.vJuri.indexOf(dado.IdFuncionario), 1);
   this.tableData = {
     ClasseDisciplinas: this.vJuri,
   };
   console.log(this.vJuri);
 }

  loadById() {

    this.TurmaForm.get('IdTurma')?.setValue(this.turma.IdTurma);
    this.TurmaForm.get('Turma1')?.setValue(this.turma.Turma1);
    this.TurmaForm.get('Ano')?.setValue(this.turma.Ano);
    this.TurmaForm.get('Sala')?.setValue(this.turma.Sala);
    this.TurmaForm.get('NumMaximoAluno')?.setValue(this.turma.NumMaximoAluno);
    this.TurmaForm.get('Turno')?.setValue(this.turma.Turno);
    this.TurmaForm.get('ValorMatricula')?.setValue(this.turma.ValorMatricula);
    this.TurmaForm.get('ValorReconfirmacao')?.setValue(this.turma.ValorReconfirmacao);
    this.TurmaForm.get('ValorPropina')?.setValue(this.turma.ValorPropina);
    this.TurmaForm.get('Ordem')?.setValue(this.turma.Ordem);
    this.TurmaForm.get('IdClasse')?.setValue(this.turma.Classe.IdClasse);
    this.TurmaForm.get('Coordenador')?.setValue(this.turma.Coordenador);
    this.listaConselhoTurma(this.turma.IdTurma);
  }

  onSubmit() {
      this.showLoadingView();

      console.log('Form Value to submmit', this.TurmaForm.value);
      this.turmaService.create(this.TurmaForm.value).pipe(takeUntil(this.destroySubject)).subscribe((response: any) => {
        this.showMessage('Sucesso', 'Aluno Criado com sucesso', 'success').then(() => this.activeModal.close('Save click'));
      }, (error: any) => {
        this.showMessage('Erro', 'Ocorreu um erro ao criar Aluno Tente novamente', 'error').then(() => this.activeModal.close('Save click'));
      });


  }

  addTurmaComissao() {
    //  this.showLoadingView();
      this.turmaService.addTurmaComissao(this.vJuri).pipe(takeUntil(this.destroySubject)).subscribe((response: any) => {
      this.listaConselhoTurma(this.turma.IdTurma);
     // this.showMessage('Sucesso', 'Aluno Criado com sucesso', 'success').then(() => this.activeModal.close('Save click'));
    }, (error: any) => {
      this.showMessage('Erro', 'Ocorreu um erro ao criar Aluno Tente novamente', 'error').then(() => this.activeModal.close('Save click'));
    });
}

apagarConselhoTurma(id: any) {
  console.log(id);
  //  this.showLoadingView();
    this.turmaService.apagarConselhoTurma(id).pipe(takeUntil(this.destroySubject)).subscribe((response: any) => {
    this.listaConselhoTurma(this.turma.IdTurma);
    console.log(this.turma.IdTurma);

   // this.showMessage('Sucesso', 'Aluno Criado com sucesso', 'success').then(() => this.activeModal.close('Save click'));
  }, (error: any) => {
    this.showMessage('Erro', 'Ocorreu um erro ao criar Aluno Tente novamente', 'error').then(() => this.activeModal.close('Save click'));
  });
}

  loadData(){
    this.dadosPessoaisService.loadAll({}).pipe(takeUntil(this.destroySubject)).subscribe((res: any) => {
      this.dadosPessoais = res ;
    });
  }

  listaConselhoTurma(id: any){
    this.turmaService.listaConselhoTurma(id).pipe(takeUntil(this.destroySubject)).subscribe((res: any) => {
      this.conselho = res ;
    });
  }

  onUpdate() {

      this.showLoadingView();
      console.log('Form Value to submmit', this.TurmaForm.value);
      this.turmaService.update(this.TurmaForm.value).pipe(takeUntil(this.destroySubject)).subscribe((response: any) => {
        this.showMessage('Sucesso', 'Funcionários atualisar com sucesso', 'success').then(()=> this.activeModal.close('Update click'));
      }, (error: any) => {
        console.log('On error ocurr', error);
        this.showMessage('Erro', 'Ocorreu um erro ao atualisar Funcionário, Tente novamente', 'error').then(()=> this.activeModal.close('Update click'));
      });


  }

  ngOnDestroy() {
    // Unsubscribe from all observables
    this.destroySubject.next();
    this.destroySubject.complete();
  }
}

