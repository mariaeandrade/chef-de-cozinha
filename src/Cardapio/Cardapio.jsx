import { useState, useEffect } from 'react';
import styles from './Cardapio.module.css'; 

function Cardapio() {
  const [pratos, setPratos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const buscarPratos = async () => {
      try {
        const resposta = await fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert');
        const dados = await respuesta.json();
        
        setPratos(dados.meals || []);
      } catch (erro) {
        console.error("Erro ao buscar os dados da API:", erro);
      } finally {
        setCarregando(false);
      }
    };

    buscarPratos();
  }, []);

  if (carregando) {
    return (
      <div className={styles.loading}>
        <h2>Carregando sobremesas deliciosas...</h2>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1>Menu de Sobremesas</h1>
      
      <div className={styles.grid}>
        {pratos.map(item => (
          <div key={item.idMeal} className={styles.card}>
            <img src={item.strMealThumb} alt={item.strMeal} />
            <h3>{item.strMeal}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cardapio;