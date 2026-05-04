// lib/dados.ts

export type ProdutoId = 'bolo' | 'pudim';
export type Massa = 'Branca' | 'Chocolate';
export type TamanhoBoloId = 'P' | 'M' | 'G';
export type TamanhoPudimId = 'P' | 'M' | 'G';

export interface TamanhoBolo {
  id: TamanhoBoloId;
  nome: string;
  pessoas: string;
  preco: number;
}

export interface TamanhoPudim {
  id: TamanhoPudimId;
  nome: string;
  preco: number;
}

export interface Recheio {
  id: string;
  nome: string;
  especial: boolean;
  adicional: number;
}

export const PRODUTOS = [
  { id: 'bolo' as ProdutoId, nome: 'Bolo', descricao: 'Personalizado por etapas' },
  { id: 'pudim' as ProdutoId, nome: 'Pudim', descricao: 'Escolha o tamanho e pronto' },
];

export const MASSAS: Massa[] = ['Branca', 'Chocolate'];

export const TAMANHOS_BOLO: TamanhoBolo[] = [
  { id: 'P', nome: 'Pequeno', pessoas: 'até 10 pessoas', preco: 80 },
  { id: 'M', nome: 'Médio', pessoas: 'até 20 pessoas', preco: 140 },
  { id: 'G', nome: 'Grande', pessoas: 'até 30 pessoas', preco: 175 },
];

export const TAMANHOS_PUDIM: TamanhoPudim[] = [
  { id: 'P', nome: 'Pequeno', preco: 30 },
  { id: 'M', nome: 'Médio', preco: 40 },
  { id: 'G', nome: 'Grande', preco: 50 },
];

export const RECHEIOS_TRADICIONAIS: Recheio[] = [
  { id: 'brigadeiro', nome: 'Brigadeiro', especial: false, adicional: 0 },
  { id: 'ninho', nome: 'Ninho', especial: false, adicional: 0 },
  { id: 'doce_leite', nome: 'Doce de leite', especial: false, adicional: 0 },
  { id: 'beijinho', nome: 'Beijinho', especial: false, adicional: 0 },
  { id: 'maracuja', nome: 'Maracujá', especial: false, adicional: 0 },
];

export const RECHEIOS_ESPECIAIS: Recheio[] = [
  { id: 'ninho_morango', nome: 'Ninho com morango', especial: true, adicional: 10 },
  { id: 'brig_morango', nome: 'Brigadeiro com morango', especial: true, adicional: 10 },
  { id: 'dl_morango', nome: 'Doce de leite com morango', especial: true, adicional: 10 },
  { id: 'chantilly_morango', nome: 'Chantilly com morango', especial: true, adicional: 10 },
  { id: 'abacaxi_coco', nome: 'Abacaxi com coco', especial: true, adicional: 10 },
  { id: 'creme_abacaxi', nome: 'Creme com abacaxi', especial: true, adicional: 10 },
];

export const TODOS_RECHEIOS: Recheio[] = [
  ...RECHEIOS_TRADICIONAIS,
  ...RECHEIOS_ESPECIAIS,
];

export const ADICIONAL_DOIS_RECHEIOS = 25;

export const WHATSAPP_NUMERO = '5562985700709'; // Substitua pelo número real da Jessik
