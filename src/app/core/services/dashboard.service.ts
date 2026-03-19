import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment'; // certifique-se que o caminho está correto

// Interfaces para tipar o retorno (opcional, mas recomendado)
export interface DashboardData {
  estatisticas: any[];
  ultimasMatriculas: any[];
  atalhosRapidos: any[];
  graficoEvolucao: any[];
  graficoMaximo: number;
  graficoFinanceiro: any[];
  graficoFinMaximo: number;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  // Ajuste a URL base de acordo com a sua configuração (ex: http://localhost:5000/api)
  private apiUrl = `${environment.API_URL_BASE}/api/Dashboard/resumo`;

  constructor(private http: HttpClient) { }

  getResumoDashboard(): Observable<DashboardData> {
    return this.http.get<DashboardData>(this.apiUrl);
  }
}
