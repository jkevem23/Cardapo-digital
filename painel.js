function abrirCaixa() {
  const valor = document.getElementById('valorAbertura').value

  fetch('https://SEU_BACKEND.onrender.com/caixa/abrir', {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ abertura: Number(valor) })
  })
  .then(() => {
    document.getElementById('infoCaixa').innerText =
      `✅ Caixa aberto com R$ ${valor}`
  })
}

function fecharCaixa() {
  fetch('https://SEU_BACKEND.onrender.com/caixa/fechar', {
    method: 'POST'
  })
  .then(r => r.json())
  .then(d => {
    document.getElementById('infoCaixa').innerText =
      `🔒 Caixa fechado
       Abertura: R$ ${d.abertura}
       Vendas: R$ ${d.vendas}
       Fechamento: R$ ${d.fechamento}`
  })
}