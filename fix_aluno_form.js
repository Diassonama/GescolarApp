const fs = require('fs');

let hc = `
<div class="relative bg-white rounded-t-xl overflow-hidden">
    <!-- Header Modal -->
    <div class="flex items-center justify-between px-6 py-5 border-b border-gray-100 bg-gray-50/50">
        <div class="flex items-center">
            <div class="bg-indigo-50 w-12 h-12 rounded-xl mr-4 flex items-center justify-center border border-indigo-100 shadow-inner">
                <mat-icon class="text-indigo-600 scale-110">person_add</mat-icon>
            </div>
            <div>
                <h2 class="text-xl font-bold text-gray-800 m-0">{{titulo}}</h2>
                <p class="text-xs text-gray-500 mt-1 mb-0 font-medium">Preencha os dados do aluno</p>
            </div>
        </div>
        <button type="button" class="text-gray-400 hover:text-red-500 hover:bg-red-50 w-10 h-10 rounded-full flex items-center justify-center transition-colors" aria-label="Close" (click)="activeModal.dismiss('Cross click')">
            <mat-icon>close</mat-icon>
        </button>
    </div>

    <!-- Foto do Aluno -->
    <div class="flex flex-col items-center justify-center py-6 border-b border-gray-100">
        <input type="file" #file (change)="onFileChange($event)" style="display: none;" accept="image/*">
        
        <div class="relative group cursor-pointer" (click)="file.click()">
            <div class="w-32 h-32 rounded-full border-4 border-white shadow-md overflow-hidden bg-gray-100 flex items-center justify-center transition-all group-hover:shadow-lg group-hover:border-indigo-50">
                <img *ngIf="imageUrl" [src]="imageUrl" class="w-full h-full object-cover">
                <mat-icon *ngIf="!imageUrl" class="text-gray-300 scale-[2.5]">person</mat-icon>
            </div>
            <!-- Overlay Camera Icon -->
            <div class="absolute bottom-0 right-0 bg-indigo-600 w-10 h-10 rounded-full border-2 border-white flex items-center justify-center shadow-sm group-hover:bg-indigo-700 transition-colors">
                <mat-icon class="text-white text-sm scale-75">photo_camera</mat-icon>
            </div>
        </div>
        <span class="text-xs font-medium text-gray-500 mt-3 group-hover:text-indigo-600 cursor-pointer" (click)="file.click()">Alterar Foto do Aluno</span>
    </div>

    <form [formGroup]="alunoForm" (ngSubmit)="isReadOnly ? onUpdate() : onSubmit()">
        <div class="p-6 max-h-[60vh] overflow-y-auto custom-scrollbar">

            <div class="flex items-center mb-5 pb-2 border-b border-gray-100">
                <mat-icon class="text-gray-400 mr-2">badge</mat-icon>
                <h3 class="text-sm font-bold text-gray-700 uppercase tracking-wider m-0">Dados Pessoais</h3>
            </div>

            <!-- Dados Formulário -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                
                <!-- Nome -->
                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Nome Completo</mat-label>
                    <mat-icon matPrefix class="text-gray-400 mr-2 ml-1">account_circle</mat-icon>
                    <input matInput formControlName="Nome" maxlength="50" placeholder="Ex: João da Silva" />
                    <mat-error *ngIf="alunoForm.get('Nome')?.hasError('required')">O nome é obrigatório.</mat-error>
                </mat-form-field>

                <!-- Nacionalidade -->
                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Nacionalidade</mat-label>
                    <mat-icon matPrefix class="text-gray-400 mr-2 ml-1">public</mat-icon>
                    <mat-select name="idPais" formControlName="idPais">
                        <mat-option *ngFor="let s of pais" [value]="s.IdPais">
                            {{s.Nacionalidade}}
                        </mat-option>
                    </mat-select>
                    <mat-error *ngIf="alunoForm.get('idPais')?.hasError('required')">A nacionalidade é obrigatória.</mat-error>
                </mat-form-field>

                <!-- Genero -->
                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Género</mat-label>
                    <mat-icon matPrefix class="text-gray-400 mr-2 ml-1">wc</mat-icon>
                    <mat-select name="idSexo" formControlName="idSexo">
                        <mat-option *ngFor="let s of sexo | async" [value]="s.IdSexo">
                            {{s.Sexo1}}
                        </mat-option>
                    </mat-select>
                    <mat-error *ngIf="alunoForm.get('idSexo')?.hasError('required')">O género é obrigatório.</mat-error>
                </mat-form-field>

                <!-- Data Nasc -->
                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Data de Nascimento</mat-label>
                    <mat-icon matPrefix class="text-gray-400 mr-2 ml-1">cake</mat-icon>
                    <input matInput [matDatepicker]="DataNascPicker" readonly name="DataNasc" formControlName="DataNasc">
                    <mat-datepicker-toggle matSuffix [for]="DataNascPicker"></mat-datepicker-toggle>
                    <mat-datepicker #DataNascPicker></mat-datepicker>
                    <mat-error *ngIf="alunoForm.get('DataNasc').hasError('required')">A data de nascimento é obrigatória.</mat-error>
                </mat-form-field>

                <!-- Bairro -->
                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Bairro</mat-label>
                    <mat-icon matPrefix class="text-gray-400 mr-2 ml-1">map</mat-icon>
                    <mat-select name="idBairro" readonly formControlName="idBairro" required>
                        <mat-option>-seleccione-</mat-option>
                        <mat-option *ngFor="let n of Bairro2 | async" [value]="n.IdBairro">
                            {{n.Bairro1}}
                        </mat-option>
                    </mat-select>
                    <mat-error *ngIf="alunoForm.get('idBairro')?.hasError('required')">O bairro é obrigatório.</mat-error>
                </mat-form-field>

                <!-- Endereco -->
                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Morada / Endereço</mat-label>
                    <mat-icon matPrefix class="text-gray-400 mr-2 ml-1">location_on</mat-icon>
                    <input matInput formControlName="Endereco" placeholder="Av. Principal, Lote 2" />
                    <mat-error *ngIf="alunoForm.get('Endereco')?.hasError('required')">O endereço é obrigatório.</mat-error>
                </mat-form-field>

                <!-- Filhacao -->
                <div class="col-span-1 md:col-span-2 flex items-center gap-3">
                    <mat-form-field appearance="outline" class="w-full mb-0">
                        <mat-label>Filiação (Nome dos Parentes)</mat-label>
                        <mat-icon matPrefix class="text-gray-400 mr-2 ml-1">family_restroom</mat-icon>
                        <mat-select name="idFilhacao" formControlName="IdFilhacao">
                            <app-consulta-drop-down (Texto)="onKey($event)"></app-consulta-drop-down>
                            <mat-option *ngFor="let s of filhacao" [value]="s.IdFilhacao">
                                <span class="font-medium">Pai: {{s.Pai}} / Mãe: {{s.Mae}}</span>
                            </mat-option>
                        </mat-select>
                        <mat-error *ngIf="alunoForm.get('IdFilhacao')?.hasError('required')">A filiação é obrigatória.</mat-error>
                    </mat-form-field>
                    
                    <button type="button" class="w-14 h-14 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center transition-colors border border-indigo-200 mt-[-18px]" (click)="addFilhacao()" matTooltip="Adicionar Filiação Nova" matTooltipPosition="above">
                        <mat-icon>add</mat-icon>
                    </button>
                </div>
            </div>

            <!-- Listas de Sub-dados (Contactos e Documentos) -->
            <div *ngIf="isReadOnly" class="mt-8 space-y-6">
                <!-- Se quiser mostrar logo contact / doc qdo criar pode retirar a validacao de cima caso haja logica, mas pelo form original parece tar activo para edicao -->
                
                <!-- CONTACTOS -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div class="bg-gray-50 flex items-center justify-between px-5 py-3 border-b border-gray-200">
                        <div class="flex items-center">
                            <mat-icon class="text-emerald-500 mr-2 scale-90">contact_phone</mat-icon>
                            <h4 class="text-sm font-bold text-gray-700 m-0">Contactos do Aluno</h4>
                        </div>
                        <button type="button" (click)="onAddContacto(aluno)" [disabled]="!isReadOnly" class="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold py-1.5 px-3 rounded-lg shadow-sm transition-all flex items-center">
                            <mat-icon class="scale-75 mr-1">add</mat-icon> Novo Contacto
                        </button>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="min-w-full divide-y divide-gray-200">
                            <thead class="bg-white">
                                <tr>
                                    <th class="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Tipo</th>
                                    <th class="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Telefone</th>
                                    <th class="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Pessoa a Contactar</th>
                                    <th class="px-5 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider w-20">Detalhes</th>
                                </tr>
                            </thead>
                            <tbody class="bg-white divide-y divide-gray-100">
                                <tr *ngFor="let persDoc of AlunoContactos" class="even:bg-gray-50/80 hover:bg-gray-100/70 transition-colors">
                                    <td class="px-5 py-2 text-sm text-gray-700 whitespace-nowrap">{{persDoc.TipoContacto.Contacto}}</td>
                                    <td class="px-5 py-2 text-sm font-medium text-gray-900 whitespace-nowrap">{{persDoc.Numero}}</td>
                                    <td class="px-5 py-2 text-sm text-gray-600 whitespace-nowrap">{{persDoc.Descricao}}</td>
                                    <td class="px-5 py-2 text-center whitespace-nowrap">
                                        <button type="button" class="text-indigo-600 bg-indigo-50 hover:bg-indigo-100 w-8 h-8 rounded-full flex items-center justify-center transition-colors mx-auto" (click)="onEditContacto(persDoc)" matTooltip="Visualizar">
                                            <mat-icon class="scale-75">visibility</mat-icon>
                                        </button>
                                    </td>
                                </tr>
                                <tr *ngIf="!AlunoContactos || AlunoContactos.length === 0">
                                    <td colspan="4" class="px-5 py-6 text-center text-sm text-gray-400">Nenhum contacto associado.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- DOCUMENTOS -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div class="bg-gray-50 flex items-center justify-between px-5 py-3 border-b border-gray-200">
                        <div class="flex items-center">
                            <mat-icon class="text-amber-500 mr-2 scale-90">folder_shared</mat-icon>
                            <h4 class="text-sm font-bold text-gray-700 m-0">Documentos Pessoais</h4>
                        </div>
                        <button type="button" (click)="onAddDocumento(aluno)" [disabled]="!isReadOnly" class="bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white text-xs font-semibold py-1.5 px-3 rounded-lg shadow-sm transition-all flex items-center">
                            <mat-icon class="scale-75 mr-1">add</mat-icon> Novo Documento
                        </button>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="min-w-full divide-y divide-gray-200">
                            <thead class="bg-white">
                                <tr>
                                    <th class="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Tipo Documento</th>
                                    <th class="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Nº Documento</th>
                                    <th class="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Emissão</th>
                                    <th class="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Validade</th>
                                    <th class="px-5 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider w-20">Detalhes</th>
                                </tr>
                            </thead>
                            <tbody class="bg-white divide-y divide-gray-100">
                                <tr *ngFor="let persDoc of alunoDocumento" class="even:bg-gray-50/80 hover:bg-gray-100/70 transition-colors">
                                    <td class="px-5 py-2 text-sm text-gray-700 whitespace-nowrap">{{persDoc.TipoDocumento.TipoDocumento1}}</td>
                                    <td class="px-5 py-2 text-sm font-medium text-gray-900 whitespace-nowrap">{{persDoc.Numero}}</td>
                                    <td class="px-5 py-2 text-sm text-gray-600 whitespace-nowrap">{{persDoc.DataEmissao | date: "dd/MM/yyyy"}}</td>
                                    <td class="px-5 py-2 text-sm text-gray-600 whitespace-nowrap">{{persDoc.DataValidade | date: "dd/MM/yyyy"}}</td>
                                    <td class="px-5 py-2 text-center whitespace-nowrap">
                                        <button type="button" class="text-indigo-600 bg-indigo-50 hover:bg-indigo-100 w-8 h-8 rounded-full flex items-center justify-center transition-colors mx-auto" (click)="onEditDocumento(persDoc)" matTooltip="Visualizar">
                                            <mat-icon class="scale-75">visibility</mat-icon>
                                        </button>
                                    </td>
                                </tr>
                                <tr *ngIf="!alunoDocumento || alunoDocumento.length === 0">
                                    <td colspan="5" class="px-5 py-6 text-center text-sm text-gray-400">Nenhum documento associado.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>

            <!-- Debug Data (Apenas se quiser validar no desenv) -->
            <!-- <pre class="text-xs mt-4 text-gray-400 opacity-50">{{ alunoForm.value | json }}</pre> -->
        </div>

        <!-- Footer Modal -->
        <div class="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end space-x-3 rounded-b-xl">
            <button type="button" class="px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors focus:ring-4 focus:ring-gray-100" (click)="activeModal.close('Save click')">
                Cancelar e Sair
            </button>
            <button *ngIf="!isReadOnly" type="submit" [disabled]="!alunoForm.valid || !(files.length > 0)" class="px-5 py-2.5 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed shadow-md hover:shadow-lg focus:ring-4 focus:ring-indigo-100 flex items-center">
                <mat-icon class="scale-75 mr-1">save</mat-icon> Guardar Ficha
            </button>
            <button *ngIf="isReadOnly" type="submit" [disabled]="!alunoForm.valid" class="px-5 py-2.5 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed shadow-md hover:shadow-lg focus:ring-4 focus:ring-indigo-100 flex items-center">
                <mat-icon class="scale-75 mr-1">update</mat-icon> Atualizar Registo
            </button>
        </div>
    </form>
</div>
`;

fs.writeFileSync('src/app/components/aluno-form/aluno-form.component.html', hc);
