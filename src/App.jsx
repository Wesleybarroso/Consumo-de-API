import { useEffect, useState } from "react";
import axios from "axios";


function App() {
 // Inicializa um estado que começa vazio e pode ser atualizado
  const [info, setInfo] = useState ([])
// async: Indica que a função vai esperar a resposta de API chegar sem bloquear o restante do site
  const pegarDados = async () => { 



    const dados = await axios.get("https://fakestoreapi.com/products")
    setInfo (dados.data)

  }
  

  useEffect (() => {
    pegarDados()

  }, [])


  


  return (
    <>
      <h1>API</h1>
      <h2>Application Programming Interface - Interface de Programação de Aplicativos </h2>
      
      <section>
        {info.map ((item) => (
          <article key={item.id}>
            <img src ={item.image} alt='' />
          </article>
        ))
        
        }
      </section>
    </>
  );
}


export default App;
