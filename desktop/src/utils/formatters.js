import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'
export const formatCurrency = (v) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v)
export const formatDate = (d) => { try { return format(parseISO(d), 'dd/MM/yyyy', { locale: ptBR }) } catch { return d } }
