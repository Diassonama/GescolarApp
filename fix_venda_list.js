const fs = require('fs');

const htmlCode = `
<div class="p-4 md:p-6 lg:p-8 animate-fade-in-up w-full max-w-[95rem] mx-auto">
  
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
    
    <!-- Lado Esquerdo: Identificação e Carrinho -->
    <div class="lg:col-span-7 space-y-6">
      
      <!-- Cabeçalho / Identificação Cliente -->
      <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        
        <!-- Header Ribbon -->
        <div class="bg-indigo-50/50 px-6 py-4 border-b border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-center space-x-3">
             <div class="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
                <mat-icon style="font-size: 20px; width: 20px; height: 20px;">point_of_sale</mat-icon>
             </div>
             <div>
               <h2 class="text-lg font-bold text-gray-800 tracking-tight m-0">Nova Venda</h2>
               <p class="text-[13px] text-gray-500 font-medium m-0">Turma: &nbsp;|&nbsp; Ano Lectivo:</p>
             </div>
          </div>
          <div class="flex items-center bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-sm text-sm font-semibold text-gray-600">
            <mat-icon class="text-emerald-500 mr-2" style="font-size: 18px; width: 18px; height: 18px;">event_available</mat-icon>
            Data: {{data | date:"dd/MM/yyyy"}}
          </div>
        </div>

        <div class="p-6">
          <form [formGroup]="ClienteForm">
            <div *ngIf="isDone; else loading">
              <mat-form-field appearance="outline" class="w-full m-0 pb-0">
                <mat-label class="font-medium text-gray-700">Selecione o Cliente</mat-label>
                <mat-select formControlName="IdCliente" required>
                  <div class="px-2 pb-2">
                    <app-consulta-drop-down (Texto)="applyFilter($event)"></app-consulta-drop-down>
                  </div>
                  <mat-option *ngFor="let state of options" [value]="state.IdAluno" class="hover:text-indigo-600">
                    {{state.Nome}}
                  </mat-option>
                  
                  <div class="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-3 py-2 mt-2">
                    <ngb-pagination
                      [(page)]="page"
                      [pageSize]="pageSize"
                      [maxSize]="10"
                      [collectionSize]="collectionSize" 
                      [ellipses]="true" 
                      (pageChange)="pageChanged($event)"
                      size="sm"
                      class="flex justify-center m-0">
                    </ngb-pagination>
                  </div>
                </mat-select>
                <mat-icon matPrefix class="mr-2 text-gray-400">person_search</mat-icon>
                <mat-error *ngIf="ClienteForm.get('IdCliente')?.hasError('required')">Cliente é obrigatório.</mat-error>
              </mat-form-field>
            </div>
            <ng-template #loading>
              <div class="flex justify-center p-8">
                <img src="/assets/gif/Spinner-3.gif" class="w-10 h-10 object-contain"/>
              </div>
            </ng-template>
          </form>
        </div>
      </div>

      <!-- Carrinho de Compras / Table de Produtos -->
      <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
        <div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div class="flex items-center space-x-2">
            <mat-icon class="text-gray-500">shopping_cart</mat-icon>
            <h3 class="text-[16px] font-bold text-gray-800 m-0">Itens da Venda</h3>
          </div>
          <button type="button" class="px-4 py-2 bg-white border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-indigo-600 transition-all flex items-center shadow-sm" data-toggle="modal" data-target="#information_modal">
            <mat-icon class="mr-1.5" style="font-size: 18px; width: 18px; height: 18px;">add_shopping_cart</mat-icon> Adicionar Produtos
          </button>
        </div>
        
        <div class="p-0 overflow-x-auto flex-1">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-gray-50 text-[13px] uppercase tracking-wider text-gray-500 border-b border-gray-200">
                <th class="py-4 px-6 font-semibold">Produto</th>
                <th class="py-4 px-6 font-semibold">Preço</th>
                <th class="py-4 px-6 font-semibold text-center">Quant.</th>
                <th class="py-4 px-6 font-semibold text-right">Valor Total</th>
                <th class="py-4 px-6 font-semibold text-center w-20">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              <tr *ngFor="let persDoc of products" class="hover:bg-indigo-50/30 transition-colors group">
                <td class="py-3 px-6 text-sm font-semibold text-gray-800">{{persDoc.Conta}}</td>
                <td class="py-3 px-6 text-sm font-medium text-gray-600">{{persDoc.Valor}}</td>
                <td class="py-3 px-6 text-sm font-medium text-gray-600 text-center">1</td>
                <td class="py-3 px-6 text-sm font-bold text-gray-900 text-right">{{persDoc.Valor | currency:" ":"symbol"}}</td>
                <td class="py-3 px-6 text-center">
                  <button type="button" class="w-8 h-8 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 mx-auto" title="Eliminar" (click)="removeItem(persDoc)">
                    <mat-icon style="font-size: 16px; width: 16px; height: 16px;">delete_outline</mat-icon>
                  </button>
                </td>
              </tr>
              <tr *ngIf="products?.length === 0">
                <td colspan="5" class="py-12 text-center text-gray-400">
                  <mat-icon class="mx-auto text-gray-300 block mb-2" style="font-size: 32px; width: 32px; height: 32px;">remove_shopping_cart</mat-icon>
                  <p class="text-sm font-medium">Nenhum produto adicionado à venda</p>
                </td>
              </tr>
            </tbody>
            <tfoot class="border-t-2 border-gray-200 bg-gray-50/50">
              <tr>
                <td colspan="3" class="py-4 px-6 text-right text-sm font-bold text-gray-600 uppercase tracking-widest">Total a Pagar:</td>
                <td class="py-4 px-6 text-lg font-black text-indigo-700 text-right">{{grandTotal | currency:" ":"symbol"}}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
      
    </div>

    <!-- Lado Direito: Formulário de Pagamento -->
    <div class="lg:col-span-5">
      <form [formGroup]="MensalidadeForm" (ngSubmit)="onSubmit()" class="h-full">
        <div class="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full sticky top-24">
          
          <div class="px-6 py-5 border-b border-gray-100 flex items-center space-x-3 bg-gradient-to-r from-gray-50 to-white rounded-t-2xl">
            <div class="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
              <mat-icon style="font-size: 20px; width: 20px; height: 20px;">payments</mat-icon>
            </div>
            <div>
              <h3 class="text-lg font-bold text-gray-800 tracking-tight m-0">Detalhes do Pagamento</h3>
              <p class="text-[12px] text-gray-500 font-medium m-0">Configurações de recebimento</p>
            </div>
          </div>

          <div class="p-6 flex-1 flex flex-col space-y-2">
            
            <mat-form-field appearance="outline" class="w-full">
              <mat-label class="font-medium">Data de Pagamento</mat-label>
              <input matInput [matDatepicker]="DataPagamento" readonly name="DataPagamento" formControlName="DataPagamento">
              <mat-datepicker-toggle matSuffix [for]="DataPagamento"></mat-datepicker-toggle>
              <mat-datepicker [startAt]="date" #DataPagamento></mat-datepicker>
              <mat-error *ngIf="MensalidadeForm.get('DataPagamento').hasError('required')">Obrigatório.</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label class="font-medium">Tipo de Pagamento</mat-label>
              <mat-select name="IdTipoPagamento" readonly formControlName="IdTipoPagamento" required>
                <mat-option>-selecione-</mat-option>
                <mat-option *ngFor="let n of TipoPagamento | async" [value]="n.IdTipoPagamento" class="font-medium text-gray-700">
                  {{n.TipoPagamento1}}
                </mat-option>
              </mat-select>
              <mat-icon matPrefix class="mr-2 text-gray-400">account_balance_wallet</mat-icon>
              <mat-error *ngIf="MensalidadeForm.get('IdTipoPagamento')?.hasError('required')">Obrigatório.</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label class="font-medium">Banco</mat-label>
              <mat-select name="Banco" readonly formControlName="Banco" required>
                <mat-option>-selecione-</mat-option>
                <mat-option *ngFor="let n of Bancos | async" [value]="n.IdBanco" class="font-medium text-gray-700">
                  {{n.Sigla}}
                </mat-option>
              </mat-select>
              <mat-icon matPrefix class="mr-2 text-gray-400">account_balance</mat-icon>
              <mat-error *ngIf="MensalidadeForm.get('Banco')?.hasError('required')">Obrigatório.</mat-error>
            </mat-form-field>

            <div class="grid grid-cols-2 gap-4">
              <mat-form-field appearance="outline" class="w-full">
                <mat-label class="font-medium">Desconto</mat-label>
                <input matInput formControlName="Desconto" maxlength="9" type="number" />
                <mat-icon matPrefix class="mr-1 text-gray-400">money_off</mat-icon>
                <mat-error *ngIf="MensalidadeForm.get('Desconto')?.hasError('required')">Obrigatório.</mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline" class="w-full">
                <mat-label class="font-medium text-indigo-700">Total a Pagar</mat-label>
                <input matInput formControlName="Valor" maxlength="9" type="number" class="font-bold text-indigo-700"/>
                <mat-icon matPrefix class="mr-1 text-indigo-400">payments</mat-icon>
                <mat-error *ngIf="MensalidadeForm.get('Valor')?.hasError('required')">Obrigatório.</mat-error>
              </mat-form-field>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <mat-form-field appearance="outline" class="w-full">
                <mat-label class="font-medium">Borderoux / Ref</mat-label>
                <input matInput formControlName="Borderoux" maxlength="7" type="text"/>
                <mat-icon matPrefix class="mr-1 text-gray-400">receipt</mat-icon>
                <mat-error *ngIf="MensalidadeForm.get('Borderoux')?.hasError('required')">Obrigatório.</mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline" class="w-full">
                <mat-label class="font-medium">Saldo</mat-label>
                <input matInput formControlName="Saldo" maxlength="9" type="number"/>
                <mat-icon matPrefix class="mr-1 text-gray-400">account_balance_wallet</mat-icon>
                <mat-error *ngIf="MensalidadeForm.get('Saldo')?.hasError('required')">Obrigatório.</mat-error>
              </mat-form-field>
            </div>

          </div>

          <div class="p-6 border-t border-gray-100 bg-gray-50/50 mt-auto">
            <button type="submit" class="w-full py-4 rounded-xl font-bold transition-all shadow-md flex items-center justify-center text-base"
                    [ngClass]="(!MensalidadeForm.valid || !ClienteForm.valid) ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-lg focus:ring-4 focus:ring-emerald-200 transform hover:-translate-y-0.5 active:translate-y-0'"
                    [disabled]="!MensalidadeForm.valid || !ClienteForm.valid">
              <mat-icon class="mr-2" style="font-size: 22px; width: 22px; height: 22px;">receipt_long</mat-icon>
              Criar Factura
            </button>
          </div>
          
        </div>
      </form>
    </div>

  </div>
</div>



<!-- Modals originais de seleção (Mantinham-se sem alterações profundas de estrutura para não quebrar scripts jQuery, apenas melhorados no visual interno) -->

<!-- left modal -->
<div class="modal fade" id="modal_Search" tabindex="-1" role="dialog" aria-labelledby="myModalLabel2" >                                                           
  <div class="modal-dialog modal-dialog-centered" role="document">
     <form method="post" id="get_quote_frm">
      <div class="modal-content border-0 shadow-2xl rounded-2xl overflow-hidden">
          <div class="modal-header bg-gray-50 border-b border-gray-100 px-6 py-4">
            <h2 class="modal-title text-lg font-bold text-gray-800 m-0 flex items-center"><mat-icon class="mr-2 text-indigo-500">inventory_2</mat-icon> Serviços e Produtos</h2>
            <button type="button" class="close opacity-50 hover:opacity-100 focus:outline-none" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true" class="text-2xl">&times;</span>
            </button>
          </div>
          
          <div class="modal-body p-0 h-[480px] overflow-y-auto">
             <div class="table-responsive w-full">
              <table class="w-full text-left">
                  <thead class="sticky top-0 bg-white shadow-sm z-10 border-b border-gray-200">
                      <tr class="text-xs uppercase font-semibold text-gray-500 tracking-wider">
                          <th class="py-3 px-6">Produto</th>
                          <th class="py-3 px-6 text-right">Valor</th>
                      </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-100">
                      <tr *ngFor="let persDoc of mensalidade" class="hover:bg-indigo-50/50 cursor-pointer transition-colors" (click)="addtocart(persDoc)">
                          <td class="py-3 px-6 text-sm font-semibold text-gray-700">{{persDoc.Conta}}</td>
                          <td class="py-3 px-6 text-sm font-bold text-gray-600 text-right">{{persDoc.Valor}}</td>
                      </tr>
                  </tbody>
              </table>
            </div>
          </div>
      </div>
    </form>
  </div>
</div>

<div class="modal fade right_modal" id="information_modal" tabindex="-1" role="dialog" aria-labelledby="myModalLabel2" >
  <div class="modal-dialog modal-dialog-centered" role="document">
     <form method="post" id="get_quote_frm2">
      <div class="modal-content border-0 shadow-2xl rounded-2xl overflow-hidden">
          <div class="modal-header bg-gray-50 border-b border-gray-100 px-6 py-4">
            <h2 class="modal-title text-lg font-bold text-gray-800 m-0 flex items-center"><mat-icon class="mr-2 text-indigo-500">inventory_2</mat-icon> Catálogo de Produtos</h2>
            <button type="button" class="close opacity-50 hover:opacity-100 focus:outline-none" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true" class="text-2xl">&times;</span>
            </button>
          </div>
          
          <div class="modal-body p-0 h-[480px] overflow-y-auto">
             <div class="table-responsive w-full">
              <table class="w-full text-left">
                  <thead class="sticky top-0 bg-white shadow-sm z-10 border-b border-gray-200">
                      <tr class="text-xs uppercase font-semibold text-gray-500 tracking-wider">
                          <th class="py-3 px-6">Produto</th>
                          <th class="py-3 px-6 text-right">Valor</th>
                      </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-100">
                      <tr *ngFor="let persDoc of mensalidade" class="hover:bg-indigo-50/50 cursor-pointer transition-colors" (click)="addtocart(persDoc)">
                          <td class="py-3 px-6 text-sm font-semibold text-gray-700">{{persDoc.Conta}}</td>
                          <td class="py-3 px-6 text-sm font-bold text-gray-600 text-right">{{persDoc.Valor}}</td>
                      </tr>
                  </tbody>
              </table>
            </div>
          </div>
      </div>
    </form>
  </div>
</div>
`;

fs.writeFileSync('src/app/components/venda/venda-list/venda-list.component.html', htmlCode);
