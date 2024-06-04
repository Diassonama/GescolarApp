import { Injectable } from '@angular/core';
import { ApiService } from './api/api.service';

@Injectable({
  providedIn: 'root'
})
export class EmpresaService {

  constructor(private api: ApiService) { }

  loadAll(params: any){
    return this.api.get('/Empresa', params);
    // return this.api.get('/employeeCards.json', params);
  }

  create(formContent: any){
    return this.api.post('/Empresa', formContent);
  }

  update(id:any, formContent: any){
    return this.api.update('/Empresa', id, formContent);
  }

  loadById(id: any) {
    return this.api.get(`/Empresa/${id}`);
  }
}
