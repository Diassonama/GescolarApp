const fs = require('fs');

let hc = `
<!-- CUSTOM HEADER / TITLE -->
<div class="px-4 pt-8 pb-2 max-w-[1400px] mx-auto">
  <div class="flex flex-col md:flex-row items-start md:items-center justify-between bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-2">
    <div class="flex items-center">
      <div class="bg-indigo-50 w-14 h-14 rounded-2xl mr-5 flex items-center justify-center border border-indigo-100 shadow-inner">
        <mat-icon class="text-indigo-600 scale-125 select-none text-2xl">home</mat-icon>
      </div>
      <div>
        <h1 class="text-2xl font-black text-gray-800 m-0 tracking-tight leading-none mb-1">Painel do Aluno</h1>
        <p class="text-sm text-gray-500 m-0 font-medium">Gestão rápida de pagamentos e serviços do aluno</p>
      </div>
    </div>
    <div class="mt-4 md:mt-0">
      <button mat-stroked-button color="primary" class="!rounded-lg !py-1 !border-gray-300 !text-gray-700 hover:!bg-gray-50" [routerLink]="'/matricula'">
         <mat-icon>arrow_back</mat-icon> Voltar
      </button>
    </div>
  </div>
</div>

<div class="px-4 py-4 max-w-[1400px] mx-auto space-y-6">

  <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">

    <!-- LEFT COLUMN -->
    <div class="col-span-1 lg:col-span-8 flex flex-col space-y-6">

      <!-- HEADER INFO -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
           <div class="text-sm text-gray-500 font-medium uppercase tracking-wider mb-2">Identificação do Aluno</div>
           <div class="flex flex-col space-y-1">
             <div class="text-xl font-bold text-gray-800">{{aluno?.Aluno?.Nome}}</div>
             <div class="flex items-center space-x-3 text-sm">
                <span class="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg font-bold border border-blue-100">Ano: {{aluno?.Anolectivo}}</span>
                <span class="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-lg font-bold border border-indigo-100">Turma: {{aluno?.Turma?.Turma1 || "N/D" }}</span>
             </div>
           </div>
        </div>
        <div class="text-left sm:text-right">
           <div class="text-sm text-gray-500 font-medium pb-1 flex items-center sm:justify-end uppercase tracking-wider">
              <mat-icon class="text-green-500 mr-1" style="font-size:18px; width:18px; height:18px;">check_circle</mat-icon> Hoje
           </div>
           <div class="text-lg font-bold text-gray-800">{{data | date:"dd/MM/yyyy"}}</div>
        </div>
      </div>

      <!-- ITEMS TABLE -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
        <div class="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h3 class="text-lg font-bold text-gray-800 flex items-center">
            <mat-icon class="mr-2 text-blue-500">shopping_cart</mat-icon>Mensalidade(s)
          </h3>
          <button mat-flat-button color="primary" [matMenuTriggerFor]="menu" class="!rounded-lg !py-1 shadow-sm">
             <mat-icon>add</mat-icon> Adicionar Serviço
          </button>
          <mat-menu #menu="matMenu" class="rounded-xl shadow-lg border border-gray-100">
            <button mat-menu-item data-toggle="modal" (click)="filtrarMensalidade('161')" data-target="#information_modal" class="hover:bg-blue-50 hover:text-blue-600 transition-colors">
              <mat-icon class="text-blue-500">school</mat-icon> Propinas
            </button>
            <button mat-menu-item data-toggle="modal" (click)="filtrarMensalidade('0')" data-target="#information_modal" class="hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
              <mat-icon class="text-indigo-500">directions_bus</mat-icon> Transp/Multa/Serviços
            </button>
          </mat-menu>
        </div>

        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
                <tr>
                    <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Serviço</th>
                    <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Mês</th>
                    <th class="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Multa</th>
                    <th class="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Valor</th>
                    <th class="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Valor Total</th>
                    <th class="px-6 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Opções</th>
                </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
                <tr *ngFor="let persDoc of products" class="hover:bg-gray-50/50 transition-colors">
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">{{persDoc.ContaCaixa.Conta}}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{persDoc.Mes.Mes }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-red-500 text-right font-medium">{{persDoc.Multa |currency:" ":"symbol" }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600 text-right">{{persDoc.ValorApagar | currency:" ":"symbol"}}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 text-right">{{persDoc.ValorApagar + persDoc.Multa | currency:" ":"symbol" }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-center">
                        <button type="button" class="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-full transition-colors" title="Eliminar" (click)="removeItem(persDoc)">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
                <tr *ngIf="products?.length === 0">
                   <td colspan="6" class="px-6 py-8 text-center text-gray-400 text-sm">
                      Nenhum serviço adicionado. Clique no botão acima para adicionar.
                   </td>
                </tr>
            </tbody>
            <tfoot class="bg-gray-50 border-t-2 border-gray-200">
                <tr>
                    <td colspan="4" class="px-6 py-4 text-right text-sm font-bold text-gray-700 uppercase tracking-wider">Total Geral</td>
                    <td class="px-6 py-4 text-right text-lg font-black text-blue-600 tracking-tight">{{grandTotal | currency:" ":"symbol" }}</td>
                    <td></td>
                </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>

    <!-- RIGHT COLUMN (PAYMENT CHECKOUT) -->
    <div class="col-span-1 lg:col-span-4">
      <form [formGroup]="MensalidadeForm" (ngSubmit)="onSubmit()" class="sticky top-[140px]">
        <div class="bg-white rounded-xl shadow-lg border border-gray-100 p-6 flex flex-col space-y-1">

          <div class="flex items-center pb-4 border-b border-gray-100 mb-4">
             <mat-icon class="text-green-500 mr-2">payment</mat-icon>
             <h3 class="text-xl font-bold text-gray-800">Finalizar Pagamento</h3>
          </div>

          <mat-form-field appearance="outline" class="w-full">
              <mat-label>Data de Pagamento</mat-label>
              <input matInput [matDatepicker]="DataPagamento" readonly name="DataPagamento" formControlName="DataPagamento">
              <mat-datepicker-toggle matSuffix [for]="DataPagamento"></mat-datepicker-toggle>
              <mat-datepicker [startAt]="date" #DataPagamento></mat-datepicker>
              <mat-error *ngIf="MensalidadeForm.get('DataPagamento').hasError('required')">Data de pagamento é obrigatória.</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="w-full">
            <mat-label class="font-medium">Tipo de Pagamento</mat-label>
            <mat-icon matPrefix class="text-green-500 mr-2 ml-1">account_balance_wallet</mat-icon>
            <mat-select name="IdTipoPagamento" readonly formControlName="IdTipoPagamento" required>
              <mat-option>-seleccione-</mat-option>
              <mat-option *ngFor="let n of TipoPagamento | async" [value]="n.IdTipoPagamento">
                {{n.TipoPagamento1}}
              </mat-option>
            </mat-select>
            <mat-error *ngIf="MensalidadeForm.get('IdTipoPagamento')?.hasError('required')">Tipo de Pagamento é obrigatório.</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="w-full">
            <mat-label class="font-medium">Banco</mat-label>
            <mat-icon matPrefix class="text-indigo-500 mr-2 ml-1">account_balance</mat-icon>
            <mat-select name="Banco" readonly formControlName="Banco" required>
              <mat-option>-seleccione-</mat-option>
              <mat-option *ngFor="let n of Bancos | async" [value]="n.IdBanco">
                {{n.Sigla}}
              </mat-option>
            </mat-select>
            <mat-error *ngIf="MensalidadeForm.get('Banco')?.hasError('required')">Banco é obrigatório.</mat-error>
          </mat-form-field>

          <div class="grid grid-cols-2 gap-4">
            <mat-form-field appearance="outline" class="w-full">
                <mat-label class="font-medium">Desconto (%)</mat-label>
                <input matInput formControlName="Desconto" maxlength="9" type="number" (blur)="getCalculadesconto()"/>
                <mat-icon matSuffix class="text-gray-400">percent</mat-icon>
                <mat-error *ngIf="MensalidadeForm.get('Desconto')?.hasError('required')">Obrigatório.</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
                <mat-label class="font-medium">Multa</mat-label>
                <input matInput formControlName="Multa" maxlength="9" min="0" (blur)="calculaNovaMulta()" class="font-bold text-red-600" required type="number"/>
                <mat-icon matSuffix class="text-red-400">warning</mat-icon>
                <mat-error *ngIf="MensalidadeForm.get('Multa')?.hasError('required')">Obrigatório.</mat-error>
                <mat-error *ngIf="MensalidadeForm.get('Multa')?.hasError('min')">Valor mínimo é zero</mat-error>
            </mat-form-field>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <mat-form-field appearance="outline" class="w-full">
                <mat-label class="font-medium">Saldo Atual</mat-label>
                <input matInput formControlName="Saldo" maxlength="9" readonly type="number" class="font-bold text-gray-700"/>
                <mat-icon matSuffix class="text-gray-400">account_balance_wallet</mat-icon>
                <mat-error *ngIf="MensalidadeForm.get('Saldo')?.hasError('required')">Obrigatório.</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
                <mat-label class="font-medium" style="font-size:11px;">A Descontar do Saldo</mat-label>
                <input matInput formControlName="SaldoADescontar" maxlength="9" type="number" class="font-bold text-indigo-600"/>
                <mat-icon matSuffix class="text-indigo-400">payments</mat-icon>
                <mat-error *ngIf="MensalidadeForm.get('SaldoADescontar')?.hasError('required')">Obrigatório.</mat-error>
                <mat-error *ngIf="MensalidadeForm.get('SaldoADescontar')?.hasError('saldoMismatch')">Inválido.</mat-error>
            </mat-form-field>
          </div>

          <div class="grid grid-cols-1 gap-4 pt-1">
            <mat-form-field appearance="outline" class="w-full">
                <mat-label class="font-medium">Total a Pagar</mat-label>
                <input matInput formControlName="Valor" maxlength="9" type="number" class="font-bold text-blue-600 text-lg"/>
                <mat-icon matSuffix class="text-blue-500">monetization_on</mat-icon>
                <mat-error *ngIf="MensalidadeForm.get('Valor')?.hasError('required')">Obrigatório.</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
                <mat-label class="font-medium">Borderoux / Ref</mat-label>
                <input matInput formControlName="Borderoux" maxlength="7" type="text"/>
                <mat-icon matSuffix class="text-gray-400">receipt_long</mat-icon>
                <mat-error *ngIf="MensalidadeForm.get('Borderoux')?.hasError('required')">Obrigatório.</mat-error>
            </mat-form-field>
          </div>

          <div class="pt-2 mt-2 border-t border-gray-100">
            <button type="submit" class="w-full py-4 text-lg bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center" [disabled]="!MensalidadeForm.valid">
               <mat-icon class="mr-2">point_of_sale</mat-icon> Processar Factura
            </button>
          </div>

        </div>
      </form>
    </div>
  </div>
  <br>
</div>


<!-- left modal  modal_outer right_modal -->
<div class="modal fade" id="information_modal" tabindex="-1" role="dialog" aria-labelledby="myModalLabel2">
  <div class="modal-dialog modal-lg modal-dialog-centered" role="document">
    <form method="post" id="get_quote_frm" class="w-full">
      <div class="modal-content rounded-2xl shadow-2xl border-0 overflow-hidden">

        <div class="modal-header bg-gray-50 border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <h2 class="modal-title font-bold text-xl text-gray-800 flex items-center">
            <mat-icon class="text-blue-500 mr-2">view_list</mat-icon> Serviços Pendentes
          </h2>
          <button type="button" class="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50 outline-none" data-dismiss="modal" aria-label="Close">
            <mat-icon>close</mat-icon>
          </button>
        </div>

        <div class="modal-body p-0 max-h-[60vh] overflow-y-auto w-full">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-white sticky top-0 z-10 shadow-sm">
                <tr>
                    <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Tipo/Conta</th>
                    <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Mês</th>
                    <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Vencimento</th>
                    <th class="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Valor</th>
                    <th class="px-6 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Ações</th>
                </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-100">
                <tr *ngFor="let persDoc of mensalidade2" class="hover:bg-blue-50/30 transition-colors">
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">{{persDoc.ContaCaixa.Conta}}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{persDoc.Mes.Mes}}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        <span class="bg-gray-100 text-gray-600 px-2 py-1 rounded-md text-xs font-medium">{{persDoc.DataVencimento | date: "dd/MM/yyyy"}}</span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 text-right">{{persDoc.ValorApagar |currency:" ":"symbol" }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-center space-x-2">

                        <button [hidden]="persDoc.Situacao=='LIQUIDADA'" (click)="addtocart(persDoc)" type="button" class="text-green-600 bg-green-50 hover:bg-green-100 hover:text-green-700 p-2 rounded-full transition-colors shadow-sm" title="Adicionar ao Carrinho">
                           <i class="fas fa-check"></i>
                        </button>

                        <button *ngIf="persDoc.Situacao=='LIQUIDADA'" (click)="printOrOpenPdf(persDoc.MovimentosCaixas.Documento,'Print')" type="button" class="text-blue-600 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 p-2 rounded-full transition-colors shadow-sm" title="Imprimir Recibo">
                           <i class="fas fa-print"></i>
                        </button>

                        <button *ngIf="persDoc.Situacao=='LIQUIDADA'" (click)="AnularPagamento(persDoc, 0)" title="Anular Pagamento" type="button" class="text-amber-600 bg-amber-50 hover:bg-amber-100 hover:text-amber-700 p-2 rounded-full transition-colors shadow-sm">
                           <i class="fas fa-ban"></i>
                        </button>

                        <button (click)="AnularPagamento(persDoc, 1)" title="Eliminar Registro" type="button" class="text-red-500 bg-red-50 hover:bg-red-100 hover:text-red-700 p-2 rounded-full transition-colors shadow-sm">
                           <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            </tbody>
          </table>
        </div>

      </div>
    </form>
  </div>
</div>
`;

fs.writeFileSync('src/app/pages/home/home.component.html', hc);
