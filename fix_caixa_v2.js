const fs = require('fs');

let hc = `
<div class="px-4 py-8 max-w-[1400px] mx-auto space-y-8">

  <!-- Premium Header Section -->
  <div class="flex flex-col md:flex-row items-start md:items-center justify-between bg-gradient-to-r from-indigo-800 to-indigo-600 p-8 rounded-2xl shadow-lg border-0 mb-6 text-white overflow-hidden relative">
    <!-- Abstract background decorations -->
    <div class="absolute -top-12 -right-12 w-48 h-48 bg-white opacity-10 rounded-full blur-2xl"></div>
    <div class="absolute -bottom-10 right-32 w-32 h-32 bg-indigo-300 opacity-20 rounded-full blur-xl"></div>
    <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNykiLz48L3N2Zz4=')] opacity-50"></div>
    
    <div class="flex items-center relative z-10">
      <div class="bg-white/20 w-16 h-16 rounded-2xl mr-6 flex items-center justify-center backdrop-blur-md border border-white/30 shadow-inner">
        <mat-icon class="text-white scale-[1.5] select-none text-2xl">point_of_sale</mat-icon>
      </div>
      <div>
        <h1 class="text-3xl font-black text-white m-0 tracking-tight mb-1">Caixa e Movimentos</h1>
        <p class="text-indigo-100 m-0 font-medium text-base">Resumo financeiro detalhado e controlo diário</p>
      </div>
    </div>
    
    <!-- Action buttons inside Header (Optional, using current styling) -->
    <div class="relative z-10 mt-6 md:mt-0 flex gap-3">
        <div class="bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-xl border border-white/20 flex items-center">
            <div class="mr-3">
                <p class="text-indigo-200 text-xs font-bold uppercase tracking-wider mb-0">Saldo Global</p>
                <h4 class="text-white font-black text-xl m-0">{{movimentoCaixa?.saldoMes | currency:'KZ':'symbol'}}</h4>
            </div>
            <div class="bg-indigo-500/50 w-10 h-10 rounded-full flex items-center justify-center">
                <mat-icon>account_balance</mat-icon>
            </div>
        </div>
    </div>
  </div>

  <!-- Dashboard Cards - Financial Flow -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    <!-- Entradas do Dia -->
    <div class="bg-gradient-to-br from-emerald-50 to-white rounded-2xl shadow-sm border border-emerald-100/50 p-6 flex flex-col relative overflow-hidden group hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div class="absolute right-0 top-0 h-full w-1.5 bg-emerald-500"></div>
      <div class="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all duration-500">
          <i class="fas fa-arrow-up text-9xl text-emerald-600"></i>
      </div>
      <div class="flex justify-between items-start z-10 mb-4">
          <div class="rounded-xl bg-white shadow-sm w-12 h-12 flex items-center justify-center border border-emerald-100 text-emerald-500">
            <i class="fas fa-arrow-up text-xl"></i>
          </div>
          <span class="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-widest">Hoje</span>
      </div>
      <div class="z-10">
        <p class="text-xs font-bold text-emerald-600/80 uppercase tracking-wider mb-1">Entradas do Dia</p>
        <h3 class="text-2xl font-black text-gray-800 m-0 tracking-tight">{{movimentoCaixa?.totalEntradas | currency:'KZ':'symbol'}}</h3>
      </div>
    </div>

    <!-- Saidas do Dia -->
    <div class="bg-gradient-to-br from-rose-50 to-white rounded-2xl shadow-sm border border-rose-100/50 p-6 flex flex-col relative overflow-hidden group hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div class="absolute right-0 top-0 h-full w-1.5 bg-rose-500"></div>
      <div class="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all duration-500">
          <i class="fas fa-arrow-down text-9xl text-rose-600"></i>
      </div>
      <div class="flex justify-between items-start z-10 mb-4">
          <div class="rounded-xl bg-white shadow-sm w-12 h-12 flex items-center justify-center border border-rose-100 text-rose-500">
            <i class="fas fa-arrow-down text-xl"></i>
          </div>
          <span class="bg-rose-100 text-rose-700 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-widest">Hoje</span>
      </div>
      <div class="z-10">
        <p class="text-xs font-bold text-rose-600/80 uppercase tracking-wider mb-1">Saídas do Dia</p>
        <h3 class="text-2xl font-black text-gray-800 m-0 tracking-tight">{{movimentoCaixa?.totalSaidas | currency:'KZ':'symbol'}}</h3>
      </div>
    </div>

    <!-- Saldo do Dia -->
    <div class="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-sm border border-blue-100/50 p-6 flex flex-col relative overflow-hidden group hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div class="absolute right-0 top-0 h-full w-1.5 bg-blue-500"></div>
      <div class="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all duration-500">
          <i class="fas fa-wallet text-9xl text-blue-600"></i>
      </div>
      <div class="flex justify-between items-start z-10 mb-4">
          <div class="rounded-xl bg-white shadow-sm w-12 h-12 flex items-center justify-center border border-blue-100 text-blue-500">
            <i class="fas fa-wallet text-xl"></i>
          </div>
          <span class="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-widest">Resumo</span>
      </div>
      <div class="z-10">
        <p class="text-xs font-bold text-blue-600/80 uppercase tracking-wider mb-1">Saldo do Dia</p>
        <h3 class="text-2xl font-black text-gray-800 m-0 tracking-tight">{{movimentoCaixa?.saldoDia | currency:'KZ':'symbol'}}</h3>
      </div>
    </div>

    <!-- Saldo do Mes -->
    <div class="bg-gradient-to-br from-indigo-50 to-white rounded-2xl shadow-sm border border-indigo-100/50 p-6 flex flex-col relative overflow-hidden group hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div class="absolute right-0 top-0 h-full w-1.5 bg-indigo-500"></div>
      <div class="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all duration-500">
          <i class="fas fa-piggy-bank text-9xl text-indigo-600"></i>
      </div>
       <div class="flex justify-between items-start z-10 mb-4">
          <div class="rounded-xl bg-white shadow-sm w-12 h-12 flex items-center justify-center border border-indigo-100 text-indigo-500">
            <i class="fas fa-piggy-bank text-xl"></i>
          </div>
          <span class="bg-indigo-100 text-indigo-700 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-widest">Mês</span>
      </div>
      <div class="z-10">
        <p class="text-xs font-bold text-indigo-600/80 uppercase tracking-wider mb-1">Saldo do Mês</p>
        <h3 class="text-2xl font-black text-gray-800 m-0 tracking-tight">{{movimentoCaixa?.saldoMes | currency:'KZ':'symbol'}}</h3>
      </div>
    </div>
  </div>

  <!-- Dashboard Cards - Statistics -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    <!-- Inadimplência -->
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center group hover:shadow-md hover:border-orange-200 transition-all duration-300">
      <div class="rounded-xl bg-orange-50 text-orange-500 w-14 h-14 flex items-center justify-center mr-4 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
        <i class="fas fa-chart-pie text-2xl"></i>
      </div>
      <div>
        <p class="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">% Inadimplência</p>
        <h3 class="text-xl font-black text-gray-700 m-0 tracking-tight">87,45 %</h3>
      </div>
    </div>

    <!-- Total Vencimento -->
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center group hover:shadow-md hover:border-red-200 transition-all duration-300">
      <div class="rounded-xl bg-red-50 text-red-500 w-14 h-14 flex items-center justify-center mr-4 group-hover:bg-red-500 group-hover:text-white transition-colors duration-300">
        <i class="fas fa-file-invoice-dollar text-2xl"></i>
      </div>
      <div>
        <p class="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Vencimento KZ</p>
        <h3 class="text-xl font-black text-gray-700 m-0 tracking-tight">0,00</h3>
      </div>
    </div>

    <!-- Total Alunos -->
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center group hover:shadow-md hover:border-cyan-200 transition-all duration-300">
      <div class="rounded-xl bg-cyan-50 text-cyan-500 w-14 h-14 flex items-center justify-center mr-4 group-hover:bg-cyan-500 group-hover:text-white transition-colors duration-300">
        <i class="fas fa-users text-2xl"></i>
      </div>
      <div>
        <p class="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Total de Alunos</p>
        <h3 class="text-xl font-black text-gray-700 m-0 tracking-tight">{{movimentoCaixa?.totalAlunos || 0}}</h3>
      </div>
    </div>

    <!-- Total Turmas -->
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center group hover:shadow-md hover:border-purple-200 transition-all duration-300">
      <div class="rounded-xl bg-purple-50 text-purple-500 w-14 h-14 flex items-center justify-center mr-4 group-hover:bg-purple-500 group-hover:text-white transition-colors duration-300">
        <i class="fas fa-chalkboard-teacher text-2xl"></i>
      </div>
      <div>
        <p class="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Total Turmas</p>
        <h3 class="text-xl font-black text-gray-700 m-0 tracking-tight">{{movimentoCaixa?.totalTurmas || 0}}</h3>
      </div>
    </div>
  </div>

  <!-- Table Section -->
  <div class="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
    <div class="px-6 py-5 border-b border-gray-100 flex justify-between items-center relative overflow-hidden">
      <!-- Decorative gradient slice -->
      <div class="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 to-purple-500"></div>
      
      <div class="flex items-center">
        <div class="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center mr-3 text-gray-600">
            <mat-icon>receipt_long</mat-icon>
        </div>
        <div>
            <h3 class="text-lg font-black text-gray-800 m-0 tracking-tight">Histórico de Movimentos</h3>
            <p class="text-xs font-medium text-gray-400 m-0">Lista padronizada e atualizada de transações</p>
        </div>
      </div>
    </div>

    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50/80">
            <tr>
                <th class="px-6 py-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Nº Documento</th>
                <th class="px-6 py-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Descrição</th>
                <th class="px-6 py-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Tipo Pagamento</th>
                <th class="px-6 py-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Valor</th>
                <th class="px-6 py-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Operador</th>
                <th class="px-6 py-4 text-center text-[11px] font-bold text-gray-500 uppercase tracking-wider">Ações</th>
            </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-100">
            <tr *ngFor="let persDoc of mov | slice: (page-1) * pageSize : page * pageSize" class="even:bg-gray-50/50 hover:bg-indigo-50/40 transition-colors group">
                <td class="px-6 py-3 whitespace-nowrap text-sm font-bold text-gray-700 border-l-2 border-transparent group-hover:border-indigo-400">{{persDoc.Documento}}</td>
                <td class="px-6 py-3 whitespace-nowrap text-sm text-gray-600">{{persDoc.Descricao}}</td>
                <td class="px-6 py-3 whitespace-nowrap text-sm text-gray-600">
                   <div class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-600 border border-indigo-100/50">
                     <span class="w-1.5 h-1.5 rounded-full bg-indigo-500 mr-1.5"></span>
                     {{persDoc.TipoPagamentos.TipoPagamento1}}
                   </div>
                </td>
                <td class="px-6 py-3 whitespace-nowrap text-sm font-black text-gray-800 tracking-tight">{{persDoc.Valor | currency:'KZ':'symbol'}}</td>
                <td class="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-500">
                    <div class="flex items-center">
                        <div class="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-600 mr-2 uppercase">
                            {{persDoc.Utilizadores.Utilizador | slice:0:1}}
                        </div>
                        {{persDoc.Utilizadores.Utilizador}}
                    </div>
                </td>
                <td class="px-6 py-3 whitespace-nowrap text-center">
                    <button type="button" matTooltip="Anular Operação" class="text-rose-500 bg-rose-50 hover:bg-rose-500 hover:text-white w-8 h-8 rounded-full transition-all duration-300 flex items-center justify-center mx-auto shadow-sm" (click)="AnularPagamento(persDoc, 0)">
                        <i class="fas fa-trash text-sm"></i>
                    </button>
                </td>
            </tr>
            <tr *ngIf="!mov?.length">
               <td colspan="6" class="px-6 py-16 text-center">
                  <div class="flex flex-col items-center justify-center">
                    <div class="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                        <mat-icon class="text-gray-300 scale-[2.5]">money_off</mat-icon>
                    </div>
                    <h4 class="text-gray-800 font-bold mb-1">Sem Movimentos</h4>
                    <p class="text-gray-500 text-sm font-medium m-0">Nenhuma transação financeira foi registada com estes filtros.</p>
                  </div>
               </td>
            </tr>
        </tbody>
      </table>
    </div>

    <!-- Paginator -->
    <div *ngIf="mov?.length" class="bg-gray-50/50 border-t border-gray-100 px-6 py-4 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
        <ngb-pagination
          [(page)]="page"
          [maxSize]="5"
          [pageSize]="pageSize"
          [boundaryLinks]="true" 
          [directionLinks]="true" 
          [ellipses]="true"
          [collectionSize]="mov.length"
          class="mb-0 [&>.pagination]:mb-0 [&>.pagination]:gap-1 [&_a]:rounded-lg [&_a]:font-medium [&_a]:text-gray-600 hover:[&_a]:bg-indigo-50 hover:[&_a]:text-indigo-600 [&_li.active>a]:bg-indigo-600 [&_li.active>a]:text-white [&_li.active>a]:border-indigo-600 [&_a]:transition-colors [&_a]:shadow-sm">
        </ngb-pagination>

        <div class="flex items-center space-x-3 text-sm font-medium text-gray-500">
           <span>Tamanho da lista:</span>
           <select class="form-select text-sm font-bold text-gray-700 bg-white shadow-sm border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-indigo-500 py-1.5 pl-3 pr-8" style="width: auto" [(ngModel)]="pageSize" (ngModelChange)="loadMov()">
              <option [ngValue]="5">5</option>
              <option [ngValue]="10">10</option>
              <option [ngValue]="20">20</option>
              <option [ngValue]="50">50</option>
          </select>
        </div>
    </div>
  </div>

</div>
`;

fs.writeFileSync('src/app/components/caixa/caixa.component.html', hc);
