const fs = require('fs');

const tsCode = fs.readFileSync('src/app/components/permissoes/permissoes.component.ts', 'utf8');
if (!tsCode.includes('toggleCard(')) {
    const methods = `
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

  Submit(){`;

    fs.writeFileSync('src/app/components/permissoes/permissoes.component.ts', tsCode.replace('  Submit(){', methods));
}

const htmlCode = `
<div class="fixed inset-0 top-0 left-0 w-full h-full bg-white z-[0] overflow-y-auto" style="position: absolute;">
<form [formGroup]="AcessoForm" (ngSubmit)="Submit()" class="relative z-10 w-full min-h-screen bg-white pb-20">
  
  <!-- Header Gradiant -->
  <div class="bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-400 rounded-b-[2rem] px-8 pt-10 pb-16 text-white shadow-xl mb-10 relative overflow-hidden -mt-4 mx-[-1px]">
    
    <!-- Background visual elements -->
    <div class="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-white/10 blur-3xl"></div>
    <div class="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-indigo-900/20 blur-3xl"></div>
    
    <div class="max-w-7xl mx-auto flex items-center space-x-6 relative z-10">
      <div class="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center border border-white/30 backdrop-blur-md shadow-inner"></div>
      <div>
        <h1 class="text-3xl lg:text-4xl font-extrabold flex items-center tracking-tight text-white mb-0 drop-shadow-md">
          Gestão de Acessos
          <mat-icon class="ml-3 mt-1 text-white/90" style="font-size: 28px; width: 28px; height: 28px;">settings</mat-icon>
        </h1>
        <p class="text-indigo-100/90 mt-2 font-medium text-sm lg:text-base max-w-xl leading-snug">Configure as permissões e controle de acesso para cada perfil do sistema</p>
      </div>
    </div>
  </div>

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <!-- Seleção de Perfil -->
    <div class="mb-12">
      <div class="flex items-center space-x-3 mb-2">
        <div class="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-100">
          <mat-icon style="font-size: 20px; width: 20px; height: 20px;">badge</mat-icon>
        </div>
        <div>
          <h2 class="text-xl font-bold text-gray-800 tracking-tight">Seleção de Perfil</h2>
        </div>
      </div>
      <p class="text-gray-500 ml-13 mb-6 font-medium text-sm">Escolha o perfil de usuário para configurar suas permissões</p>
      
      <div class="ml-13 max-w-xl">
        <div class="flex items-start">
            <div class="w-full">
                <mat-form-field appearance="outline" class="w-full custom-select-profile">
                    <mat-label class="text-indigo-600 font-medium">Perfil de Usuário</mat-label>
                    <mat-select name="Perfil" formControlName="Perfil">
                    <mat-option *ngFor="let s of perfil" [value]="s.NivelCodigo" class="font-medium text-gray-700 hover:text-indigo-700">
                        {{s.NivelDescricao}}
                    </mat-option>
                    </mat-select>
                    <mat-error *ngIf="AcessoForm.get('Perfil')?.hasError('required')">Perfil é obrigatório</mat-error>
                </mat-form-field>
                <div class="flex items-center mt-1">
                    <mat-icon class="text-gray-400 mr-1" style="font-size: 14px; width: 14px; height: 14px;">info</mat-icon>
                    <p class="text-[11px] text-gray-400 font-semibold tracking-wide uppercase">Selecione o perfil para configurar suas permissões</p>
                </div>
            </div>
        </div>
      </div>
    </div>

    <hr class="border-gray-100 my-10 border-t-2">

    <!-- Configuração de Permissões -->
    <div>
      <div class="flex items-center space-x-3 mb-6">
        <div class="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-100">
          <mat-icon style="font-size: 20px; width: 20px; height: 20px;">vpn_key</mat-icon>
        </div>
        <div>
          <h2 class="text-xl font-bold text-gray-800 tracking-tight">Configuração de Permissões</h2>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between ml-13 mb-8 gap-4">
        <div class="bg-[#F0F0FE] text-gray-600 font-semibold px-4 py-2.5 rounded-xl text-sm border-0 flex items-center shadow-inner">
          Permissões Selecionadas: 
          <span class="bg-[#D3D3FE] text-indigo-900 font-bold px-2.5 py-0.5 rounded ml-2 ml-3 opacity-90">{{ selectedCount() }}/{{ acesso?.length || 0 }}</span>
        </div>
        
        <button type="button" class="group flex items-center px-5 py-2.5 border border-indigo-100 rounded-xl text-sm font-bold text-indigo-700 hover:bg-indigo-50 transition-all bg-white shadow-sm hover:shadow-md" (click)="toggleAll()">
          <mat-icon class="mr-2 text-indigo-400 group-hover:text-indigo-600 transition-colors" style="font-size: 18px; width: 18px; height: 18px;">checklist_rtl</mat-icon> 
          Selecionar Todos
        </button>
      </div>

      <!-- Empty state while no profile profile is selected or no access items exist -->
      <div *ngIf="!AcessoForm.get('Perfil')?.value || !acesso || acesso.length === 0" class="ml-13 p-12 mt-4 bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-center">
        <div class="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
            <mat-icon class="text-gray-300" style="font-size: 32px; width: 32px; height: 32px;">dashboard_customize</mat-icon>
        </div>
        <h3 class="text-lg font-bold text-gray-700">Nenhum perfil selecionado</h3>
        <p class="text-gray-500 mt-1 max-w-md">Por favor, selecione um perfil de usuário acima para carregar as permissões do sistema disponíveis para configuração.</p>
      </div>

      <!-- Cards Grid -->
      <div *ngIf="AcessoForm.get('Perfil')?.value && acesso && acesso.length > 0" class="ml-13 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div *ngFor="let ac of acesso; let i=index" 
            class="relative rounded-2xl border-2 p-5 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer flex flex-col h-full bg-[#fcfcfc] overflow-hidden group"
            [ngClass]="{'border-[#4B4BEE]/80 bg-[#f8f8ff] shadow-md shadow-indigo-100/50': ac.check, 'border-gray-100 hover:border-indigo-200 hover:shadow-lg': !ac.check}"
            (click)="toggleCard(ac)">
            
            <!-- Checkbox Custom UI -->
            <div class="flex justify-between items-start mb-5 relative z-10">
              <div class="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:rotate-[5deg]"
                [ngClass]="{'bg-[#E8E8FF] text-[#4B4BEE]': ac.check, 'bg-[#f0f0f5] text-indigo-300': !ac.check}">
                <mat-icon style="font-size: 24px; width: 24px; height: 24px;">extension</mat-icon>
              </div>
              
              <div class="mt-0.5">
                <div class="w-[22px] h-[22px] rounded-md border-2 flex items-center justify-center transition-all duration-200"
                  [ngClass]="{'bg-[#4B4BEE] border-[#4B4BEE]': ac.check, 'border-gray-300 bg-white group-hover:border-indigo-400': !ac.check}">
                  <svg *ngIf="ac.check" class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
              </div>
            </div>

            <!-- Content -->
            <div class="flex-1 relative z-10">
              <h3 class="text-[17px] font-extrabold text-gray-800 mb-1.5 list-none tracking-tight">{{ac.Nome}}</h3>
              <p class="text-[13px] text-gray-500 mb-5 leading-snug line-clamp-2">Controle de acesso ao módulo <strong class="text-gray-600">{{ac.Nome}}</strong></p>
            </div>

            <!-- Badges -->
            <div class="flex gap-2.5 mt-auto relative z-10">
              <span class="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-[#F0F0FE] text-indigo-600 text-[11px] font-bold border border-indigo-50/50">
                <mat-icon class="mr-1.5 opacity-80" style="font-size: 14px; width: 14px; height: 14px;">visibility</mat-icon> Visualização
              </span>
              <span class="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-[#F0F0FE] text-indigo-600 text-[11px] font-bold border border-indigo-50/50">
                <mat-icon class="mr-1.5 opacity-80" style="font-size: 14px; width: 14px; height: 14px;">edit</mat-icon> Edição
              </span>
            </div>
            
            <!-- Selection Effect Background -->
            <div *ngIf="ac.check" class="absolute bottom-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl -mr-10 -mb-10 z-0"></div>
        </div>
      </div>

    </div>

    <!-- Footer Actions -->
    <div class="mt-12 pt-8 pb-10 border-t-2 border-gray-100 flex flex-col-reverse sm:flex-row justify-end items-center gap-4 ml-13">
      <button type="button" class="w-full sm:w-auto px-8 py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-bold hover:bg-gray-50 hover:border-gray-300 transition-all text-sm" (click)="activeModal ? activeModal.close('Cancel') : null" [routerLink]="activeModal ? null : '/dashboard'">
        Sair / Cancelar
      </button>
      <button type="submit" class="w-full sm:w-auto px-10 py-3 rounded-xl bg-[#4B4BEE] text-white font-bold hover:bg-indigo-700 shadow-md shadow-indigo-200/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm flex items-center justify-center transform active:scale-95" [disabled]="!AcessoForm.valid">
        <mat-icon class="mr-2.5 text-white/90" style="font-size: 20px; width: 20px; height: 20px;">save</mat-icon> Salvar Configurações
      </button>
    </div>
  </div>
</form>
</div>

<style>
/* CSS styles will be mapped via ngClass/tailwind, but specific structural adjustments if needed */
.ml-13 {
    margin-left: 3.25rem;
}
@media (max-width: 640px) {
    .ml-13 {
        margin-left: 0;
    }
}
</style>
`;
fs.writeFileSync('src/app/components/permissoes/permissoes.component.html', htmlCode);
