import {  Component, Injector, Input, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { NgbActiveModal, NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';
import { UtilsService, ParamService, TaxTableEntryService, TipoReciboService } from '@service/index';
import {BasePage} from '@shared/base-page';
import { TipoMulta, TipoEstabelecimento, TipoFactura,TaxAccountingBasis, TaxExemptionReason, TaxTableEntry,TipoRecibo } from '@core/models/index';
import { Observable, Subject } from 'rxjs';
import { map, takeUntil, takeWhile } from 'rxjs/operators';
import * as moment from 'moment';
import {DateAdapter} from '@angular/material/core';
import {
  MatDateRangeSelectionStrategy,
  DateRange,
  MAT_DATE_RANGE_SELECTION_STRATEGY,
} from '@angular/material/datepicker';



@Component({
  selector: 'app-param',
  templateUrl: './param.component.html',
  styleUrls: ['./param.component.scss']
})
export class ParamComponent extends BasePage implements OnInit {
  [x: string]: any;
  private destroySubject: Subject<void> = new Subject();
  constructor(injector: Injector , public activeModal: NgbActiveModal,
    private _formBuilder: FormBuilder,
    private fb: FormBuilder,
    private TxService: TaxTableEntryService,
    private paramService: ParamService,
    private tipoReciboService: TipoReciboService,
    private utilservice: UtilsService) { super(injector);  }

     ParamForm   =  this._formBuilder.group({
      Codigo: ['', Validators.required],
    Juro: ['', Validators.required],
    Multa: ['', Validators.required],
    Vencto: ['', Validators.required],
    MultaM: ['', Validators.required],
    Desconto: ['', Validators.required],
    JuroMulta: ['', Validators.required],
    Atl: ['', Validators.required],
    Parcela: ['', Validators.required],
    PgtoNormal: ['', Validators.required],
    PgtoPropOutro: ['', Validators.required],
    TipoMulta: ['', Validators.required],
    TipoRecibo: ['', Validators.required],
    Director: ['', Validators.required],
    Taxa: [''],
    Regime: [''],
    SistemaContabilistico: [''],
    DataInicio: ['', Validators.required],
    DataFim: ['', Validators.required],
    Estabelecimento: ['', Validators.required],
    Isencao: [''],
    DirectorPedagogico: ['', Validators.required],
    TituloDirector: ['', Validators.required],
    TituloDirectorPedagogico: ['', Validators.required],
    TituloDirectorTurmas: ['', Validators.required],
    TituloCoordenadorCurso: ['', Validators.required],
    TituloMac: ['', Validators.required],
    TituloNpp: ['', Validators.required],
    TituloNpt: ['', Validators.required],
    TituloMdf: ['', Validators.required],
    TituloMediaFinal: ['', Validators.required],
    AnoLectivo: ['', Validators.required],
   // TaxtableEntry: ['', Validators.required],
    Iva: ['', Validators.required],
    RegistroPorPagina: ['', Validators.required]
    });

    @Input() public data: any;
    @Input() public title: string = 'Registrar';
    @Input() public isReadOnly: boolean = false;

tipoMulta: TipoMulta[];
tipoFactura: TipoFactura[];
tipoEstabelecimento: TipoEstabelecimento[];

tipoRecibo : TipoRecibo[];

tipoSistema: Observable<TaxAccountingBasis[]>;
tipoRegime: Observable<TaxExemptionReason[]>;
taxtableEntry: Observable<TaxTableEntry[]>;
reason: any;
multaJuro: any;

  ngOnInit(): void {
      this.loadData()
      this.ParamForm.valueChanges.pipe(
       ).subscribe(res => {
        this.TxService.loadById(res.TaxtableEntry).pipe(takeUntil(this.destroySubject)).subscribe(res => console.log(res));
   this.reason=  this.taxtableEntry.pipe(
        map((dados: TaxTableEntry[]) => dados.filter(v => v.PrimaryKey == res.TaxtableEntry))
        );
      })

/*       this.taxtableEntry.subscribe(res => console.log(res[0].TaxExemptionReasons)
      ); */
 }

  loadById() {
    this.ParamForm.get('IdParam')?.setValue(this.data.IdParam);
    this.ParamForm.get('Param1')?.setValue(this.data.Param1);
    this.ParamForm.get('Sigla')?.setValue(this.data.Sigla);
  }

  loadData() {
    this.showLoadingView();
   // this.tipoMulta = this.utilservice.listaTipoMulta();
   // this.tipoFactura = this.utilservice.listaTipoFactura();
   // this.tipoEstabelecimento = this.utilservice.listaTipoEstabelecimento();

    this.tipoSistema = this.utilservice.listadeTipoSistema();
    this.tipoRegime = this.utilservice.listadeRegime();

    this.taxtableEntry = this.utilservice.listadeTaxTableEntry();


    this.tipoReciboService.loadAll({}).pipe(takeUntil(this.destroySubject)).subscribe((res: any) => {
    this.tipoRecibo = res;
  })

    this.paramService.loadAll({}).pipe(takeUntil(this.destroySubject)).subscribe((response: any) => {
    this.multaJuro= response[0];
    this.ParamForm.patchValue( response[0]);

const date = moment(response[0].DataInicio).format('DD/MM/yyyy');
const ngbDate: NgbDateStruct = {
  year: parseInt(date.split('/')[2]),
  month: parseInt(date.split('/')[1]),
  day: parseInt(date.split('/')[0]),
}

const datefim = moment(response[0].DataFim).format('DD/MM/yyyy');
const ngbDatefim: NgbDateStruct = {
  year: parseInt(datefim.split('/')[2]),
  month: parseInt(datefim.split('/')[1]),
  day: parseInt(datefim.split('/')[0]),
}
this.ParamForm.get('DataInicio')?.setValue(ngbDate);
this.ParamForm.get('DataFim')?.setValue(ngbDatefim);

      /* this.user = res;
            this.UserForm.patchValue( this.user[0]); */
      this.showContentView();
    }, error => {
      console.log('Error a efetuar requisicao', error);
      // this.showLoadingView();
    });
  }

  onSubmit() {
      this.showLoadingView();
      const newDate = moment(this.toModel(this.ParamForm.get('DataInicio')?.value)).format("YYYY-MM-DD");
      this.ParamForm.get('DataInicio')?.setValue(newDate);

      const newDate2 = moment(this.toModel(this.ParamForm.get('DataFim')?.value)).format("YYYY-MM-DD");
      this.ParamForm.get('DataFim')?.setValue(newDate2);
       this.paramService.update(this.ParamForm.value).pipe(takeUntil(this.destroySubject)).subscribe((response: any) => {
        this.showMessage('Sucesso', 'Param Criado com sucesso', 'success').then(() => this.activeModal.close(this.loadData()));

      }, (error: any) => {
        this.showMessage('Erro', 'Ocorreu um erro ao criar Param Tente novamente', 'error').then(() => this.activeModal.close('Save click'));
      });
  }
  toModel(date: NgbDateStruct | null): string | null {
    return date ? date.year + '-' + date.month + '-' + date.day : null;
  }
  onUpdate() {
      this.showLoadingView();
      this.paramService.update(this.ParamForm.value).pipe(takeUntil(this.destroySubject)).subscribe((response: any) => {
        this.showMessage('Sucesso', 'Param atualizado com sucesso', 'success').then(()=> this.activeModal.close('Update click'));
      }, (error: any) => {
        this.showMessage('Erro', 'Ocorreu um erro ao atualizado Param, Tente novamente', 'error').then(()=> this.activeModal.close('Update click'));
      });
  }

  ngOnDestroy() {
    // Unsubscribe from all observables
    this.destroySubject.next();
    this.destroySubject.complete();
  }

}
