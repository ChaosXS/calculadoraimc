import { useState } from 'react'

function App() {
  // Estados para os campos do formulário (Requisito 1)
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcularIMC = (e) => {
    e.preventDefault();
    
    // Lógica para o cálculo (Requisito 2)
    const altMetros = altura / 100;
    const imc = (peso / (altMetros * altMetros)).toFixed(2);
    
    // Lógica para a classificação (Requisito 3)
    let classificacao = '';
    if (imc < 18.5) classificacao = 'Abaixo do peso';
    else if (imc < 24.9) classificacao = 'Peso normal';
    else if (imc < 29.9) classificacao = 'Sobrepeso';
    else if (imc < 34.9) classificacao = 'Obesidade Grau I';
    else if (imc < 39.9) classificacao = 'Obesidade Grau II';
    else classificacao = 'Obesidade Grau III';

    setResultado({ valor: imc, status: classificacao });
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px' }}>
      <h1>Calculadora de IMC</h1>
      
      {/* Requisito 1: Formulário com altura e peso */}
      <form onSubmit={calcularIMC}>
        <div>
          <label>Altura (cm): </label>
          <input type="number" value={altura} onChange={e => setAltura(e.target.value)} required />
        </div>
        <div style={{ marginTop: '10px' }}>
          <label>Peso (kg): </label>
          <input type="number" value={peso} onChange={e => setPeso(e.target.value)} required />
        </div>
        <button type="submit" style={{ marginTop: '10px' }}>Calcular IMC</button>
      </form>

      {/* Requisito 3: Retorno do IMC e classificação na tela */}
      {resultado && (
        <div style={{ marginTop: '20px', borderTop: '1px solid #ccc' }}>
          <p>Seu IMC: <strong>{resultado.valor}</strong></p>
          <p>Classificação: <strong>{resultado.status}</strong></p>
        </div>
      )}
    </div>
  );
}

export default App;