const fs = require('fs');

const html = `
<div class="p-4 md:p-8 animate-fade-in-up w-full max-w-7xl mx-auto">
    <app-cabecario Titulo="Parâmetros do Sistema" class="mb-6 block"></app-cabecario>

    <div class="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div class="p-6 md:p-8">
            <form [formGroup]="ParamForm" (ngSubmit)="onSubmit()">
                <tabset class="custom-tabs">
                    <tab heading="Parâmetros do Sistema" id="tab1" class="pt-6">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 mt-4">
                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Tipo Multa</mat-label>
                                <mat-select name="Turno" formControlName="TipoMulta">
                                    <mat-option *ngFor="let T of tipoMulta " [value]="T.descricao">{{T.descricao}}</mat-option>
                                </mat-select>
                                <mat-error *ngIf="ParamForm.get('TipoMulta')?.hasError('required')">Obrigatório</mat-error>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Tipo Recibo</mat-label>
                                <mat-select name="TipoRecibo" formControlName="TipoRecibo">
                                    <mat-option *ngFor="let T of tipoRecibo " [value]="T.Codigo">{{T.Descricao}}</mat-option>
                                </mat-select>
                                <mat-error *ngIf="ParamForm.get('TipoRecibo')?.hasError('required')">Obrigatório</mat-error>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Juro demora diária (%)</mat-label>
                                <input matInput formControlName="Juro" maxlength="50" type="number" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">trending_up</mat-icon>
                                <mat-error *ngIf="ParamForm.get('Juro')?.hasError('required')">Obrigatório.</mat-error>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Multa por atraso (%)</mat-label>
                                <input matInput formControlName="Multa" maxlength="50" type="number" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">warning</mat-icon>
                                <mat-error *ngIf="ParamForm.get('Multa')?.hasError('required')">Obrigatório.</mat-error>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Multa por atraso + 30 Dias (%)</mat-label>
                                <input matInput formControlName="MultaM" maxlength="50" type="number" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">gavel</mat-icon>
                                <mat-error *ngIf="ParamForm.get('MultaM')?.hasError('required')">Obrigatório.</mat-error>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Dia Limite de Pagamento</mat-label>
                                <input matInput formControlName="Vencto" maxlength="50" type="number" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">event</mat-icon>
                                <mat-error *ngIf="ParamForm.get('Vencto')?.hasError('required')">Obrigatório.</mat-error>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Multa ATL</mat-label>
                                <input matInput formControlName="Atl" maxlength="50" type="number" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">child_care</mat-icon>
                                <mat-error *ngIf="ParamForm.get('Atl')?.hasError('required')">Obrigatório.</mat-error>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Nº de Parcelas no Sistema</mat-label>
                                <input matInput formControlName="Parcela" maxlength="50" type="number" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">view_module</mat-icon>
                                <mat-error *ngIf="ParamForm.get('Parcela')?.hasError('required')">Obrigatório.</mat-error>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Ano Lectivo</mat-label>
                                <input matInput formControlName="AnoLectivo" maxlength="4" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">calendar_today</mat-icon>
                                <mat-error *ngIf="ParamForm.get('AnoLectivo')?.hasError('required')">Obrigatório.</mat-error>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Tipo Estabelecimento</mat-label>
                                <mat-select name="Estabelecimento" formControlName="Estabelecimento">
                                    <mat-option *ngFor="let T of tipoEstabelecimento" [value]="T.descricao">{{T.descricao}}</mat-option>
                                </mat-select>
                                <mat-error *ngIf="ParamForm.get('Estabelecimento')?.hasError('required')">Obrigatório</mat-error>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full md:col-span-2">
                                <mat-label>Nome do(a) Diretor(a) Geral</mat-label>
                                <input matInput formControlName="Director" maxlength="50" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">person</mat-icon>
                                <mat-error *ngIf="ParamForm.get('Director')?.hasError('required')">Obrigatório.</mat-error>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full md:col-span-2">
                                <mat-label>Nome do(a) Diretor(a) Pedagógico</mat-label>
                                <input matInput formControlName="DirectorPedagogico" maxlength="50" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">person_outline</mat-icon>
                                <mat-error *ngIf="ParamForm.get('DirectorPedagogico')?.hasError('required')">Obrigatório.</mat-error>
                            </mat-form-field>
                        </div>
                    </tab>

                    <tab heading="Configurar Documentos" class="pt-6">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 mt-4">
                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Taxa IVA Predefinida</mat-label>
                                <mat-select name="Iva" formControlName="Iva">
                                    <mat-option *ngFor="let T of taxtableEntry | async" [value]="T.PrimaryKey">{{T.Description}}</mat-option>
                                </mat-select>
                                <mat-error *ngIf="ParamForm.get('Iva')?.hasError('required')">Obrigatório</mat-error>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Tipo Regime</mat-label>
                                <mat-select name="Regime" formControlName="Regime">
                                    <mat-option *ngFor="let T of tipoRegime | async" [value]="T.TaxExemptionCode">{{T.TaxExemptionReason1}}</mat-option>
                                </mat-select>
                                <mat-error *ngIf="ParamForm.get('Regime')?.hasError('required')">Obrigatório</mat-error>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Nº Registos por Página</mat-label>
                                <input matInput formControlName="RegistroPorPagina" maxlength="50" type="number" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">format_list_numbered</mat-icon>
                                <mat-error *ngIf="ParamForm.get('RegistroPorPagina')?.hasError('required')">Obrigatório.</mat-error>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Título Diretor</mat-label>
                                <input matInput formControlName="TituloDirector" maxlength="50" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">badge</mat-icon>
                                <mat-error *ngIf="ParamForm.get('TituloDirector')?.hasError('required')">Obrigatório.</mat-error>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Título Diretor Pedagógico</mat-label>
                                <input matInput formControlName="TituloDirectorPedagogico" maxlength="50" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">badge</mat-icon>
                                <mat-error *ngIf="ParamForm.get('TituloDirectorPedagogico')?.hasError('required')">Obrigatório.</mat-error>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Título Diretor de Turma</mat-label>
                                <input matInput formControlName="TituloDirectorTurmas" maxlength="50" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">badge</mat-icon>
                                <mat-error *ngIf="ParamForm.get('TituloDirectorTurmas')?.hasError('required')">Obrigatório.</mat-error>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Título Coord. Curso</mat-label>
                                <input matInput formControlName="TituloCoordenadorCurso" maxlength="50" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">badge</mat-icon>
                                <mat-error *ngIf="ParamForm.get('TituloCoordenadorCurso')?.hasError('required')">Obrigatório.</mat-error>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Título MAC</mat-label>
                                <input matInput formControlName="TituloMac" maxlength="50" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">title</mat-icon>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Título NPP</mat-label>
                                <input matInput formControlName="TituloNpp" maxlength="50" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">title</mat-icon>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Título NPT</mat-label>
                                <input matInput formControlName="TituloNpt" maxlength="50" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">title</mat-icon>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Título MDF</mat-label>
                                <input matInput formControlName="TituloMdf" maxlength="50" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">title</mat-icon>
                            </mat-form-field>

                            <mat-form-field appearance="outline" class="w-full">
                                <mat-label>Título Média Final</mat-label>
                                <input matInput formControlName="TituloMediaFinal" maxlength="50" />
                                <mat-icon matPrefix class="mr-2 text-gray-400">grade</mat-icon>
                            </mat-form-field>
                        </div>
                    </tab>

                    <tab heading="Tipos e Regras" class="pt-6">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 mt-4">
                            
                            <mat-form-field appearance="outline" class="w-full md:col-span-2">
                                <mat-label>Tipo Sistema Contabilístico</mat-label>
                                <mat-select name="SistemaContabilistico" formControlName="SistemaContabilistico">
                                    <mat-option *ngFor="let T of tipoSistema | async" [value]="T.TaxAccountingBasis1">{{T.AccountingDescription}}</mat-option>
                                </mat-select>
                                <mat-error *ngIf="ParamForm.get('SistemaContabilistico')?.hasError('required')">Obrigatório</mat-error>
                            </mat-form-field>

                            <div class="bg-gray-50 border border-gray-100 rounded-xl p-4 flex flex-col justify-center shadow-sm">
                                <label for="DataInicio" class="text-sm border-b pb-2 font-semibold text-gray-700 mb-4 uppercase tracking-wide flex items-center"><mat-icon class="mr-2" style="font-size: 18px; width: 18px; height: 18px;">event</mat-icon>Início Exercício</label>
                                <div class="flex">
                                    <input id="DataInicio" formControlName="DataInicio" class="flex-1 border border-gray-300 rounded-l-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-gray-700" placeholder="yyyy-mm-dd" name="DataInicio" ngbDatepicker #dp="ngbDatepicker">
                                    <button class="bg-white border border-l-0 border-gray-300 text-gray-500 px-4 rounded-r-lg hover:bg-gray-50 transition-colors flex items-center justify-center" (click)="dp.toggle()" type="button">
                                        <mat-icon class="text-sm w-5 h-5 flex items-center justify-center">calendar_today</mat-icon>
                                    </button>
                                </div>
                            </div>
                            
                            <div class="bg-gray-50 border border-gray-100 rounded-xl p-4 flex flex-col justify-center shadow-sm">
                                <label for="DataFim" class="text-sm border-b pb-2 font-semibold text-gray-700 mb-4 uppercase tracking-wide flex items-center"><mat-icon class="mr-2" style="font-size: 18px; width: 18px; height: 18px;">event</mat-icon>Fim Exercício</label>
                                <div class="flex">
                                    <input id="DataFim" formControlName="DataFim" class="flex-1 border border-gray-300 rounded-l-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-gray-700" placeholder="yyyy-mm-dd" name="DataFim" ngbDatepicker #dp2="ngbDatepicker">
                                    <button class="bg-white border border-l-0 border-gray-300 text-gray-500 px-4 rounded-r-lg hover:bg-gray-50 transition-colors flex items-center justify-center" (click)="dp2.toggle()" type="button">
                                        <mat-icon class="text-sm w-5 h-5 flex items-center justify-center">calendar_today</mat-icon>
                                    </button>
                                </div>
                            </div>

                            <div class="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 mt-2 border-t border-gray-100 pt-6">
                                <div class="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                                    <span class="text-sm font-medium text-gray-700">Calcular juro e multa sobre o valor total</span>
                                    <input type="checkbox" id="JuroMulta" data-toggle="switchbutton" data-onlabel="SIM" data-offlabel="NÃO" data-onstyle="success" data-offstyle="secondary" data-size="sm" formControlName="JuroMulta">
                                </div>
                                <div class="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                                    <span class="text-sm font-medium text-gray-700">Não conceder desconto após o Vencimento</span>
                                    <input type="checkbox" id="Desconto" data-toggle="switchbutton" data-onlabel="SIM" data-offlabel="NÃO" data-onstyle="success" data-offstyle="secondary" data-size="sm" formControlName="Desconto">
                                </div>
                                <div class="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                                    <span class="text-sm font-medium text-gray-700">Não cobrar outro tipo de Propina (Ex. Anual)</span>
                                    <input type="checkbox" id="PgtoNormal" data-toggle="switchbutton" data-onlabel="SIM" data-offlabel="NÃO" data-onstyle="success" data-offstyle="secondary" data-size="sm" formControlName="PgtoNormal">
                                </div>
                                <div class="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                                    <span class="text-sm font-medium text-gray-700">Cobrar Propina/Matrícula conjuntas</span>
                                    <input type="checkbox" id="PgtoPropOutro" data-toggle="switchbutton" data-onlabel="SIM" data-offlabel="NÃO" data-onstyle="success" data-offstyle="secondary" data-size="sm" formControlName="PgtoPropOutro">
                                </div>
                            </div>
                        </div>
                    </tab>
                </tabset>

                <div class="mt-8 pt-6 border-t border-gray-100 flex flex-col md:flex-row items-center justify-end space-y-4 md:space-y-0 md:space-x-4">
                    <button type="button" class="w-full md:w-auto px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 focus:ring-4 focus:ring-gray-100 transition-all flex items-center justify-center cursor-pointer" [routerLink]="'/dashboard'">
                        <mat-icon class="mr-2 text-sm w-5 h-5 flex items-center justify-center" style="font-size: 20px;">close</mat-icon> Sair
                    </button>
                    <button type="submit" class="w-full md:w-auto px-6 py-2.5 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 focus:ring-4 focus:ring-emerald-200 shadow-sm transition-all flex items-center justify-center cursor-pointer" (click)="onSubmit()">
                        <mat-icon class="mr-2 text-sm w-5 h-5 flex items-center justify-center" style="font-size: 20px;">save</mat-icon> Guardar Configurações
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>
`;

fs.writeFileSync('src/app/components/param/param.component.html', html);
