import React, { Component } from 'react';

class TarjetaRecurso extends Component {
  render() {
    // Desestructuracion de props recibidas desde el componente Padre
    const { recurso, onAgregar } = this.props;

    return (
      <div className="tarjeta-recurso">
        <div className="tarjeta-cabecera">
          <span className="etiqueta-categoria">{recurso.categoria}</span>
          <span className="stock-disponible">Stock: {recurso.stock}</span>
        </div>

        <h3 className="tarjeta-titulo">{recurso.nombre}</h3>
        <p className="tarjeta-descripcion">{recurso.descripcion}</p>
        <p className="tarjeta-ubicacion">
          <strong>Ubicación:</strong> {recurso.ubicacion}
        </p>

        {/* Comunicacion Hijo -> Padre mediante callback en el evento onClick */}
        <button
          type="button"
          className="btn-solicitar"
          disabled={recurso.stock === 0}
          onClick={() => onAgregar(recurso)}
        >
          {recurso.stock > 0 ? 'Agregar a la solicitud' : 'Sin disponibilidad'}
        </button>
      </div>
    );
  }
}

export default TarjetaRecurso;