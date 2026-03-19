import { Component, OnInit } from '@angular/core';
import { Publico } from '@shared/publico';
import { DashboardData, DashboardService } from '../../core/services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  pdfSource: any;

  estatisticas: any[] = [];
  ultimasMatriculas: any[] = [];
  atalhosRapidos: any[] = [];

  graficoEvolucao: any[] = [];
  graficoMaximo: number = 100;

  graficoFinanceiro: any[] = [];
  graficoFinMaximo: number = 100;

  isLoading: boolean = true;

  // Variáveis para o Dashboard Moderno
  hoje: Date = new Date();
  saudacao: string = '';
/*
  estatisticas = [
    { titulo: 'Total de Alunos', valor: '1.248', icon: 'school', cor: 'text-blue-500', bg: 'bg-blue-50' },
    { titulo: 'Professores Ativos', valor: '84', icon: 'supervisor_account', cor: 'text-emerald-500', bg: 'bg-emerald-50' },
    { titulo: 'Turnos', valor: '3', icon: 'schedule', cor: 'text-purple-500', bg: 'bg-purple-50' },
    { titulo: 'Turmas Activas', valor: '42', icon: 'class', cor: 'text-orange-500', bg: 'bg-orange-50' }
  ];

  ultimasMatriculas = [
    { nome: 'Ana Beatriz Silva', classe: '10ª Classe', curso: 'Ciências Físicas', data: 'Hoje, 08:30', status: 'Confirmado' },
    { nome: 'Carlos Eduardo Santos', classe: '7ª Classe', curso: 'Ensino Geral', data: 'Hoje, 09:15', status: 'Pendente' },
    { nome: 'Mariana Costa Ferreira', classe: '12ª Classe', curso: 'Ciências Biológicas', data: 'Ontem, 14:20', status: 'Confirmado' },
    { nome: 'João Pedro Alves', classe: '9ª Classe', curso: 'Ensino Geral', data: 'Ontem, 16:45', status: 'Confirmado' }
  ];

  atalhosRapidos = [
    { nome: 'Nova Matrícula', icon: 'person_add', rota: '/matricula' },
    { nome: 'Receber Pagamento', icon: 'payment', rota: '/caixa' },
    { nome: 'Lançar Notas', icon: 'grading', rota: '/notas' },
    { nome: 'Emitir Declaração', icon: 'description', rota: '/documentos' }
  ];

  // Dados para o novo Gráfico de Barras com Tailwind
  graficoEvolucao = [
    { mes: 'Jan', valor: 65 },
    { mes: 'Fev', valor: 120 },
    { mes: 'Mar', valor: 85 },
    { mes: 'Abr', valor: 45 },
    { mes: 'Mai', valor: 30 },
    { mes: 'Jun', valor: 70 },
    { mes: 'Jul', valor: 110 }
  ];
  graficoMaximo = 120; // O maior valor para calcular as percentagens das barras

  // Novo gráfico de Pagamentos x Dívidas
  graficoFinanceiro = [
    { mes: 'Jan', pago: 85, divida: 15 },
    { mes: 'Fev', pago: 90, divida: 20 },
    { mes: 'Mar', pago: 75, divida: 35 },
    { mes: 'Abr', pago: 60, divida: 50 },
    { mes: 'Mai', pago: 80, divida: 25 }
  ];
  graficoFinMaximo = 120; // Escala máxima
 */
  constructor(private publico: Publico, private dashboardService: DashboardService) {
    this.definirSaudacao();
  }

  ngOnInit(): void {
    this.publico.verificaLincenca();
    this.carregarDashboard();
  }
carregarDashboard(): void {
    this.isLoading = true;
    this.dashboardService.getResumoDashboard().subscribe({
      next: (dados: DashboardData) => {
        // Popula as variáveis com os dados reais vindos do Backend C#
        this.estatisticas = dados.estatisticas;
        this.ultimasMatriculas = dados.ultimasMatriculas;
        this.atalhosRapidos = dados.atalhosRapidos;

        this.graficoEvolucao = dados.graficoEvolucao;
        this.graficoMaximo = dados.graficoMaximo;

        this.graficoFinanceiro = dados.graficoFinanceiro;
        this.graficoFinMaximo = dados.graficoFinMaximo;

        this.isLoading = false;
      },
      error: (erro) => {
        console.error('Erro ao carregar o dashboard:', erro);
        this.isLoading = false;
      }
    });
  }
  definirSaudacao() {
    const hora = new Date().getHours();
    if (hora >= 5 && hora < 12) {
      this.saudacao = 'Bom dia';
    } else if (hora >= 12 && hora < 18) {
      this.saudacao = 'Boa tarde';
    } else {
      this.saudacao = 'Boa noite';
    }
  }

}

