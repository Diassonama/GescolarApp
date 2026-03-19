import { Component, Injector, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { PerfilService, MenuService, MenuItemService} from '@service/index';
import { BasePage } from '@shared/base-page';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-permissoes',
  templateUrl: './permissoes.component.html',
  styleUrls: ['./permissoes.component.scss']
})
export class PermissoesComponent extends BasePage implements OnInit {
  [x: string]: any;
  private destroySubject: Subject<void> = new Subject();
  constructor(injector: Injector , public activeModal: NgbActiveModal,
    private _formBuilder: FormBuilder, private menuService: MenuService,
    private menuItemService: MenuItemService,
    private perfilService: PerfilService,) {super(injector) }


    AcessoForm  =  this._formBuilder.group({
      Perfil: ['', Validators.required],
      Acessos: new FormArray([]),
    });

    perfil: any[] =[];
    acesso: any[] =[];
    isMasterSel:boolean;
    categoryList:any;
    checkedCategoryList:any;
    itemMenu: { IdMenu: any; IdPerfil: [] }[] = [];
   // private _unsubscribeAll: Subject<any>;

  ngOnInit(): void {
    this.listaPerfil();
    this.loadacesso(0);
    this.AcessoForm.get("Perfil")?.valueChanges.subscribe(data =>this.loadacesso(data))
  }

  loadacesso(id: number){
    this.menuService.loadAcesso(id).pipe(takeUntil(this.destroySubject)).subscribe((acesso:any) =>{
      this.acesso = acesso;
      this.itemMenu= [];
      for (var i = 0; i < this.acesso.length; i++) {
        if(this.acesso[i].check){
        this.itemMenu.push({
         IdMenu: this.acesso[i].IdMenu,
         IdPerfil: this.AcessoForm.get('Perfil')?.value,
       });}
      }
    })
  }

  onCheckboxChange(idMenu: string,event: any) {
    if (event.target.checked) {
    this.itemMenu.push({
      IdMenu: idMenu,
      IdPerfil: this.AcessoForm.get('Perfil')?.value,
    });
    } else {
      let index = this.itemMenu.findIndex((x) => x.IdMenu == idMenu);
      this.itemMenu.splice(index, 1);
      let ind = index;
    }
  }


  get selectedCount(): number {
    return this.acesso ? this.acesso.filter(a => a.check).length : 0;
  }

  toggleCard(ac: any) {
    if (!this.AcessoForm.get('Perfil')?.value) return; // Need a profile selected first

    ac.check = !ac.check;
    if (ac.check) {
      // Add to itemMenu
      if (!this.itemMenu.find(x => x.IdMenu == ac.IdMenu)) {
        this.itemMenu.push({
          IdMenu: ac.IdMenu,
          IdPerfil: this.AcessoForm.get('Perfil')?.value,
        });
      }
    } else {
      // Remove from itemMenu
      let index = this.itemMenu.findIndex((x) => x.IdMenu == ac.IdMenu);
      if (index !== -1) {
        this.itemMenu.splice(index, 1);
      }
    }
  }

  toggleAll() {
    if (!this.AcessoForm.get('Perfil')?.value || !this.acesso || this.acesso.length === 0) return;
    
    // Check if we already have all selected
    const allSelected = this.acesso.every(a => a.check);
    const targetState = !allSelected;

    this.acesso.forEach(ac => {
      if (ac.check !== targetState) {
        ac.check = targetState;
        
        if (targetState) {
          if (!this.itemMenu.find(x => x.IdMenu == ac.IdMenu)) {
            this.itemMenu.push({
              IdMenu: ac.IdMenu,
              IdPerfil: this.AcessoForm.get('Perfil')?.value,
            });
          }
        } else {
          let index = this.itemMenu.findIndex((x) => x.IdMenu == ac.IdMenu);
          if (index !== -1) {
            this.itemMenu.splice(index, 1);
          }
        }
      }
    });
  }

  Submit(){
    this.menuItemService.create(this.itemMenu).pipe(takeUntil(this.destroySubject)).subscribe(
      (response: any) => {
        this.showMessage('Sucesso','Menu adicionado(s) com sucesso','success'
        ).then(() => this.activeModal.close('Save click'));
      },
      (error: any) => {
        this.showMessage('Erro','Ocorreu um erro ao adicionar menu Tente novamente','error'
        ).then(() => this.activeModal.close('Save click'));
      }
    );
  }

  listaPerfil(){
    this.perfilService.loadAll({}).pipe(takeUntil(this.destroySubject)).subscribe((data: any) => {this.perfil= data;});
  }

/*   ngOnDestroy(): void
    {
        // Unsubscribe from all subscriptions
      //  this._unsubscribeAll.next();
      //  this._unsubscribeAll.complete();
    } */

    ngOnDestroy() {
      // Unsubscribe from all observables
      this.destroySubject.next();
      this.destroySubject.complete();
    }
}
