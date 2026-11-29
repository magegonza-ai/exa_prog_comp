Sistema de Solicitud de Recursos Pedagógicos (CRA) - Colegio Manuel Francisco Correa

Aplicación web y móvil desarrollada en React con conexión a Firebase (autenticación y base de datos) y empaquetada para Android mediante Apache Cordov.
Examen Final IV Bimestre de la asignatura Programación de Componentes.

1. Enlaces del Proyecto

- Aplicación Web (Netlify): https://exaprogcomp.netlify.app/
- Repositorio GitHub: https://github.com/magegonza-ai/exa_prog_comp
- Video de Demostración: https://youtu.be/QbYPUPLSkn8
- Proyecto Firebase: `colegio-mfc-recursos`
- Archivo APK Android: `C:\proyectos\colegio-mfc-recursos\colegio-mfc-movil\platforms\android\app\release\app-release.apk` 
Paquete : `cl.colegiomfc.recursos`
Aplicación: `RecursosMFC`)

2. Funcionalidades Implementadas

Ejercicio 1: Catálogo de Recursos y Manejo de Estado
- Encabezado institucional del Colegio Manuel Francisco Correa (Rosario-Centro).
- Listado dinámico de recursos pedagógicos (`src/components/ListaRecursos.js`) renderizado mediante `.map()` y gestionado con estado local (`this.state` y `this.setState`).

3. Ejercicio 2: Formulario Validado y Base de Datos
- Formulario de solicitud de recursos (`src/components/FormularioRecurso.js`) con validaciones en tiempo real usando `simple-react-validator` (campos obligatorios, formato de correo electrónico y cantidades numéricas mínimas).
- Almacenamiento de solicitudes en Firebase Firestore (colección `registros`) con marca de tiempo del servidor (`serverTimestamp`).

4. Ejercicio 3: Diseño Responsivo, Autenticación, Adjuntos y Compilación Móvil
- Interfaz Responsiva: Estilización de tarjetas, alertas, formularios y botones mediante Bootstrap 5.
- Autenticación de Usuarios (`src/components/LoginAuth.js`):** Registro, inicio y cierre de sesión con correo electrónico y contraseña mediante Firebase Authentication (`onAuthStateChanged`).
- Archivos Adjuntos: Carga de imágenes o guías PDF (hasta 750 KB) codificadas en Base64 mediante `FileReader` y guardadas directamente en Firestore.
- Empaquetado Móvil Android: Compilación de producción (`npm run build`) integrada en Apache Cordova, compilada con Gradle y firmada digitalmente (`app-release.apk`) desde Android Studio.

Estructura del Proyecto


colegio-mfc-recursos/
├── public/
├── src/
│   ├── assets/
│   │   └── insignia.png
│   ├── components/
│   │   ├── FormularioRecurso.js
│   │   ├── ListaRecursos.js
│   │   └── LoginAuth.js
│   ├── firebase/
│   │   └── config.js
│   ├── App.css
│   ├── App.js
│   ├── index.css
│   └── index.js
├── .gitignore
├── package.json
└── README.md