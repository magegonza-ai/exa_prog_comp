import React, { Component } from 'react';
import ListaRecursos from './components/ListaRecursos';
import FormularioRecurso from './components/FormularioRecurso';
import insigniaColegio from './assets/insignia.png';
import './App.css';


class App extends Component {
  render() {
    return (
      <div className="app-wrapper">
        <header className="encabezado-institucional">
          <div className="encabezado-contenido">
            <img
              src={insigniaColegio}
              alt="Insignia Colegio Manuel Francisco Correa"
              className="logo-colegio"
            />
            <div className="encabezado-textos">
              <h1>Colegio Manuel Francisco Correa</h1>
              <p>Rosario-Centro · Sistema de Solicitud de Recursos Pedagógicos</p>
            </div>
          </div>
        </header>

        <main className="contenido-principal">
          <ListaRecursos />
          <hr style={{ margin: '30px 0' }} />
          <FormularioRecurso />
        </main>

        <footer className="pie-pagina">
          <p>Colegio Manuel Francisco Correa - Rosario-Centro · Coordinación Académica y Recursos CRA</p>
        </footer>
      </div>
    );
  }
}

export default App;