export interface TipoAluno
{
    IdTipoAluno: number;
    TipoAluno1: string;

}

export interface Meses{
    IdMes: number,
    Mes: string
  }

export interface SituacaoMatricula{
    IdSituacaoMatricula: number,
    SituacaoMatricula: string
  }

export interface AnoLectivoActual{
    Codigo: number,
    Descricao: string
  }

export interface Parametros
{
    Codigo: number;
    Juro: number;
    Multa: number;
    Vencto: number;
    MultaM: number;
    Desconto: number;
    JuroMulta: number;
    Atl: number;
    Parcela: number;
    PgtoNormal: number;
    PgtoPropOutro: number;
    TipoMulta: string;
    TipoRecibo: string;
    Director: string;
    Taxa: number;
    Regime: string;
    SistemaContabilistico: string;
    DataInicio: Date;
    DataFim: Date;
    Estabelecimento: string;
    Isencao: string;
    DirectorPedagogico: string;
    TituloDirector: string;
    TituloDirectorPedagogico: string;
    TituloDirectorTurmas: string;
    TituloCoordenadorCurso: string;
    TituloMac: string;
    TituloNpp: string;
    TituloNpt: string;
    TituloMdf: string;
    TituloMediaFinal: string;

}

export interface TipoPagamento{
  IdTipoPagamento: string;
  TipoPagamento1: string;
}

export interface CaixaPesquisa{
  DataInicio: string;
  DataFim: string;
}

export interface ReportPesquisa{
  DataInicio: string;
  DataFim: string;
  AnoLectivo: string;
}
export interface CaixaServico{
  DataInicio: string;
  DataFim: string;
  Tipo: string;
}

export interface ListaNominal{
  Ano: number;
  Turma: number;
}

export interface Banco{
  IdBanco: number;
  Banco1: string;
  Sigla: string;
  Situacao: string;
}

export interface Menu{
  IdMenu: number;
  PreIcon: string;
  PostIcon: string;
  Nome: string;
  Path: string;
  MenuItems: any;
}

export interface TipoRecibo{
  Codigo: number;
  Descricao: string;
  Rpt: string;
}

export interface ResumoMensal{
  Ano: string;
  Mes: number;
}

export interface AlunoConfirmados{
  Ano: number;
  Tipo: number;
}

export interface Pagination {
  itemsPerPage?: number;
  page: number;
  filter: string;
  anoLectivo: number;
  totalRegistos?: number;
  totalPaginas?: number;
}

export interface Mensalidade{
   IdMensalidade: number;
    IdMatricula: string;
    ValorApagar: 4500,
    DataVencimento: string;
    Situacao: string;
    DiasAtrazado: number;
    Juros: number;
    Mora: number;
    Multa: number;
    Datalanc: string;
    CodIva: number;
    TaxaIva: number;
    TotalIva: number;
    ContaCaixa: any;
    Matricula: any;
    Mes: any;
    MovimentosCaixas:any;

}
export interface DemostrativoMensal{
  Ano: string;
  IdTurma: number;
  Conta: string;
  Tipo: string;
}

export interface Pagamentos{
        IdMensalidade: number;
        DataPagamento: Date;
        Desconto: number;
        Multa: number;
        IdTipoPagamento: string;
        TipoMovimento: string;
        Valor: number;
        Quantidade: number;
        Serie: number;
        Banco: number;
        Borderoux: string;
        Situacao: string;
        DiasAtrazado: number;
        Juros: number;
        Mora: number;
}

export interface Bairro  {
  IdBairro: number;
  Bairro1: string;
}

export interface Matricula{
    IdMatricula: string;
    Anolectivo: string;
    NumAlunoTurma: string;
    DataMatricula: Date;
    NumParcelas: number;
    PrimeiroMes: string;
    Aluno: any;
    SituacaoMatricula: any;
    TipoAluno: any;
    Turma: any;
}

export interface Turma {
  IdTurma: number;
  Turma1: string;
  Ano: string;
  Sala: string;
  NumMaximoAluno: number;
  Turno: number;
  Ordem: number;
  ValorMatricula: number;
  ValorReconfirmacao: number;
  ValorPropina: number;
  Classe: any;
  NivelEnsino: any;
  ClasseDisciplina: any;
  Coordenador: number;
}

