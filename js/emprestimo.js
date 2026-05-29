
const serverURL = `http://localhost:1285/api/emprestimo`;


async function listarEmprestimos() {
 
  const respostaAPI = await fetch(`${serverURL}`);

  
  if (!respostaAPI.ok) {
    
    console.error(
      "Erro na requisição: ",
      respostaAPI.status,
      await respostaAPI.text()
    );

    
    return;
  }

  
  const jsonEmprestimos = await respostaAPI.json();

 
  return jsonEmprestimos;
}


async function montarTabelaEmprestimos() {
  
  const listaDeEmprestimos = await listarEmprestimos();

 
  const tbody = document.querySelector("tbody");
  
  tbody.innerHTML = "";

  
  listaDeEmprestimos.forEach((emprestimo) => {
   
    const tr = document.createElement("tr");

    
    tr.innerHTML = `
            <td>${emprestimo.idEmprestimo}</td>
            <td>${emprestimo.idLivro}</td>
            <td>${emprestimo.idAluno}</td>
            <td>${emprestimo.statusEmprestimo}</td>
            <td>${new Date(emprestimo.dataEmprestimo).toLocaleDateString()}</td>
            <td>${new Date(emprestimo.dataDevolucao).toLocaleDateString()}</td>
            

            <td>
                <img src='/assets/icondelete.png.' alt='Deletar' class='btn-delete'/>
                <img src='/assets/iconeditar.png' alt='Editar' class='btn-editar'/>
            </td>
        `;

   
    tbody.appendChild(tr);

    
    tr.querySelector(".btn-delete").addEventListener("click", () =>
      alert("Deletar")
    );
    
    tr.querySelector(".btn-edit").addEventListener("click", () =>
      alert("Editar")
    );
  });
}