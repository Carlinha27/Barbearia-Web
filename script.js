const barbearia = {
  cortes: [
    { id: 1, tipo: "Militar", valor: 20 },
    { id: 2, tipo: "Samurai", valor: 35 },
    { id: 3, tipo: "Pompadour", valor: 20 },
    { id: 4, tipo: "Moicano", valor: 10 },
    { id: 5, tipo: "Razor part", valor: 5 },
  ],

  barbas: [
    { id: 1, tipo: "Capitão Jack", valor: 20 },
    { id: 2, tipo: "Van Dyke", valor: 20 },
    { id: 3, tipo: "Barba Média", valor: 20 },
    { id: 4, tipo: "Barba Baixa", valor: 20 },
    { id: 5, tipo: "Barba Zero", valor: 15 },
  ],
  estaAberto: true,
};

function buscaCortePorId(id) {
  let corte = barbearia.cortes;
  for (i = 0; i < corte.length; i++) {
    if (corte[i].id === id) {
      return corte[i];
    }
  }
  return "Corte não encontrado";
}
//console.log(buscaCortePorId(4));

function buscaBarbaPorId(id) {
  let barba = barbearia.barbas;
  for (i = 0; i < barba.length; i++) {
    if (barba[i].id === id) {
      return barba[i];
    }
  }
  return "Barba  não encontrada";
}
//console.log(buscaBarbaPorId(4));

function verificaStatusBarbearia() {
  if (barbearia.estaAberto) {
    return "Estamos abertos";
  }
  return "Estamos fechados";
}
//console.log(verificaStatusBarbearia());

function retornaTodosCortes() {
  let listaDeCortes = barbearia.cortes;
  return listaDeCortes;
}
//console.log(retornaTodosCortes());

function retornaTodasBarbas() {
  let listaDeBarbas = barbearia.barbas;
  return listaDeBarbas;
}
//console.log(retornaTodasBarbas());

function criaPedido(nomeCliente, corteId, barbaId) {
  let barbaEscolhida = buscaBarbaPorId(barbaId);
  let corteEscolhido = buscaCortePorId(corteId);

  let pedido = {
    nome: nomeCliente,
    pedidoCorte: corteEscolhido.tipo,
    pedidoCortePreco: corteEscolhido.valor,
    pedidoBarba: barbaEscolhida.tipo,
    pedidoBarbaPreco: barbaEscolhida.valor,
  };
  return pedido;
}
console.log(criaPedido("Carla", 4, 3));

function atualizarServico(lista, id, valor, tipo) {
  let listaNova = { id: id, tipo: tipo, valor: valor };
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].id === id) {
      lista[i] = listaNova;
    }
  }
  return lista;
}
console.log(atualizarServico(barbearia.barbas, 5, 10, "Sem barba"));

function calculaTotal(pedido) {
  let valorTotal = pedido.pedidoCortePreco + pedido.pedidoBarbaPreco;
  return valorTotal;
}
console.log(calculaTotal(criaPedido("Mirelly", 1, 1)));