export interface Classe
{
  IdClasse: number;
  IdNivelEnsino: number;
  Classe: string;
  IdCurso: number;
  Curso: any;
  ClasseDisciplinas:any;
  NivelEnsino: any;
  CodigoLingua: any;
  CodigoOpcao: any;
}


export interface Turno
{
  codigo: number;
  descricao: string;
}
export interface TipoFactura
{
  codigo: number;
  descricao: string;
}
export interface TipoMulta
{
  codigo: number;
  descricao: string;
}
export interface TipoEstabelecimento
{
  codigo: number;
  descricao: string;
}

export interface Curso
{
  IdCurso: number;
  Curso1: string;
  Coordenador: string;
}


export interface DadosPessoais
{
  Func: number;
  Nome: string;
  Pai: string;
  Mae: string;
  DataNascimento:Date;
  Sexo: number;
  EstadoCivil: number;
  Pais: number;
  Provincia: number;
  Municipio: number;
  NumContribuinte: string;
  Naturalidade: string;
  NumSegSocial: string;
  Turmas: any;
}

export interface Disciplina
 {
    IdDisciplina: number;
    Disciplina1: string;
    Sigla: string;
    Carga: string;
    AlunoNota: any;
    ClasseDisciplinas: any;
  }

  export interface ClasseLingua
    {
    CodigoLingua: number;
    DescricaoLingua: string;
    }
  export interface ClasseOpcao
    {
    CodigoOpcao: number;
    DescricaoOpcao: string;
    }

    export interface NivelAcademico
    {
    IdNivelAcademico: number;
    NivelAcademico1: string;
    }

    export interface NivelEnsino{
        IdNivelEnsino: number;
        NivelEnsino: string;
    }

    export interface TaxType{
      TaxType1: string;
      Descricao: string;
      TaxTableId: number;
    }

    export interface TaxAccountingBasis{
      TaxAccountingBasis1: string;
      AccountingDescription: string;
    }

    export interface TaxExemptionReason{
      TaxExemptionCode: string;
      TaxCode: string;
      TaxExemptionReason1: string;
    }

    export interface TaxTableEntry{
      filter(arg0: (c: any) => boolean): any;
      PrimaryKey: number;
      TaxType: string;
      TaxCountryRegion: string;
      TaxCode: string;
      Description: string;
      TaxExpirationDate: Date;
      TaxPercentage: number;
      TaxAmount: number;
      FkTaxTable: number;
      TaxExemptionReasons: any;
    }


    export interface SerialSistema
      {
        contador: number;
        Prazo: number;
      }
      export interface Perfil
      {
        NivelCodigo: number;
        NivelDescricao: string;
      }
    export interface ClasseDisciplina{

    IdClasseDisciplina: number;
    Anolectivo: string;
    Ordem: number;
    Classe: any;
    Disciplina: any;
    curso:any;
    ClasseDisciplinas: any;
  }

  export interface ContaCaixa{
    IdContaCaixa: string;
    Conta: string;
    Valor: number;
    TipoConta: string;
    CalcMulta: string;
    Grupo: string;
    CalcStock:number;
    Parcela: number;
    TipoProduto: string;
    Imposto: number;
    MotivoIsencao: string;
    PrecoCIVA: number;
    MasterFiles_Id: number;
    Motivo:any;
  }

  export interface TipoProduto{
    ProductTypeCode: string;
    ProductTypeDescrition: string;
  }

  export interface GrupoCxa{
    codigo: string;
    descricao: string;
    registro: number;

  }
  export class Pagamentos {

    IdReferencia: number;
    IdContracto: number;
    DataRegisto: Date;
    DataExpiracao: Date;
    EstadoPagamento: string;
    Valor: number;
    datapagamento: Date;

}

export class MovimentosCaixa {
  totalEntradas: number;
  totalSaidas: number;
  saldoDia: number;
  totalAlunos: number;
  saldoMes: number;
  totalTurmas: number;
  totalDisciplinas: number;
  totalProfessores: number;
  Movimento?: Mensalidade[];
//SolicitacaoCartoes?:CardRequest[];
}

export class ResumoGeral {
    Hoje: number;
    Ontem: number;
    MesActual: number;
    MesAnterior: number;
}

export class BalancoAnual {
    Janeiro: Number;
    Fevereiro: number;
    Marco:  number;
    Abril: number;
    Maio: number;
    Junho: number;
    Julho: number;
    Agosto: number;
    Setembro: number;
    Outubro: number;
    Novembro: number;
    Dezembro: number;
    TOTAL: number;
}

