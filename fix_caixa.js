const fs = require('fs');

let hc = `
<div class="px-4 py-8 max-w-[1400px] mx-auto space-y-6">

  <!-- Header Section -->
  <div class="flex items-center justify-between bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
    <div class="flex items-center">
      <div class="bg-indigo-50 w-14 h-14 rounded-2xl mr-5 flex items-center justify-center border border-indigo-100 shadow-inner">
        <mat-icon class="text-indigo-600 scale-125 select-none text-2xl">point_of_sale</mat-icon>
      </div>
      <div>
        <h1 class="text-2xl font-black text-gray-800 m-0 tracking-tight leading-none mb-1">Caixa e Movimentos</h1>
        <p class="text-sm text-gray-500 m-0 font-medium">Resumo do dia e controlo financeiro</p>
      </div>
    </div>
  </div>

  <!-- Dashboard Cards - Part 1 -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    <!-- Entradas do Dia -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center relative overflow-hidden group hover:shadow-md transition-all">
      <div class="absolute right-0 top-0 h-full w-2 bg-emerald-500"></div>
      <div class="rounded-full bg-emerald-50 w-12 h-12 flex items-center justify-center mr-4">
        <i class="fas fa-dollar-sign text-emerald-600 text-xl"></i>
      </div>
      <div>
        <p class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Entradas do Dia</p>
        <h3 class="text-xl font-black text-gray-800 m-0">{{movimentoCaixa?.totalEntradas | currency:'KZ':'symbol'}}</h3>
      </div>
    </div>

    <!-- Saidas do Dia -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center relative overflow-hidden group hover:shadow-md transition-all">
      <div class="absolute right-0 top-0 h-full w-2 bg-red-500"></div>
      <div class="rounded-full bg-red-50 w-12 h-12 flex items-center justify-center mr-4">
        <i class="fas fa-dollar-sign text-red-600 text-xl"></i>
      </div>
      <div>
        <p class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Saídas do Dia</p>
        <h3 class="text-xl font-black text-gray-800 m-0">{{movimentoCaixa?.totalSaidas | currency:'KZ':'symbol'}}</h3>
      </div>
    </div>

    <!-- Saldo do Dia -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center relative overflow-hidden group hover:shadow-md transition-all">
      <div class="absolute right-0 top-0 h-full w-2 bg-blue-500"></div>
      <div class="rounded-full bg-blue-50 w-12 h-12 flex items-center justify-center mr-4">
        <i class="fas fa-wallet text-blue-600 text-xl"></i>
      </div>
      <div>
        <p class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Saldo do Dia</p>
        <h3 class="text-xl font-black text-gray-800 m-0">{{movimentoCaixa?.saldoDia | currency:'KZ':'symbol'}}</h3>
      </div>
    </div>

    <!-- Saldo do Mes -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center relative overflow-hidden group hover:shadow-md transition-all">
      <div class="absolute right-0 top-0 h-full w-2 bg-indigo-500"></div>
      <div class="rounded-full bg-indigo-50 w-12 h-12 flex items-center justify-center mr-4">
        <i class="fas fa-piggy-bank text-indigo-600 text-xl"></i>
      </div>
      <div>
        <p class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Saldo do Mês</p>
        <h3 class="text-xl font-black text-gray-800 m-0">{{movimentoCaixa?.saldoMes | currency:'KZ':'symbol'}}</h3>
      </div>
    </div>
  </div>

  <!-- Dashboard Cards - Part 2 -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    <!-- Inadimplência -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center group hover:shadow-md transition-all">
      <div class="rounded-full bg-orange-50 w-12 h-12 flex items-center justify-center mr-4">
        <i class="fas fa-chart-pie text-orange-500 text-xl"></i>
      </div>
      <div>
        <p class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">% Inadimplência</p>
        <h3 class="text-xl font-black text-gray-800 m-0">87,45 %</h3>
      </div>
    </div>

    <!-- Total Vencimento -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center group hover:shadow-md transition-all">
      <div class="rounded-full bg-red-50 w-12 h-12 flex items-center justify-center mr-4">
        <i class="fas fa-file-invoice-dollar text-red-500 text-xl"></i>
      </div>
      <div>
        <p class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Vencimento KZ</p>
        <h3 class="text-xl font-black text-gray-800 m-0">KZ 0,00</h3>
      </div>
    </div>

    <!-- Total Alunos -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center group hover:shadow-md transition-all">
      <div class="rounded-full bg-cyan-50 w-12 h-12 flex items-center justify-center mr-4">
        <i class="fas fa-users text-cyan-500 text-xl"></i>
      </div>
      <div>
        <p class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Total de Alunos</p>
        <h3 class="text-xl font-black text-gray-800 m-0">{{movimentoCaixa?.totalAlunos || 0}}</h3>
      </div>
    </div>

    <!-- Total Turmas -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center group hover:shadow-md transition-all">
      <div class="rounded-full bg-purple-50 w-12 h-12 flex items-center justify-center mr-4">
        <i class="fas fa-chalkboard-teacher text-purple-500 text-xl"></i>
      </div>
      <div>
        <p class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Total Turmas</p>
        <h3 class="text-xl font-black text-gray-800 m-0">{{movimentoCaixa?.totalTurmas || 0}}</h3>
      </div>
    </div>
  </div>

  <!-- Table Section -->
  <div class="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
    <div class="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
      <div class="flex items-center">
        <mat-icon class="text-gray-400 mr-2">receipt_long</mat-icon>
        <h3 class="text-lg font-bold text-gray-800 m-0">Histórico de Movimentos</h3>
      </div>
    </div>

    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-white">
            <tr>
                <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Nº Documento</th>
                <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Descrição</th>
                <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Tipo Pagamento</th>
                <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Valor</th>
                <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Operador</th>
                <th class="px-6 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Ações</th>
            </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-100">
            <tr *ngFor="let persDoc of mov | slice: (page-1) * pageSize : page * pageSize" class="even:bg-gray-50/80 hover:bg-gray-100/70 transition-colors">
                <td class="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{{persDoc.Documento}}</td>
                <td class="px-6 py-3 whitespace-nowrap text-sm text-gray-600">{{persDoc.Descricao}}</td>
                <td class="px-6 py-3 whitespace-nowrap text-sm text-gray-600">
                   <span class="bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md text-xs font-semibold">{{persDoc.TipoPagamentos.TipoPagamento1}}</span>
                </td>
                <td class="px-6 py-3 whitespace-nowrap text-sm font-bold text-gray-800">{{persDoc.Valor | currency:'KZ':'symbol'}}</td>
                <td class="px-6 py-3 whitespace-nowrap text-sm text-gray-600">{{persDoc.Utilizadores.Utilizador}}</td>
                <td class="px-6 py-3 whitespace-nowrap text-center">
                    <button type="button" matTooltip="Anular" class="text-red-500 bg-red-50 hover:bg-red-100 hover:text-red-700 w-8 h-8 rounded-full transition-colors flex items-center justify-center mx-auto" (click)="AnularPagamento(persDoc, 0)">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
            <tr *ngIf="!mov?.length">
               <td colspan="6" class="px-6 py-10 text-center">
                  <div class="flex flex-col items-center justify-center">
                    <mat-icon class="text-gray-300 scale-[2] mb-3">money_off</mat-icon>
                    <p class="text-gray-500 text-sm font-medium m-0">Nenhum movimento registado.</p>
                  </div>
               </td>
            </tr>
        </tbody>
      </table>
    </div>

    <!-- Paginator -->
    <div *ngIf="mov?.length" class="bg-gray-50 border-t border-gray-100 px-6 py-4 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
        <ngb-pagination
          [(page)]="page"
          [maxSize]="5"
          [pageSize]="pageSize"
          [boundaryLinks]="true" 
          [directionLinks]="true" 
          [ellipses]="true"
          [collectionSize]="mov.length"
          class="mb-0 [&>.pagination]:mb-0 [&>.pagination]:gap-1 [&_a]:rounded-lg [&_a]:text-indigo-600 [&_li.active>a]:bg-indigo-600 [&_li.active>a]:text-white [&_li.active>a]:border-indigo-600">
        </ngb-pagination>

        <div class="flex items-center space-x-2 text-sm text-gray-600">
           <span>Itens por página:</span>
           <select class="form-select text-sm rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 py-1" style="width: auto" [(ngModel)]="pageSize" (ngModelChange)="loadMov()">
              <option [ngValue]="5">5</option>
              <option [ngValue]="10">10</option>
              <option [ngValue]="20">20</option>
          </select>
        </div>
    </div>
  </div>

</div>
`;

fs.writeFileSync('src/app/components/caixa/caixa.component.html', hc);
