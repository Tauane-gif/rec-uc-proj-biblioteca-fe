
const serverURL = `http://localhost:1285/api/livro`;


async function listarLivros() {
  
  const respostaAPI = await fetch(`${serverURL}`);

  
  if (!respostaAPI.ok) {
    
    console.error(
      "Erro na requisição: ",
      respostaAPI.status,
      await respostaAPI.text()
    );

    
    return;
  }

 
  const jsonLivros = await respostaAPI.json();

 
  return jsonLivros;
}


async function montarTabelaLivros() {
 
  const listaDeLivros = await listarLivros();

  
  const tbody = document.querySelector("tbody");
  
  tbody.innerHTML = "";

  
  listaDeLivros.forEach((livro) => {
    
    const tr = document.createElement("tr");

   
    tr.innerHTML = `
            <td>${livro.idLivro}</td>
            <td>${livro.titulo}</td>
            <td>${livro.autor}</td>
            <td>${livro.anoPublicacao}</td>
            <td>${livro.editora}</td>
            <td>${livro.isbn}</td>
            <td>${livro.quantidadeTotal}</td>
            <td>${livro.quantidadeDisponivel}</td>
            <td>${livro.valor}</td>
            <td>${livro.statusLivro}</td>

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