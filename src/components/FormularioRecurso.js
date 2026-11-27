import React, { useState, useRef } from "react";
import SimpleReactValidator from "simple-react-validator";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";

const FormularioRecurso = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    recurso: "",
    cantidad: ""
  });
  const [mensaje, setMensaje] = useState("");
  const [, forceUpdate] = useState();

  const validator = useRef(
    new SimpleReactValidator({
      messages: {
        required: "Este campo es obligatorio.",
        email: "Ingresa un correo electrónico válido.",
        numeric: "Debe ser un valor numérico.",
        min: "El valor mínimo permitido es :min."
      }
    })
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validator.current.allValid()) {
      try {
        await addDoc(collection(db, "registros"), {
          ...formData,
          cantidad: Number(formData.cantidad),
          fechaCreacion: serverTimestamp()
        });
        setMensaje("Registro guardado correctamente en Firestore.");
        setFormData({ nombre: "", correo: "", recurso: "", cantidad: "" });
        validator.current.hideMessages();
      } catch (error) {
        console.error("Error al guardar en Firestore:", error);
        setMensaje("Error al guardar los datos. Revisa la consola.");
      }
    } else {
      validator.current.showMessages();
      forceUpdate(1);
    }
  };

  return (
    <div>
      <h2>Registro de Solicitud / Recurso</h2>
      {mensaje && <p><strong>{mensaje}</strong></p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Nombre completo:</label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
          />
          <span style={{ color: "red" }}>
            {validator.current.message("nombre", formData.nombre, "required|alpha_space")}
          </span>
        </div>

        <div>
          <label>Correo institucional:</label>
          <input
            type="email"
            name="correo"
            value={formData.correo}
            onChange={handleChange}
          />
          <span style={{ color: "red" }}>
            {validator.current.message("correo", formData.correo, "required|email")}
          </span>
        </div>

        <div>
          <label>Nombre del recurso / producto:</label>
          <input
            type="text"
            name="recurso"
            value={formData.recurso}
            onChange={handleChange}
          />
          <span style={{ color: "red" }}>
            {validator.current.message("recurso", formData.recurso, "required")}
          </span>
        </div>

        <div>
          <label>Cantidad:</label>
          <input
            type="number"
            name="cantidad"
            value={formData.cantidad}
            onChange={handleChange}
          />
          <span style={{ color: "red" }}>
            {validator.current.message("cantidad", formData.cantidad, "required|numeric|min:1,num")}
          </span>
        </div>

        <button type="submit">Guardar en Firestore</button>
      </form>
    </div>
  );
};

export default FormularioRecurso;