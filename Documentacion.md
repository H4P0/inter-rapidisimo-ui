Documentación Técnica: Sistema de Gestión Académica (Full-Stack)

1. Perfil del Proyecto

Una plataforma robusta de Gestión Académica diseñada para manejar inscripciones de materias en tiempo real, garantizando la integridad de datos mediante reglas de negocio complejas y una experiencia de usuario (UX) fluida y reactiva.

2. Stack Tecnológico de Alto Nivel

Backend (.NET 8 Core)

Arquitectura: Clean Architecture (Capa de Dominio, Aplicación, Infraestructura y API).

Persistencia: Entity Framework Core (Code First) con MySQL.

Seguridad: Autenticación/Autorización basada en JWT (JSON Web Tokens) y hashing de credenciales con IPasswordHasher.

Real-Time: Comunicación bidireccional mediante SignalR (WebSockets) para actualizaciones de compañeros de clase.

Testing: Unit & Integration Testing con xUnit, Moq, FluentAssertions y base de datos en memoria (InMemory).

Frontend (Angular 18+)

Paradigma: Programación Reactiva con Signals (Estado granular y eficiente).

Componentización: Arquitectura de Standalone Components (Eliminación de NgModules para mayor modularidad).

Diseño: Interfaz moderna y adaptativa utilizando Tailwind CSS, Bootstrap 5 y Animate.css.

Feedback: Experiencia enriquecida con SweetAlert2 para notificaciones y validaciones visuales.

3. Arquitectura y Patrones de Diseño

Backend: Clean Architecture

El sistema se divide en capas con responsabilidades únicas para facilitar la escalabilidad:

Domain: Contiene las entidades base (Student, Subject, Professor) y reglas de negocio puras.

Application: Orquestación de lógica mediante servicios e interfaces (Inyección de Dependencias).

Infrastructure: Implementación de persistencia y lógica de SignalR.

API: Endpoints RESTful documentados y securizados.

Frontend: Reactive State Management

Signals: Se implementó una gestión de estado reactiva que evita renders innecesarios, optimizando el rendimiento en listas largas de materias.

Guards & Interceptors: Protección de rutas y adjunción automática de tokens JWT en las cabeceras HTTP.

4. Ingeniería de Datos y Reglas de Negocio

Modelo de Datos (MySQL)

Se implementó un diseño relacional optimizado para la integridad:

Integridad Única: Restricción unique_subject_per_professor para evitar duplicidad de carga académica.

Relaciones N:M: Gestión de Enrollments con validación de estados cruzados.

Construcción Manual: Se dispone de un archivo llamado scriptInicial.sql ubicado en la raíz del proyecto Angular para la creación manual de la base de datos, tablas y carga de datos de prueba iniciales.

Reglas de Negocio Críticas

Límite de Carga: Restricción estricta de máximo 3 materias por periodo académico.

Conflicto de Docente: Un estudiante no puede inscribir dos materias diferentes dictadas por el mismo profesor.

Conflicto de Materia: Prevención de inscripción doble de la misma materia con diferentes docentes.

5. Estrategia de Calidad y Pruebas (QA)

Backend Testing (Integración y Unidad)

Uso de WebApplicationFactory para levantar un servidor de pruebas real.

Simulación de escenarios de error (401 Unauthorized, 400 BadRequest por límite de materias).

Frontend Testing (Vitest)

Pruebas de comportamiento: verificación de flujos de navegación tras login exitoso.

Mocks de servicios para aislar la lógica de los componentes.

6. Guía de Ejecución Rápida

6.1. Requisitos Previos

Asegúrate de tener instalado:

.NET SDK 8.0 o superior.

Node.js v20 o superior (y Angular CLI npm install -g @angular/cli).

MySQL Server 8.0 (o superior).

6.2. Preparación de la Base de Datos

Abre tu gestor de base de datos (MySQL Workbench o DBeaver).

Ejecuta el script adjunto scriptInicial.sql (ubicado en la raiz del proyecto Angular).

Este script crea la base de datos, las tablas y los datos maestros necesarios para las pruebas.

6.3. Configuración del Backend (.NET)

Navega a la carpeta /Backend.

Abre el archivo appsettings.json.

Localiza la sección ConnectionStrings y ajusta el Server, Uid y Pwd según tu configuración local de MySQL.

Ejecuta los siguientes comandos en la terminal:

dotnet restore
dotnet run --project API


El API estará disponible en el puerto configurado en launchSettings.json.

6.4. Configuración del Frontend (Angular)

Navega a la carpeta /Frontend.

Instala las dependencias:

npm install


Inicia la aplicación:

ng serve


Abre el navegador en http://localhost:4200.