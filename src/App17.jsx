import { useState } from 'react'
import './App.css'

function TabelaSimples({ dados }) {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>Item</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{dados[0]}</td>
        </tr>
        <tr>
          <td>{dados[1]}</td>
        </tr>
        <tr>
          <td>{dados[2]}</td>
        </tr>
      </tbody>
    </table>
  );
}

function App17() {
  const lista = ["Maçã", "Banana", "Laranja"];

  return <TabelaSimples dados={lista} />;
}

export default App17