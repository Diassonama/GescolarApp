const fs = require('fs');
let html = fs.readFileSync('src/app/components/param/param.component.html', 'utf8');

html = html.replace('<tab heading="Parâmetros do Sistema" id="tab1" class="pt-6">',
`<tab id="tab1" class="pt-6 mt-2">
                        <ng-template tabHeading>
                            <div class="flex items-center text-gray-700 hover:text-indigo-600 transition-colors py-1 px-2">
                                <mat-icon class="mr-2" style="font-size: 20px; width: 20px; height: 20px;">settings_applications</mat-icon>
                                <span class="font-semibold tracking-wide">Definições Gerais</span>
                            </div>
                        </ng-template>`);

html = html.replace('<tab heading="Configurar Documentos" class="pt-6">',
`<tab class="pt-6 mt-2">
                        <ng-template tabHeading>
                            <div class="flex items-center text-gray-700 hover:text-indigo-600 transition-colors py-1 px-2">
                                <mat-icon class="mr-2" style="font-size: 20px; width: 20px; height: 20px;">description</mat-icon>
                                <span class="font-semibold tracking-wide">Documentos</span>
                            </div>
                        </ng-template>`);

html = html.replace('<tab heading="Tipos e Regras" class="pt-6">',
`<tab class="pt-6 mt-2">
                        <ng-template tabHeading>
                            <div class="flex items-center text-gray-700 hover:text-indigo-600 transition-colors py-1 px-2">
                                <mat-icon class="mr-2" style="font-size: 20px; width: 20px; height: 20px;">rule</mat-icon>
                                <span class="font-semibold tracking-wide">Regras</span>
                            </div>
                        </ng-template>`);

fs.writeFileSync('src/app/components/param/param.component.html', html);
