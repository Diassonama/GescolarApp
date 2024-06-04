import { NgModule } from '@angular/core';
import { RouterModule, Routes, CanActivate } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
//import { HomeComponent } from './home/home.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

import { LoginComponent } from './pages/login/login.component';

import { HomeLayoutComponent } from './pages/layout/home-layout.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginLayoutComponent } from './pages/layout/login-layout.component';
import { ProfileComponent } from './pages/profile/profile.component';

import { ModalPropinaComponent } from './pages/modal-propina/modal-propina.component';

import { BairroListComponent } from './components/bairro/bairroList/bairro-list/bairro-list.component';

import { BancoListComponent } from './components/banco/banco-list/banco-list.component';
import { TipoPagamentoListComponent } from './components/tipopagamento/tipo-pagamento-list/tipo-pagamento-list.component';

import { TipodocFormComponent, TipodocListComponent } from './components';

import { CaixaComponent } from './components/caixa/caixa.component';
import { BloqueioComponent } from './components/aluno-form/bloqueio/bloqueio.component';
import { BlockGuard } from './core/guards/block.guard';
import { RoleGuard } from './core/guards/role.guard';
//import { PerfilListComponent } from './components/Perfil/perfil-list/perfil-list.component';
//import { UtilizadorListComponent } from './pages/Utilizador/utilizador-list/utilizador-list.component';
import { AlteraSenhaComponent } from './pages/login/altera-senha.component';
import { PermissoesComponent } from './components/permissoes/permissoes.component';
import { VendaListComponent } from './components/venda/venda-list/venda-list.component';
//import { DocumentosSecretariaListComponent } from './components/DocumentosSecretaria/documentos-secretaria-list/documentos-secretaria-list.component';
import { TrocarAlunoTurmaListComponent } from './components/trocar-aluno-turma-list/trocar-aluno-turma-list.component';
import { TranssitarAlunoClasseListComponent } from './components/transsitar-aluno-classe-list/transsitar-aluno-classe-list.component';
import { PropinaComponent } from './components/propina/propina.component';
import { PagamentosComponent } from './components/pagamentos/pagamentos.component';
import { FuncionarioListComponent } from './components/Funcionario/funcionario-list/funcionario-list.component';
import { FuncionarioFormComponent } from './components/Funcionario/funcionario-form/funcionario-form.component';
import { FuncionarioDadosPessoaisComponent } from './components/Funcionario/funcionario-dados-pessoais/funcionario-dados-pessoais.component';


