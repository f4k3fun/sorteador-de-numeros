const join = document.getElementById("sortear");
const form = document.getElementById("form");
const results = document.getElementById("results");
const inputTotals = document.getElementById("inputTotals");
const tryAgain = document.querySelector("#again");



// Pegando lista de resultados.
const listResults = document.querySelector(".contain-results");

// Input min.
const inputIn = document.getElementById("inputIn");
const inputOut = document.getElementById("inputOut");

const inputs = [inputTotals, inputIn, inputOut];



//Tratando inputs de numberos
for(let input of inputs){
  input.addEventListener("input", (e) => {
    const convert = String(e.target.value);
    const regex = /\D+/g;
    const number = convert.replace(regex,"");

    e.target.value = Number(number);

  })

}



// Evento de click para sortear os numeros.
join.addEventListener("click", (e) => {
  // console.log("Passou aqui");
  

  if (Number(inputIn.value) >= Number(inputOut.value)) {
    return alert("O valor digitado no valor minimo e maior que o valor maximo, Por favor digite novamente");
  
  }

  for (let input of inputs) {


    if(input.value == ""){
      return alert("Preenchar todos os campos para iniciar o sorteio");
    }
  }

    showResults();
    createResults(inputTotals.value);


 
});

function createResults(value){

  
  for(i = 0; i < value; i++){


    const result = {
      id: new Date().getTime(),
      number: i,
      value: convertResult(inputIn.value, inputOut.value),
    }

    createResult(result);
   
  }

 
}

//Exibindo resultado.
function showResults(){
  //Escondendo inputs.
  form.style.display = "none";

  //Mostrando resultado.
  results.style.setProperty("display", "grid");
;
}


// Sorteando novamente.
tryAgain.addEventListener("click", ()=>{
  //Mostrando inputs.
  form.style.display = "initial";

  //Escondendo resultado.
  results.style.setProperty("display", "none");


  listResults.innerHTML = "";

  // Resantando valor dos inputs
  resetInputs();

});


function resetInputs(){
  for (let input of inputs) {
    input.value = "";
  }

  inputTotals.value = 1;
  
}
  
// Estamos sorteando um numero.
function convertResult(min, max) {

  minimo = Number(min);

  maximo = Number(max);

  return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo
}



// Etamos renderiazando na tela.
function createResult(result){

  try{

  

  // console.log(result.number)


  //criando container de resultado;
  const containResult = document.createElement("div");
  containResult.classList.add("result");
  containResult.classList.add("active");
  const number = document.createElement("span");


  containResult.style.setProperty("--delay", result.number * 2 + "s");
  number.textContent = result.value;

  containResult.append(number)

  listResults.append(containResult);

  } catch (e) {
    console.log("Erro registrado " + e + " Tente novamente")
    alert("Erro registrado " + e + " Tente novamente")
  }
}