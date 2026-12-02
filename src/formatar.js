const formatador = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
})

export function moeda(valor) {
  return formatador.format(valor)
}
