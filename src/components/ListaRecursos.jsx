import React, { Component } from 'react';
import TarjetaRecurso from './TarjetaRecurso';

class ListaRecursos extends Component {
  constructor(props) {
    super(props);

    // Estado inicial con el catalogo del Colegio Manuel Francisco Correa y la canasta vacia
    this.state = {
      recursos: [
        {
          id: 'REC-01',
          nombre: 'Proyector Multimedia Epson X49',
          categoria: 'Audiovisual',
          descripcion: 'Proyector portátil HDMI/VGA con control remoto y cable de poder.',
          ubicacion: 'Coordinación Académica - Piso 1',
          stock: 4
        },
        {
          id: 'REC-02',
          nombre: 'Maleta Laboratorio de Ciencias Básicas',
          categoria: 'Ciencias',
          descripcion: 'Kit con microscopio óptico, portaobjetos y probetas graduadas.',
          ubicacion: 'Laboratorio de Ciencias',
          stock: 2
        },
        {
          id: 'REC-03',
          nombre: 'Set de 15 Tablets Educativas Lenovo',
          categoria: 'Tecnología',
          descripcion: 'Carro cargador con 15 tablets configuradas con software educativo.',
          ubicacion: 'Sala de Enlaces / Informática',
          stock: 3
        },
        {
          id: 'REC-04',
          nombre: 'Parlante Amplificado con Micrófono',
          categoria: 'Audiovisual',
          descripcion: 'Equipo de sonido portátil para actos cívicos o actividades en patio.',
          ubicacion: 'Inspectoría General',
          stock: 2
        },
        {
          id: 'REC-05',
          nombre: 'Set Geometría y Cuerpos Volumétricos',
          categoria: 'Matemática',
          descripcion: 'Material concreto en acrílico para enseñanza de geometría en aula.',
          ubicacion: 'Biblioteca CRA',
          stock: 5
        },
        {
          id: 'REC-06',
          nombre: 'Colección Atlas Histórico de Chile',
          categoria: 'Biblioteca CRA',
          descripcion: 'Pack de 10 ejemplares para trabajo grupal en Historia y Geografía.',
          ubicacion: 'Biblioteca CRA',
          stock: 6
        }
      ],
      canasta: []
    };

    // Enlace del contexto this para los metodos manejadores
    this.agregarRecurso = this.agregarRecurso.bind(this);
    this.quitarRecurso = this.quitarRecurso.bind(this);
    this.vaciarCanasta = this.vaciarCanasta.bind(this);
  }

  // Metodo callback ejecutado desde el componente Hijo
  agregarRecurso(recursoSeleccionado) {
    if (recursoSeleccionado.stock <= 0) return;

    const { canasta, recursos } = this.state;
    const existeEnCanasta = canasta.find((item) => item.id === recursoSeleccionado.id);

    let nuevaCanasta;
    if (existeEnCanasta) {
      nuevaCanasta = canasta.map((item) =>
        item.id === recursoSeleccionado.id
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      );
    } else {
      nuevaCanasta = [...canasta, { ...recursoSeleccionado, cantidad: 1 }];
    }

    // Descontamos 1 unidad del stock visual disponible
    const recursosActualizados = recursos.map((rec) =>
      rec.id === recursoSeleccionado.id
        ? { ...rec, stock: rec.stock - 1 }
        : rec
    );

    // Actualizacion del estado mediante this.setState
    this.setState({
      canasta: nuevaCanasta,
      recursos: recursosActualizados
    });
  }

  // Permite eliminar un item de la canasta y devolver su stock
  quitarRecurso(idRecurso) {
    const { canasta, recursos } = this.state;
    const itemEliminar = canasta.find((item) => item.id === idRecurso);
    if (!itemEliminar) return;

    const nuevaCanasta = canasta.filter((item) => item.id !== idRecurso);

    const recursosActualizados = recursos.map((rec) =>
      rec.id === idRecurso
        ? { ...rec, stock: rec.stock + itemEliminar.cantidad }
        : rec
    );

    this.setState({
      canasta: nuevaCanasta,
      recursos: recursosActualizados
    });
  }

  vaciarCanasta() {
    const { canasta, recursos } = this.state;
    const recursosRestaurados = recursos.map((rec) => {
      const enCanasta = canasta.find((item) => item.id === rec.id);
      return enCanasta ? { ...rec, stock: rec.stock + enCanasta.cantidad } : rec;
    });

    this.setState({
      canasta: [],
      recursos: recursosRestaurados
    });
  }

  render() {
    const { recursos, canasta } = this.state;
    const totalUnidades = canasta.reduce((acum, item) => acum + item.cantidad, 0);

    return (
      <div className="contenedor-principal">
        <section className="seccion-catalogo">
          <h2>Catálogo de Recursos Pedagógicos Disponibles</h2>
          <p className="subtitulo">
            Seleccione los materiales o equipos que requiere reservar para su clase.
          </p>

          {/* Uso de map() para renderizar la lista de componentes Hijos */}
          <div className="grilla-recursos">
            {recursos.map((item) => (
              <TarjetaRecurso
                key={item.id}
                recurso={item}
                onAgregar={this.agregarRecurso}
              />
            ))}
          </div>
        </section>

        <aside className="seccion-canasta">
          <h2>Resumen de Solicitud ({totalUnidades})</h2>

          {canasta.length === 0 ? (
            <p className="canasta-vacia">
              Aún no has agregado recursos a tu solicitud.
            </p>
          ) : (
            <div>
              <ul className="lista-canasta">
                {canasta.map((item) => (
                  <li key={item.id} className="item-canasta">
                    <div>
                      <strong>{item.nombre}</strong>
                      <span className="detalle-cantidad">Cantidad: {item.cantidad}</span>
                    </div>
                    <button
                      type="button"
                      className="btn-quitar"
                      onClick={() => this.quitarRecurso(item.id)}
                    >
                      Quitar
                    </button>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="btn-vaciar"
                onClick={this.vaciarCanasta}
              >
                Limpiar solicitud
              </button>
            </div>
          )}
        </aside>
      </div>
    );
  }
}

export default ListaRecursos;