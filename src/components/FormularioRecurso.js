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
  const [archivo, setArchivo] = useState(null);
  const [subiendo, setSubiendo] = useState(false);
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

  const convertirABase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validator.current.allValid()) {
      setSubiendo(true);
      setMensaje("");
      try {
        let archivoUrl = "";

        if (archivo) {
          if (archivo.size > 750 * 1024) {
            setMensaje("El archivo supera los 750 KB permitidos en el plan gratuito. Elige una imagen más liviana.");
            setSubiendo(false);
            return;
          }
          archivoUrl = await convertirABase64(archivo);
        }

        await addDoc(collection(db, "registros"), {
          ...formData,
          cantidad: Number(formData.cantidad),
          archivoNombre: archivo ? archivo.name : "",
          archivoUrl,
          fechaCreacion: serverTimestamp()
        });

        setMensaje("Registro y archivo guardados correctamente en Firebase Firestore.");
        setFormData({ nombre: "", correo: "", recurso: "", cantidad: "" });
        setArchivo(null);
        setSubiendo(false);
        const formEl = document.getElementById("form-recurso");
        if (formEl) formEl.reset();
        validator.current.hideMessages();
      } catch (error) {
        console.error("Error al guardar en Firebase:", error);
        setMensaje("Error al guardar los datos. Revisa la consola.");
        setSubiendo(false);
      }
    } else {
      validator.current.showMessages();
      forceUpdate(1);
    }
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-dark text-white">
        <h4 className="mb-0">Registro de Solicitud / Recurso (CRA)</h4>
      </div>
      <div className="card-body">
        {mensaje && <div className="alert alert-info">{mensaje}</div>}

        <form id="form-recurso" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Nombre completo:</label>
            <input
              type="text"
              name="nombre"
              className="form-control"
              value={formData.nombre}
              onChange={handleChange}
            />
            <div className="text-danger small">
              {validator.current.message("nombre", formData.nombre, "required|alpha_space")}
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Correo institucional:</label>
            <input
              type="email"
              name="correo"
              className="form-control"
              value={formData.correo}
              onChange={handleChange}
            />
            <div className="text-danger small">
              {validator.current.message("correo", formData.correo, "required|email")}
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Nombre del recurso / producto:</label>
            <input
              type="text"
              name="recurso"
              className="form-control"
              value={formData.recurso}
              onChange={handleChange}
            />
            <div className="text-danger small">
              {validator.current.message("recurso", formData.recurso, "required")}
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Cantidad:</label>
            <input
              type="number"
              name="cantidad"
              className="form-control"
              value={formData.cantidad}
              onChange={handleChange}
            />
            <div className="text-danger small">
              {validator.current.message("cantidad", formData.cantidad, "required|numeric|min:1,num")}
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Imagen o guía adjunta (máx. 750 KB):</label>
            <input
              type="file"
              className="form-control"
              accept="image/*,.pdf"
              onChange={(e) => setArchivo(e.target.files[0])}
            />
          </div>

          <button type="submit" className="btn btn-success" disabled={subiendo}>
            {subiendo ? "Subiendo y guardando..." : "Guardar en Firestore"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default FormularioRecurso;