const routes: Routes = [
  {
    path: '',
    component: HomeLayoutComponent,
    canActivate: [AuthGuard, ],
   /*  data:{preloaded: true}, */
    children: [
     /*  {path: '',component: DashboardComponent}, */
      {path: 'home', component: HomeComponent,  data: { breadcrumb: "Propina" } },
      {path: 'home', children: [
        {path: ':id', component: HomeComponent,  data: { breadcrumb: "Propina" },}]},
   //   {path:'dashboard', component: DashboardComponent, data: { breadcrumb: "Dashboard" },},
        {path:'tela', component:BloqueioComponent},
   //    {path:'caixa', component: CaixaComponent, data: { breadcrumb: "Caixa" }, canActivate: [RoleGuard ]},
      {path:'panel', component: ModalPropinaComponent, canActivate: [RoleGuard ]},
      {path:'alterasenha', component: AlteraSenhaComponent, data: { breadcrumb: "alterar Senha" }, canActivate: [RoleGuard ]},
            {path: 'pagamento', component: PagamentosComponent, data: { breadcrumb: "Pagamentos" }, canActivate: [RoleGuard ]},
            {path: 'funcionarioCadastro', component: FuncionarioFormComponent, data: { breadcrumb: "Cadastro" }},
            {path: 'trocar', children: [{path: ':id/:id2', component: TrocarAlunoTurmaListComponent, data: { breadcrumb: "Alunos" }, }]},
      {path: 'transitar', children: [{path: ':id/:id2', component: TranssitarAlunoClasseListComponent, data: { breadcrumb: "Transitar Alunos" }, }]},
      {path: 'dadospessoais', children: [{path: ':id', component: FuncionarioDadosPessoaisComponent, data: { breadcrumb: "Dados pessoais" }, }]},
      {path: 'funcionarioForm', children: [{path: ':id', component: FuncionarioFormComponent, data: { breadcrumb: "Dados pessoais" }, }]},

{path:'caixa', loadChildren:() => import('./components/caixa/caixa.module').then(m => m.CaixaModule),canActivate: [RoleGuard] },

      {path: 'venda', component: VendaListComponent, data: { breadcrumb: "Vendas" }, canActivate: [RoleGuard ]},
       {path: 'propina', component: PropinaComponent, data: { breadcrumb: "Propinas" },},

     // {path: 'funcionario', component: FuncionarioListComponent, data: { breadcrumb: "funcionario" }, canActivate: [RoleGuard ]},
    //  {path:'trocar', component: TrocarAlunoTurmaListComponent, data: { breadcrumb: "Trocar Aluno de turma" }, canActivate: [RoleGuard ]},
      {path: 'trocar', loadChildren: () => import('./components/trocar-aluno-turma-list/trocar-aluno-turma.module').then(m => m.TrocarAlunoTurmaModule ), canActivate: [RoleGuard ]},

      {path: 'disciplina', loadChildren: () => import( './components/disciplina/disciplina.module').then(m=>m.DisciplinaModule), canActivate: [RoleGuard ]},
      {path: 'curso', loadChildren: ()=> import('./components/curso/curso.module').then(m => m.CursoModule), canActivate: [RoleGuard ] },
      {path:'aluno', loadChildren: ()=> import('../app/pages/aluno/aluno.module').then(m=> m.AlunoModule), canActivate: [RoleGuard ]  },
      {path:'produtos', loadChildren: ()=> import('./components/produtos/produtos.module').then(m => m.ProdutosModule), canActivate: [RoleGuard ] },
      {path:'turma',loadChildren: () => import('./components/turma/turma.module').then(m => m.TurmaModule), canActivate:[RoleGuard]},
      {path: 'matricula', loadChildren: () => import('./components/matricula/matricula.module').then(m=>m.MatriculaModule), canActivate: [RoleGuard] },
      {path:'classe', loadChildren: () => import('./components/classe/classe.module').then(m => m.ClasseModule), canActivate: [RoleGuard]},
      {path:'menu', loadChildren: () => import('./components/menu/menu.module').then(m => m.MenuModule),canActivate: [RoleGuard] },
      {path: 'param', loadChildren: () => import('./components/param/param.module').then(m  => m.ParamModule), canActivate:[RoleGuard] },
      {path:'perfil', loadChildren: () => import('./components/Perfil/perfil.module').then(m => m.PerfilModule), canActivate: [RoleGuard] },
      {path:'permissoes', loadChildren: () => import('./components/permissoes/permissoes.module').then(m => m.PermissoesModule), canActivate: [RoleGuard]},

      {path:'bairro', loadChildren: () => import('./components/bairro/bairro.module').then(m => m.BairroModule), canActivate:[RoleGuard]},
      {path: 'banco', loadChildren: () => import('./components/banco/banco.module').then(m => m.BancoModule), canActivate: [RoleGuard]},
      {path: 'tipoDoc', loadChildren: () => import('./components/tipodoc/tipodoc.module').then(m => m.TipodocModule), canActivate: [RoleGuard]},
      {path: 'tipoPagamento', loadChildren: () => import('./components/tipopagamento/tipopagamento.module').then(m => m.TipopagamentoModule), canActivate:[RoleGuard]},
      {path:'utilizador', loadChildren: () => import('./pages/Utilizador/utilizador.module').then(m => m.UtilizadorModule), canActivate:[RoleGuard]},
      {path: 'documentoSecretaria',loadChildren: () => import('./components/DocumentosSecretaria/documento-secretaria.module').then(m => m.DocumentoSecretariaModule), canActivate: [RoleGuard] },
      {path:'nota', loadChildren: () =>import('./pages/pedagogico/pedagogico.module').then(m => m.PedagogicoModule)},

      {path:'funcionario', loadChildren: () => import('./components/Funcionario/func.module').then(m => m.FuncModule), canActivate:[RoleGuard] },
    ]

  },
  {path: '',component: LoginLayoutComponent,
    children: [{path: 'login',component: LoginComponent}]},

  { path: '**', redirectTo: '' }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
