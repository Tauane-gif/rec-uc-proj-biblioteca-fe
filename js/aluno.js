
const serverURL = `http://localhost:1285/api/aluno`;


async function listarAlunos() {
  
  const respostaAPI = await fetch(`${serverURL}`);

  
  if (!respostaAPI.ok) {
    
    console.error(
      "Erro na requisição: ",
      respostaAPI.status,
      await respostaAPI.text()
    );

    
    return;
  }

  
  const jsonAlunos = await respostaAPI.json();


  return jsonAlunos;
}


async function montarTabelaAlunos() {
  
  const listaDeAlunos = await listarAlunos();

  
  const tbody = document.querySelector("tbody");
 
  tbody.innerHTML = "";

  
  listaDeAlunos.forEach((aluno) => {
    
    const tr = document.createElement("tr");

    
    tr.innerHTML = `
            <td>${aluno.idAluno}</td>
            <td>${aluno.nome}</td>
            <td>${aluno.sobrenome}</td>
            <td>${aluno.ra}</td>
            <td>${new Date(aluno.dataNascimento).toLocaleDateString()}</td>
            <td>${aluno.email}</td>
            <td>${aluno.endereço}</td>
            <td>${aluno.celular}</td>
    
            <td>
                <img src='/assets/icondelete.png.' alt='Deletar' class='btn-delete'/>
                <img src='/assets/iconeditar.png' alt='Editar' class='btn-editar'/>
            </td>
        `;

    tbody.appendChild(tr);
    //botão de deletar
const btnDelete = tr.querySelector(".btn-delete");
btnDelete.addEventListener("click", function () {
  alert("Deletar");
});

// botão de editar
const btnEdit = tr.querySelector(".btn-edit");
btnEdit.addEventListener("click", function () {
  alert("Editar");
});
  });
}

