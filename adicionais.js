import { adicionais } from "./adicionais.js";
const cardapio = [
  {nome:'Linguiçinha do Tiago',preco:8},
  {nome:'Gulosinho do Wilker',preco:11},
    {nome:'Gostosinho do Tiago',preco:14},
    {nome:'Raquetada da Rogelma',preco:14},
    {nome:'Tarja Preta da Quisia',preco:14},
].concat(adicionais);
let itens=[], total=0
const menu=document.getElementById('menu')
cardapio.forEach(i=>{
  const d=document.createElement('div')
  d.className='item'
    d.innerText=`${i.nome} - R$ ${i.preco}`
    d.onclick=()=>add(i)
    menu.appendChild(d)
}
)

function add(i){
  itens.push(i)
  total+=i.preco
  const li=document.createElement('li')
  li.innerText=`${i.nome} - R$ ${i.preco}`
  document.getElementById('lista').appendChild(li)
  document.getElementById('total').innerText=total
}
function finalizar(){
  const pedido={
    nome:document.getElementById('nome').value,
    tipo:document.getElementById('tipo').value,
    itens,total
  }
    fetch('http://localhost:3000/pedidos',{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify(pedido)
  })
    let msg=`Pedido ${pedido.nome}%0A${pedido.tipo}%0A`
    itens.forEach(i=>msg+=`- ${i.nome} R$${i.preco}%0A`)
    msg+=`Total R$ ${total}`
    window.open(`https://wa.me/5599999999999?text=${msg}`)
}

export { add, finalizar };