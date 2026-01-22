const TAXA_ENTREGA = 2
let taxaAtual = 0
const cardapio = [
  // 🍔 HAMBÚRGUER
  { nome: 'Linguiçinha do Tiago', preco: 8, categoria: 'hamburguer' },
  { nome: 'Gulosinho do Wilker', preco: 11, categoria: 'hamburguer' },
  { nome: 'Gostosinho do Tiago', preco: 14, categoria: 'hamburguer' },
  { nome: 'Raquetada da Rogelma', preco: 14, categoria: 'hamburguer' },
  { nome: 'Tarja Preta da Quisia', preco: 14, categoria: 'hamburguer' },

  // ➕ ADICIONAIS
  { nome: 'calabresa extra', preco: 3, categoria: 'adicional' },
  { nome: 'Bacon extra', preco: 3, categoria: 'adicional' },
  { nome: 'Ovo extra', preco: 3, categoria: 'adicional' },
  { nome: 'carne extra', preco: 7, categoria: 'adicional' },
  { nome: 'molho extra', preco: 1, categoria: 'adicional' },

  // 🍟 PETISCOS
  { nome: 'Bolinha de Queijo', preco: 10, categoria: 'petiscos' },
  { nome: 'Bolinha de Carne do Sol', preco: 14, categoria: 'petiscos' },
  { nome: 'Bolinha de Frango', preco: 12, categoria: 'petiscos' },
  { nome: 'Camarão Alho e óleo', preco: 30, categoria: 'petiscos' },
  { nome: 'Calabresa Acebolada com Batata', preco: 25, categoria: 'petiscos' },
  { nome: 'Batata Frita', preco: 12, categoria: 'petiscos' },
  { nome: 'Macaxeira frita', preco: 12, categoria: 'petiscos' },
  { nome: 'Pão de Alho', preco: 7, categoria: 'petiscos' },
  { nome: 'Caranguejo Unidade', preco: 10, categoria: 'petiscos' },
  { nome: 'Caranguejo 3 Unidades', preco: 25, categoria: 'petiscos' },

  // 🥔 GUARNIÇÕES
  { nome: 'Arroz Branco 1/2', preco: 6, categoria: 'guarnicao' },
  { nome: 'Baião a Moda 1/2', preco: 9, categoria: 'guarnicao' },
  { nome: 'Arroz Branco Completo', preco: 12, categoria: 'guarnicao' },
  { nome: 'Baião a Moda Completo', preco: 14, categoria: 'guarnicao' },

  // 🍢 ESPETOS
    { nome: 'Espeto de Cupim', preco: 8, categoria: 'espetos' },
    { nome: 'Espeto de Frango', preco: 7, categoria: 'espetos' },
    { nome: 'Espeto de Maminha', preco: 9, categoria: 'espetos' },
    { nome: 'Espeto de Queijo', preco: 10, categoria: 'espetos' },
    { nome: 'Espeto de Fraldinha', preco: 8, categoria: 'espetos' },
    { nome: 'Espeto Ovo de Codorna com Bacon', preco: 8, categoria: 'espetos' },
    { nome: 'Espeto de Coração de Galinha', preco: 6, categoria: 'espetos' },
    { nome: 'Espeto de porco', preco: 7, categoria: 'espetos' },
    { nome: 'Espeto de Picanha', preco: 10, categoria: 'espetos' },

    // 🍖 CHURRASCO
    { nome: 'Maminha Bovina 200g', preco: 20, categoria: 'churrasco' },
    { nome: 'linguiça UND', preco: 5, categoria: 'churrasco' },
    { nome: 'Bisteca 200g', preco: 12, categoria: 'churrasco' },

  // 🍺 CERVEJAS
  { nome: 'Skol 300ml', preco: 5, categoria: 'cerveja' },
  { nome: 'Budweiser 330ml', preco: 10, categoria: 'cerveja' },
  { nome: 'Heineken 330ml', preco: 12, categoria: 'cerveja' },
  { nome: 'Stella 330ml', preco: 10, categoria: 'cerveja' },
  { nome: 'Corona 473ml', preco: 12, categoria: 'cerveja' },
  { nome: 'Ici', preco: 14, categoria: 'cerveja' },
  { nome: 'Ici Cabare', preco: 14, categoria: 'cerveja' },
  { nome: 'Skol Beats Senses', preco: 14, categoria: 'cerveja' },
  { nome: 'Skol Beats Caipirinha', preco: 14, categoria: 'cerveja' },
  { nome: 'Skol Beats RedMix', preco: 14, categoria: 'cerveja' },
  { nome: 'Skol Beats Grenn', preco: 14, categoria: 'cerveja' },

    // 🍹 SUCOS (exemplo)
    { nome: 'Suco de Abacaxi com Hortelã copo', preco: 8, categoria: 'suco' },
    { nome: 'Suco de Abacaxi copo', preco: 8, categoria: 'suco' },
    { nome: 'Suco de Maracujá copo', preco: 8, categoria: 'suco' },
    { nome: 'Suco de Caja copo', preco: 8, categoria: 'suco' },
    { nome: 'Suco de graviola copo', preco: 8, categoria: 'suco' },
    { nome: 'Suco de Acerola copo', preco: 8, categoria: 'suco' },
    { nome: 'Suco de Goiaba copo', preco: 8, categoria: 'suco' },

        // 🍹 suco em jarra (exemplo)
    { nome: 'Suco de Abacaxi com Hortelã jarra', preco: 16, categoria: 'sucojarra' },
    { nome: 'Suco de Abacaxi jarra', preco: 16, categoria: 'sucojarra' },
    { nome: 'Suco de Maracujá jarra', preco: 16, categoria: 'sucojarra' },
    { nome: 'Suco de Caja jarra', preco: 16, categoria: 'sucojarra' },
    { nome: 'Suco de graviola jarra', preco: 16, categoria: 'sucojarra' },
    { nome: 'Suco de Acerola jarra', preco: 16, categoria: 'sucojarra' },
    { nome: 'Suco de Goiaba jarra', preco: 16, categoria: 'sucojarra' },

  // 🥤 REFRIGERANTES (exemplo)
  { nome: 'São Geraldo 1L', preco: 9, categoria: 'refrigerantes' },
  { nome: 'Coca-Cola 1L', preco: 9, categoria: 'refrigerantes' },
  { nome: 'Coca-Cola pet', preco: 2.50, categoria: 'refrigerantes' },
  { nome: 'Coca-Cola zero pet', preco: 2.50, categoria: 'refrigerantes' },
  { nome: 'Coca-Cola zero Lata', preco: 5, categoria: 'refrigerantes' },
  { nome: 'Coca-Cola Lata', preco: 5, categoria: 'refrigerantes' },
  { nome: 'São Geraldo lata', preco: 5, categoria: 'refrigerantes' },
  { nome: 'Guaraná zero Lata', preco: 5, categoria: 'refrigerantes' },
  { nome: 'Fanta Uva Lata', preco: 5, categoria: 'refrigerantes' },
  { nome: 'Fanta Laranja Lata', preco: 5, categoria: 'refrigerantes' },
  { nome: 'Sprite Lata', preco: 5, categoria: 'refrigerantes'},
  { nome: 'Sprite zero Lata', preco: 5, categoria: 'refrigerantes' },
  { nome: 'Água Tônica Lata', preco: 5, categoria: 'refrigerantes' },
  { nome: 'Tradição cajuína 600ml', preco: 6, categoria: 'refrigerantes' },
  { nome: 'Tradição cajuína 330ml', preco: 3, categoria: 'refrigerantes' },

    // ⚡ ENERGÉTICOS (exemplo)
    { nome: 'Red Bull lata', preco: 12, categoria: 'energeticos' },
    { nome: 'Night Power 2l', preco: 20, categoria: 'energeticos' },
    { nome: 'Monster lata', preco: 12, categoria: 'energeticos' },
    { nome: 'Monster Sugar Free lata', preco: 12, categoria: 'energeticos' },

    // 💧 ÁGUA (exemplo)
  { nome: 'Água 1,5L', preco: 2, categoria: 'bebidas' },
  { nome: 'Água Mineral 500ml', preco: 2.50, categoria: 'bebidas' },
  { nome: 'Água com Gás 500ml', preco: 3, categoria: 'bebidas' },
  { nome: 'Coco verde', preco: 5, categoria: 'bebidas' },
]
let itens = []
let total = 0

