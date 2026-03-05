const ul = document.querySelector("ul")
const toggle = document.querySelector(".mensagem")
const close = document.querySelector(".close")

function newItem(mensagem) {
  const newLi = document.createElement("li")
  const newInput = document.createElement("input")
  const newSpan = document.createElement("span")
  const newButton = document.createElement("button")
  const newImg = document.createElement("img")
  const label = document.createElement("label")

newLi.classList.add("item")
newInput.type = "checkbox"
newSpan.textContent = mensagem
newImg.src = "assets/lixeira.svg"

newLi.append(label, newButton)
label.append(newInput, newSpan)

newButton.append(newImg)
newButton.type = "button"
newButton.setAttribute("aria-label", `Remover item: ${mensagem}`)//para ser falado por leitores de tela
label.classList.add("item-label")

ul.prepend(newLi)//linha a qual de fato é adicionado um novo item na lista

// remover item ao clicar na lixeira
  newButton.addEventListener("click", () => {
    newLi.remove()//vai remover a LI toda criada pela função newSpan.
    toggle.classList.remove("toggle")
    setTimeout(() => {
    toggle.classList.add("toggle")
      
    }, 3000);
  })

  newInput.onchange = () => {
  if (newInput.checked) {
    newSpan.classList.add("riscado")//newSpan foi criado aqui dentro desse escopo, nao ta sendo chamado com queryselector, ela é criada de forma única a cada vez que é chamada pela função newItem para criar um novo elemento.
    console.log("Item concluído")
  } else {
    newSpan.classList.remove("riscado")
    console.log("Item desmarcado")
  }
}
  
}

newItem("Comprar pão")
newItem("Tomate")
newItem("Salsicha")

const form = document.querySelector("form")
const inputAdd = document.querySelector("#item")
const clear = document.querySelector("#clear")


//criar um novo item
form.onsubmit = (e) => {
  e.preventDefault()
  inputAdd.value = inputAdd.value.trim()
  if (!inputAdd.value)return
  newItem(inputAdd.value)
  inputAdd.value = ""
}

// botão reset
clear.onclick = () => {
  ul.innerHTML = ""
  newItem("Comprar pão")
  newItem("Tomate")
  newItem("Salsicha")
}

// alerta de item excluído
close.onclick = () => {
    toggle.classList.add("toggle")
}

