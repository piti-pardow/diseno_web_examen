# La Casita de Ginger

## Descripción del proyecto

Sitio web informativo desarrollado para el examen final de la asignatura Diseño Web de IPLACEX, durante 2026. El proyecto presenta La Casita de Ginger, una cafetería y pastelería de Chillán cuya ambientación está inspirada en la Navidad durante todo el año.

El objetivo es presentar el emprendimiento, su historia, sus productos y sus medios de contacto mediante una navegación sencilla y un diseño adaptable a distintos tamaños de pantalla.

## Diseño y desarrollo

Se utilizó una paleta de colores crema, beige, café y terracota, priorizando una estética cálida y ordenada que destaque las fotografías y la identidad del emprendimiento sin sobrecargar el sitio.

El sitio se desarrolló inicialmente mediante HTML y CSS. Posteriormente, se adaptaron componentes de la plantilla Law Firm, incluida en el material de la asignatura, conservando el contenido y la identidad visual del proyecto original.

## Tecnologías utilizadas

- HTML5: estructura y contenido de las cinco páginas.
- CSS3: estilos personalizados y adaptación a diferentes pantallas.
- Bootstrap 4.1.3: navegación responsive y organización de contenidos.
- JavaScript: interacciones y manipulación del DOM.
- GitHub: almacenamiento del código fuente.
- Netlify: plataforma seleccionada para el despliegue del sitio.

Los archivos `bootstrap.min.css` y `plugins.js` se reutilizaron desde la plantilla. Los estilos personalizados se encuentran en `styles.css` y las funcionalidades específicas del sitio en `ginger.js`.

## Funcionalidades

- Navegación entre las páginas Inicio, Nosotros, Historia, Productos y Contacto.
- Menú adaptable a pantallas pequeñas.
- Filtro de productos por categorías (tortas clásicas, galletas y pedidos especiales) mediante el evento `click` y la modificación del DOM.
- Botón para volver al inicio de la página, controlado mediante los eventos `scroll` y `click`.
- Enlaces a los medios de contacto y redes sociales del emprendimiento.

## Estructura del proyecto

```text
├── index.html
├── README.md
├── pages/
│   ├── nosotros.html
│   ├── historia.html
│   ├── productos.html
│   └── contacto.html
├── css/
│   ├── bootstrap.min.css
│   └── styles.css
├── js/
│   ├── plugins.js
│   └── ginger.js
└── assets/
    └── img/
```

## Ejecución y despliegue

Para visualizar el proyecto localmente, descargar los archivos y abrir `index.html` en un navegador web, conservando la estructura de carpetas. No se requiere instalar dependencias ni utilizar una base de datos.

**Sitio publicado en Netlify:** pendiente de incorporar el enlace tras el despliegue.

## Aviso académico y créditos

Este sitio es un proyecto académico individual desarrollado en el contexto de la asignatura Diseño Web de IPLACEX. No corresponde al sitio web oficial de La Casita de Ginger ni representa comercialmente al emprendimiento. Su publicación tiene por finalidad presentar y evaluar el trabajo realizado durante la asignatura.

El nombre comercial, logotipo, fotografías y demás recursos de terceros pertenecen a sus respectivos titulares. La plantilla Law Firm y las bibliotecas reutilizadas conservan sus derechos y condiciones de licencia originales. La publicación de este repositorio no implica la cesión de dichos derechos ni una autorización general para reutilizar sus contenidos.
