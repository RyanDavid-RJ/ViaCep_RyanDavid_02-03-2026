document.getElementById("btnBuscar").addEventListener("click", buscarCep);
document.getElementById("btnLimpar").addEventListener("click", limparCampos);

function buscarCep() {
  const cep = document.getElementById("cepInput").value.replace(/\D/g, ""); //<= Somente números
  const resultadoDiv = document.getElementById("resultado");

  if (cep !== "" && cep.length === 8) {
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
      .then((response) => response.json())
      .then((data) => {
        if (!data.erro) {
          resultadoDiv.innerHTML = `
                        <div class="resultado-item"><strong>CEP:</strong> ${data.cep}</div>
                        <div class="resultado-item"><strong>Logradouro:</strong> ${data.logradouro}</div>
                        <div class="resultado-item"><strong>Bairro:</strong> ${data.bairro}</div>
                        <div class="resultado-item"><strong>Cidade:</strong> ${data.localidade}</div>
                        <div class="resultado-item"><strong>Estado:</strong> ${data.uf}</div>
                    `;
        } else {
          resultadoDiv.innerHTML =
            "<span style='color: red;'>CEP não encontrado.</span>";
        }
      })
      .catch((error) => {
        resultadoDiv.innerHTML =
          "<span style='color: red;'>Erro ao consultar a API.</span>";
        console.error("Erro:", error);
      });
  } else {
    alert("Por favor, digite um CEP válido com 8 dígitos.");
  }
}

function limparCampos() {
  document.getElementById("cepInput").value = "";
  document.getElementById("resultado").innerHTML = "";
}