const params = new URLSearchParams(window.location.search)
const mesa = params.get('mesa')

const menu = document.getElementById('menu')

const categorias = {
  hamburguer: '🍔 Hambúrguer',
  adicional: '➕ Adicionais',
  petiscos: '🍟 Petiscos',
  guarnicao: '🥔 Guarnições',
  espetos: '🍢 Espetos',
  churrasco: '🍖 Churrasco',
  cerveja: '🍺 Cervejas',
  suco: '🍹 Sucos',
  sucojarra: '🍹 Sucos em Jarra',
  refrigerantes: '🥤 Refrigerantes',
  energeticos: '⚡ Energéticos',
  bebidas: '💧 Água'
}

for (const cat in categorias) {
  const titulo = document.createElement('h2')
  titulo.innerText = categorias[cat]
  menu.appendChild(titulo)

  cardapio
    .filter(item => item.categoria === cat)
    .forEach(item => {
      const d = document.createElement('div')
      d.className = 'item'
      d.innerText = `${item.nome} - R$ ${item.preco}`
      d.onclick = () => add(item)
      menu.appendChild(d)
    })
}
function add(i) {
  itens.push(i)
  total += i.preco

  const index = itens.length - 1

  const li = document.createElement('li')
  li.innerHTML = `
    ${i.nome} - R$ ${i.preco}
    <button onclick="remover(${index})">❌</button>
  `

  document.getElementById('lista').appendChild(li)
  document.getElementById('total').innerText = total
}
function remover(index) {
  total -= itens[index].preco
  itens.splice(index, 1)

  atualizarLista()
}
function atualizarLista() {
  const lista = document.getElementById('lista')
  lista.innerHTML = ''

  itens.forEach((i, index) => {
    const li = document.createElement('li')
    li.innerHTML = `
      ${i.nome} - R$ ${i.preco}
      <button onclick="remover(${index})">❌</button>
    `
    lista.appendChild(li)
  })

  document.getElementById('total').innerText = total
}

