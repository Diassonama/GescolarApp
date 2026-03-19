const fs = require('fs');

let hc = `
<!-- CUSTOM HEADER / TITLE -->
<div class="px-4 pt-8 pb-2 max-w-[1400px] mx-auto">
  <div class="flex flex-col md:flex-row items-start md:items-center justify-between bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-2">
    <div class="flex items-center">
      <div class="bg-indigo-50 w-14 h-14 rounded-2xl mr-5 flex items-center justify-center border border-indigo-100 shadow-inner">
        <mat-icon class="text-indigo-600 scale-125 select-none text-2xl">how_to_reg</mat-icon>
      </div>
      <div>
        <h1 class="text-2xl font-black text-gray-800 m-0 tracking-tight leading-none mb-1">Matrículas</h1>
        <p class="text-sm text-gray-500 m-0 font-medium">Gestão, listagem e pesquisa de matrículas de alunos</p>
      </div>
    </div>
  </div>
</div>

<div class="px-4 py-4 max-w-[1400px] mx-auto space-y-6">

  <!-- FILTER FORM -->
  <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
    <div class="flex items-center pb-4 border-b border-gray-100 mb-6">
       <mat-icon class="text-gray-400 mr-2">filter_alt</mat-icon>
       <h3 class="text-lg font-bold text-gray-800">Filtro de Pesquisa</h3>
    </div>

    <form novalidate [formGroup]="form">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">

          <div class="col-span-1 md:col-span-2">
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>Nº Matrícula</mat-label>
                <mat-icon matPrefix class="text-gray-400 mr-2 ml-1">tag</mat-icon>
                <input matInput formControlName="IdMatricula" />
            </mat-form-field>
          </div>

          <div class="col-span-1 md:col-span-3">
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>Nome do Aluno</mat-label>
                <mat-icon matPrefix class="text-gray-400 mr-2 ml-1">person_search</mat-icon>
                <input matInput formControlName="Nome" placeholder="Ex: João Silva" />
            </mat-form-field>
          </div>

          <div class="col-span-1 md:col-span-3">
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>Turma</mat-label>
                <mat-icon matPrefix class="text-gray-400 mr-2 ml-1">class</mat-icon>
                <mat-select name="IdTurma" formControlName="IdTurma">
                  <mat-option *ngFor="let s of Turmas" [value]="s.IdTurma">
                    <b>{{s.Turma1}}</b>
                  </mat-option>
                </mat-select>
            </mat-form-field>
          </div>

          <div class="col-span-1 md:col-span-2">
            <mat-form-field appearance="outline" class="w-full">
                <mat-label>Ano Lectivo</mat-label>
                <mat-icon matPrefix class="text-gray-400 mr-2 ml-1">date_range</mat-icon>
                <mat-select name="Anolectivo" formControlName="Anolectivo">
                  <mat-option *ngFor="let s of anoLetivo | async" [value]="s.Codigo">
                    <b>{{s.Descricao}}</b>
                  </mat-option>
                </mat-select>
            </mat-form-field>
          </div>

          <!-- PESQUISAR BUTTON -->
          <div class="col-span-1 md:col-span-2 flex justify-end md:mt-[-15px]">
            <button type="button" class="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center" (click)="filtro()">
               <mat-icon class="mr-2">search</mat-icon> Pesquisar
            </button>
          </div>

      </div>
    </form>
  </div>

  <!-- DATA TABLE -->
  <div class="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
      
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
            <tr>
                <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">#</th>
                <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Nome</th>
                <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Ano Lectivo</th>
                <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Turma</th>
                <th class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Classe</th>
                <th class="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Opções</th>
            </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-100">
            <tr *ngFor="let alu of matriculas " class="hover:bg-gray-50/50 transition-colors">
                
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 border-l-4 border-transparent hover:border-indigo-500">{{alu.IdMatricula}}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-800">{{ alu.Aluno.Nome}}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                   <span class="bg-gray-100 text-gray-600 px-2 py-1 rounded-md text-xs font-medium">{{alu.Anolectivo}}</span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{alu.Turma.Turma1}}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{alu.Turma.Classe.Classe}}</td>

                <td class="px-6 py-4 whitespace-nowrap text-center">
                   
                    <div class="flex items-center justify-center space-x-1">
                      <button type="button" matTooltip="Matricular Aluno" class="text-green-600 bg-green-50 hover:bg-green-100 hover:text-green-700 w-8 h-8 rounded-full transition-colors flex items-center justify-center" (click)="onAddMatricula(alu.Aluno)" >
                         <i class="fas fa-id-card"></i>
                      </button>

                      <button type="button" matTooltip="Pagamentos" class="text-blue-600 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 w-8 h-8 rounded-full transition-colors flex items-center justify-center" [routerLink]="'/home/' + alu.IdMatricula">
                         <i class="fas fa-money-check-alt"></i>
                      </button>

                      <button type="button" matTooltip="Serviços" class="text-indigo-600 bg-indigo-50 hover:bg-indigo-100 hover:text-indigo-700 w-8 h-8 rounded-full transition-colors flex items-center justify-center" (click)="onAddService(alu.IdMatricula)">
                         <i class="fa fa-wrench"></i>
                      </button>

                      <button type="button" matTooltip="Extrato" class="text-teal-600 bg-teal-50 hover:bg-teal-100 hover:text-teal-700 w-8 h-8 rounded-full transition-colors flex items-center justify-center" (click)="extrato(alu.IdMatricula)">
                         <i class="fa fa-tasks"></i>
                      </button>

                      <button type="button" matTooltip="Alterar Matrícula" class="text-amber-500 bg-amber-50 hover:bg-amber-100 hover:text-amber-600 w-8 h-8 rounded-full transition-colors flex items-center justify-center" (click)="onEditMatricula(alu)">
                         <i class="fas fa-edit"></i>
                      </button>

                      <button type="button" matTooltip="Apagar Matrícula" class="text-red-500 bg-red-50 hover:bg-red-100 hover:text-red-700 w-8 h-8 rounded-full transition-colors flex items-center justify-center" (click)="onDelete(alu.IdMatricula)">
                         <i class="fas fa-trash"></i>
                      </button>
                    </div>

                </td>
            </tr>
            <tr *ngIf="matriculas?.length === 0">
               <td colspan="6" class="px-6 py-8 text-center text-gray-400 text-sm">
                  Nenhuma matrícula encontrada para os filtros selecionados.
               </td>
            </tr>
        </tbody>
      </table>
    </div>

    <!-- PAGINATION -->
    <div class="bg-gray-50 border-t border-gray-100 px-6 py-4 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
        <ngb-pagination
          [(page)]="page"
          [maxSize]="5"
          [pageSize]="pageSize"
          [boundaryLinks]="true" 
          [directionLinks]="true" 
          [ellipses]="true"
          [collectionSize]="collectionSize" 
          (pageChange)="pageChanged($event)"
          class="mb-0 [&>.pagination]:mb-0 [&>.pagination]:gap-1 [&_a]:rounded-lg [&_a]:text-indigo-600 [&_li.active>a]:bg-indigo-600 [&_li.active>a]:text-white [&_li.active>a]:border-indigo-600">
        </ngb-pagination>

        <div class="flex items-center space-x-2 text-sm text-gray-600">
           <span>Itens por página:</span>
           <select class="form-select text-sm rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 py-1" style="width: auto" [(ngModel)]="pageSize" (ngModelChange)="filtro()">
              <option [ngValue]="5">5</option>
              <option [ngValue]="10">10</option>
              <option [ngValue]="20">20</option>
          </select>
        </div>
    </div>

  </div>
</div>
`;

fs.writeFileSync('src/app/components/matricula/matricula-list/matricula-list.component.html', hc);
