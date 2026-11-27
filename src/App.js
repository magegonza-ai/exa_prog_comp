import React, { Component } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase/config';
import ListaRecursos from './components/ListaRecursos';
import FormularioRecurso from './components/FormularioRecurso';
import LoginAuth from './components/LoginAuth';
import insigniaColegio from './assets/insignia.png';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      usuario: null
    };
  }

  componentDidMount() {
    this.unsubscribe = onAuthStateChanged(auth, (user) => {
      this.setState({ usuario: user });
    });
  }

  componentWillUnmount() {
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  }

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

        <main className="contenido-principal container my-4">
          <LoginAuth
            usuario={this.state.usuario}
            setUsuario={(user) => this.setState({ usuario: user })}
          />
          <ListaRecursos />
          <hr className="my-4" />
          <FormularioRecurso />
        </main>

        <footer className="pie-pagina text-center py-3">
          <p>Colegio Manuel Francisco Correa - Rosario-Centro · Coordinación Académica y Recursos CRA</p>
        </footer>
      </div>
    );
  }
}

export default App;