function verificarTipo() {
  const tipo = document.getElementById('tipo').value
  const enderecoBox = document.getElementById('enderecoBox')

  if (tipo === 'Entrega') {
    enderecoBox.style.display = 'block'
    taxaAtual = TAXA_ENTREGA
  } else {
    enderecoBox.style.display = 'none'
    taxaAtual = 0
  }

  atualizarTotal()
}

const PIX_CHAVE = '03462700308'
const PIX_NOME = 'Micael Barroso Batista'

function atualizarTotal() {
  const totalFinal = total + taxaAtual
  document.getElementById('total').innerText = totalFinal
}

function finalizar() {
const nome = document.getElementById('nome').value

const tipo = mesa ? `Mesa ${mesa}` : document.getElementById('tipo').value

  const endereco = document.getElementById('endereco')?.value || ''

  if (!nome || !tipo || itens.length === 0) {
    alert('Preencha nome, tipo e adicione itens')
    return
  }

  if (tipo === 'Entrega' && !endereco) {
    alert('Informe o endereço')
    return
  }

const totalFinal = total + taxaAtual

const pedido = {
  nome,
  tipo,
  endereco,
  itens,
  taxa: taxaAtual,
  total: totalFinal,
  pagamento: 'Pix'
}

 fetch('https://SEU_BACKEND.onrender.com/pedidos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pedido)
  })

let msg = `🍔 *NOVO PEDIDO* %0A`
msg += `👤 Cliente: ${nome}%0A`

if (mesa) {
  msg += `🪑 Mesa: ${mesa}%0A`
} else {
  msg += `📦 Entrega%0A`
}

itens.forEach(i => {
  msg += `- ${i.nome} R$ ${i.preco}%0A`
})

msg += `💰 Total: R$ ${total}`

  msg += `%0A🍔 Itens:%0A`
  itens.forEach(i => {
    msg += `- ${i.nome} R$${i.preco}%0A`
  })

  msg += `%0A💰 Total: R$ ${totalFinal}%0A`
  msg += `%0A💸 *Pagamento via Pix*%0A`
  msg += `🔑 Chave: ${PIX_CHAVE}%0A`
  msg += `👤 ${PIX_NOME}`

  window.open(`https://wa.me/558599997239=${msg}`)
}