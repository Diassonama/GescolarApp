const fs = require('fs');

const htmlCode = `
<div class="p-4 md:p-6 lg:p-8 animate-fade-in-up w-full max-w-[95rem] mx-auto">
  <!-- Cabecalho da Pagina -->
  <div class="flex flex-col sm:flex-row items-center justify-between xl:mb-8 mb-6 gap-4">
    <div class="flex items-center space-x-4">
      <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-indigo-200">
        <mat-icon style="font-size: 24px; width: 24px; height: 24px;">move_up</mat-icon>
      </div>
      <div>
        <h1 class="text-2xl font-extrabold text-gray-800 tracking-tight m-0 mb-1">Transitar Alunos</h1>
        <p class="text-sm font-medium text-gray-500 m-0">Transferir alunos selecionados para nova turma/classe</p>
      </div>
    </div>
  </div>

  <form [formGroup]="cadastroForm">
    <!-- Bloco de Filtros / Configuracao de Destino -->
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
      <div class="bg-indigo-50/50 px-6 py-4 border-b border-indigo-100 flex items-center space-x-2">
        <mat-icon class="text-indigo-500">settings_applications</mat-icon>
        <h3 class="text-[15px] font-bold text-gray-800 m-0">Critérios de Transição</h3>
      </div>
      
      <div class="p-6">
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-start">
          
          <mat-form-field appearance="outline" class="w-full">
            <mat-label class="font-medium text-gray-700">Turma / Classe de Destino</mat-label>
            <mat-select name="AnoLectivo" formControlName="TurmaDestino">
              <div class="px-2 pb-2">
                <app-consulta-drop-down (Texto)="onKey($event)"></app-consulta-drop-down>
              </div>
              <mat-option *ngFor="let s of turmadestino" [value]="s.IdTurma" class="hover:text-indigo-600">
                {{s.Turma1}}
              </mat-option>
            </mat-select>
            <mat-icon matPrefix class="mr-2 text-gray-400">group_add</mat-icon>
            <mat-error *ngIf="cadastroForm.get('TurmaDestino')?.hasError('required')">Turma de destino é obrigatório</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="w-full">
            <mat-label class="font-medium text-gray-700">Nº de Parcelas</mat-label>
            <input matInput formControlName="NumeroDeParcelas" type="number" />
            <mat-icon matPrefix class="mr-2 text-gray-400">format_list_numbered</mat-icon>
            <mat-error *ngIf="cadastroForm.get('NumeroDeParcelas')?.hasError('required')">Número de parcela é obrigatório.</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="w-full">
            <mat-label class="font-medium text-gray-700">Primeiro Mês</mat-label>
            <mat-select name="PrimeiroMes" formControlName="PrimeiroMes">
              <mat-option *ngFor="let tipo of Meses | async" [value]="tipo.IdMes" class="hover:text-indigo-600">
                {{tipo.Mes}}
              </mat-option>
            </mat-select>
            <mat-icon matPrefix class="mr-2 text-gray-400">calendar_today</mat-icon>
            <mat-error *ngIf="cadastroForm.get('PrimeiroMes')?.hasError('required')">Primeiro Mês é obrigatório</mat-error>
          </mat-form-field>

          <div class="flex items-center space-x-3 w-full xl:mt-2">
             <button type="button" class="flex-1 py-3.5 px-4 rounded-xl font-bold transition-all shadow-sm flex items-center justify-center text-sm"
                     [ngClass]="(!cadastroForm.valid || !isChecked) ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200' : 'bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-lg focus:ring-4 focus:ring-emerald-200'"
                     [disabled]="!cadastroForm.valid || !isChecked"
                     (click)="onAddAluno()">
               <mat-icon class="mr-2" style="font-size: 20px; width: 20px; height: 20px;">autorenew</mat-icon>
               Processar Transição
             </button>
          </div>

        </div>
      </div>
    </div>
  </form>

  <!-- Lista de Alunos (Tabela) -->
  <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
    <!-- Table Header / Search -->
    <div class="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div class="flex items-center space-x-2">
        <mat-icon class="text-gray-500">checklist</mat-icon>
        <h3 class="text-[15px] font-bold text-gray-800 m-0">Seleção de Alunos a Transitar</h3>
      </div>
      
      <div class="relative w-full sm:w-72">
        <input type="text" #box (keyup)="applyFilter(box.value)" placeholder="Pesquisar aluno..." 
               class="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm">
        <mat-icon class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" style="font-size: 20px; width: 20px; height: 20px;">search</mat-icon>
      </div>
    </div>

    <!-- Table -->
    <div class="overflow-x-auto">
      <table class="content-table w-full">
        <thead>
            <tr>
              <th class="w-16 text-center">
                <div class="flex items-center justify-center">
                    <input type="checkbox" [(ngModel)]="this.isMasterSel" (change)="checkAll($event)" class="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500 cursor-pointer">
                </div>
              </th>
              <th>Nome</th>
              <th>Ano Lectivo</th>
              <th>Turma</th>
              <th>Classe</th>
            </tr>
        </thead>
        <tbody class="divide-y divide-gray-50">
            <tr *ngFor="let alu of matriculas" class="hover:bg-indigo-50/30 transition-colors">
                <td class="text-center">
                  <div class="flex items-center justify-center">
                      <input type="checkbox" [(ngModel)]="this.arrayEmployes[alu.IdMatricula]" [checked]="getIndexOf(alu) > -1" (change)="onChecked(alu, $event)" class="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500 cursor-pointer">
                  </div>
                </td>
                <td class="font-semibold text-gray-800">{{ alu.Aluno.Nome }}</td>
                <td><span class="px-2 py-1 bg-gray-100 text-gray-600 text-[11px] font-bold rounded-lg">{{alu.Anolectivo}}</span></td>
                <td>{{alu.Turma.Turma1}}</td>
                <td>{{alu.Turma.Classe.Classe}}</td>
            </tr>
            <tr *ngIf="!matriculas.length">
               <td colspan="5" class="py-12 text-center text-gray-400">
                  <mat-icon class="mx-auto text-gray-300 block mb-2" style="font-size: 32px; width: 32px; height: 32px;">inbox</mat-icon>
                  <p class="text-sm font-medium">Nenhum registo encontrado.</p>
               </td>
            </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination Footer -->
    <div class="px-6 py-4 border-t border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div class="flex items-center space-x-2 w-full sm:w-auto">
        <span class="text-sm font-medium text-gray-600">Mostrar</span>
        <select [(ngModel)]="pageSize" (ngModelChange)="filtro()" class="bg-white border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2 px-3 shadow-sm">
          <option [ngValue]="5">5</option>
          <option [ngValue]="10">10</option>
          <option [ngValue]="20">20</option>
          <option [ngValue]="50">50</option>
        </select>
        <span class="text-sm font-medium text-gray-600">por página</span>
      </div>

      <div class="">
        <ngb-pagination
          [(page)]="page"
          [maxSize]="5"
          [pageSize]="pageSize"
          [boundaryLinks]="true" 
          [directionLinks]="true" 
          [ellipses]="true"
          [collectionSize]="collectionSize" 
          (pageChange)="pageChanged($event)"
          size="sm"
          class="m-0 flex justify-center">
        </ngb-pagination>
      </div>
    </div>
  </div>

</div>
`;

fs.writeFileSync('src/app/components/transsitar-aluno-classe-list/transsitar-aluno-classe-list.component.html', htmlCode);
