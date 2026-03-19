const fs = require('fs');
let html = fs.readFileSync('src/app/pages/nav/nav.component.html', 'utf8');

const startIndex = html.indexOf('<button [matMenuTriggerFor]="animals"');
const endIndexStr = '<div *ngIf="perfil==\'PROFESSOR\' || perfil==\'COORDENADOR\' || perfil==\'PEDAGOGIA\'">';
const endIndex = html.indexOf(endIndexStr);

if (startIndex !== -1 && endIndex !== -1) {
  const blockToReplace = html.substring(startIndex, endIndex);
  
  const newBlock = `
          <!-- Relatórios Collapsible -->
          <button [ngClass]="isCollapsed ? 'w-full justify-center px-0' : 'w-[calc(100%-1rem)] px-4'" class="flex items-center py-2 border-l-4 border-transparent text-sm hover:border-slate-500 hover:bg-slate-800 m-0 text-gray-300 rounded-none rounded-r-lg hover:text-white transition-all duration-200 group" data-toggle="collapse" data-target="#collapseRelatorios" aria-expanded="false">
            <mat-icon class="text-gray-400 group-hover:text-white group-hover:scale-110 transition-transform duration-200 mr-3" style="font-size: 28px; width: 28px; height: 28px;">pie_chart</mat-icon>
            <span *ngIf="!isCollapsed" class="font-medium text-sm flex-1 text-left">Relatórios</span>
            <mat-icon *ngIf="!isCollapsed" class="text-gray-400 text-sm transform transition-transform duration-200 group-hover:translate-y-1">expand_more</mat-icon>
          </button>

          <div id="collapseRelatorios" class="collapse mt-1 space-y-1 pl-4 mb-4" aria-labelledby="headingRelatorios" data-parent="#accordionExample">
              
              <!-- Movimentações -->
              <div class="px-2 pt-2 pb-1 text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Movimentações</div>
              <button class="w-full flex items-center py-1.5 px-2 text-gray-400 rounded-lg hover:bg-gray-700 hover:text-white transition-colors text-sm" (click)="pesquisaMovimento()"><mat-icon class="mr-2 text-[22px] w-[22px] h-[22px]">point_of_sale</mat-icon>Movimento do Caixa</button>
              <button class="w-full flex items-center py-1.5 px-2 text-gray-400 rounded-lg hover:bg-gray-700 hover:text-white transition-colors text-sm" (click)="pesquisaCaixaServico()"><mat-icon class="mr-2 text-[22px] w-[22px] h-[22px]">receipt_long</mat-icon>Movimento por Serviço</button>
              <button class="w-full flex items-center py-1.5 px-2 text-gray-400 rounded-lg hover:bg-gray-700 hover:text-white transition-colors text-sm" (click)="resumoClasse('R')"><mat-icon class="mr-2 text-[22px] w-[22px] h-[22px]">class</mat-icon>Movimento por Classe</button>
              
              <!-- Balanços -->
              <div class="px-2 pt-3 pb-1 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Balanços e Previsões</div>
              <button class="w-full flex items-center py-1.5 px-2 text-gray-400 rounded-lg hover:bg-gray-700 hover:text-white transition-colors text-sm" (click)="resumoClasse('B')"><mat-icon class="mr-2 text-[22px] w-[22px] h-[22px]">insert_chart</mat-icon>Balancete Mensal</button>
              <button class="w-full flex items-center py-1.5 px-2 text-gray-400 rounded-lg hover:bg-gray-700 hover:text-white transition-colors text-sm" (click)="balanco()"><mat-icon class="mr-2 text-[22px] w-[22px] h-[22px]">multiline_chart</mat-icon>Balanço Anual</button>
              <button class="w-full flex items-center py-1.5 px-2 text-gray-400 rounded-lg hover:bg-gray-700 hover:text-white transition-colors text-sm" (click)="demostrativo('P')"><mat-icon class="mr-2 text-[22px] w-[22px] h-[22px]">co_present</mat-icon>Previsão Professores</button>
              <button class="w-full flex items-center py-1.5 px-2 text-gray-400 rounded-lg hover:bg-gray-700 hover:text-white transition-colors text-sm" (click)="demostrativo('S')"><mat-icon class="mr-2 text-[22px] w-[22px] h-[22px]">support_agent</mat-icon>Previsão Secretaria</button>

              <!-- Dívidas -->
              <div class="px-2 pt-3 pb-1 text-[10px] font-bold text-amber-500/70 uppercase tracking-widest">Dívidas e Cobranças</div>
              <button class="w-full flex items-center py-1.5 px-2 text-gray-400 rounded-lg hover:bg-amber-900/30 hover:text-amber-400 transition-colors text-sm" (click)="pesquisaRelatorio()"><mat-icon class="mr-2 text-[22px] w-[22px] h-[22px]">person_off</mat-icon>Alunos c/ Dívidas</button>
              <button class="w-full flex items-center py-1.5 px-2 text-gray-400 rounded-lg hover:bg-amber-900/30 hover:text-amber-400 transition-colors text-sm" (click)="pesquisaDividaTurma()"><mat-icon class="mr-2 text-[22px] w-[22px] h-[22px]">group_off</mat-icon>Dívidas por Turma</button>
              <button class="w-full flex items-center py-1.5 px-2 text-gray-400 rounded-lg hover:bg-red-900/30 hover:text-red-400 transition-colors text-sm" (click)="cartaDevedor()"><mat-icon class="mr-2 text-[22px] w-[22px] h-[22px]">mail</mat-icon>Nota de Cobrança</button>

              <!-- Listas -->
              <div class="px-2 pt-3 pb-1 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Listas de Alunos</div>
              <button class="w-full flex items-center py-1.5 px-2 text-gray-400 rounded-lg hover:bg-gray-700 hover:text-white transition-colors text-sm" (click)="alunoMatriculados('1')"><mat-icon class="mr-2 text-[22px] w-[22px] h-[22px]">check_circle</mat-icon>Matriculados</button>
              <button class="w-full flex items-center py-1.5 px-2 text-gray-400 rounded-lg hover:bg-gray-700 hover:text-white transition-colors text-sm" (click)="alunoMatriculados('2')"><mat-icon class="mr-2 text-[22px] w-[22px] h-[22px]">verified</mat-icon>Confirmaram</button>
              <button class="w-full flex items-center py-1.5 px-2 text-gray-400 rounded-lg hover:bg-gray-700 hover:text-white transition-colors text-sm" (click)="alunoMatriculados('3')"><mat-icon class="mr-2 text-[22px] w-[22px] h-[22px]">cancel</mat-icon>Não Confirmaram</button>
          </div>
        </div>

        `;
        
  html = html.replace(blockToReplace, newBlock);
  fs.writeFileSync('src/app/pages/nav/nav.component.html', html);
  console.log("Success replacing Relatorios!");
} else {
  console.log("Could not find start or end index.");
}
