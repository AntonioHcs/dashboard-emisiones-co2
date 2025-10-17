# Dashboard Interactivo de Emisiones Globales de CO₂

Este proyecto es un dashboard web interactivo que visualiza datos sobre las emisiones de CO₂ a nivel mundial. Permite a los usuarios explorar las tendencias históricas, comparar países y entender la escala del problema a través del tiempo.

## 🚀 Demo en Vivo

[Inserta aquí el enlace a tu demo una vez que lo subas a GitHub Pages o un servicio similar]

## ✨ Características

* **Mapa Coroplético Interactivo:** Visualiza las emisiones totales por país para un año específico. El color de cada país representa su nivel de emisiones.
* **Slider de Año:** Permite al usuario viajar en el tiempo desde 1950 hasta 2020 para ver la evolución de las emisiones.
* **Selección Múltiple de Países:** Haz clic en los países del mapa para seleccionarlos y compararlos en los gráficos detallados.
* **Gráfico de Líneas Histórico:** Muestra la evolución de las emisiones a lo largo del tiempo para los países seleccionados.
* **Gráfico de Barras Comparativo:** Compara las emisiones totales de los países seleccionados en el año elegido.
* **Diseño Responsivo:** El dashboard es usable tanto en ordenadores de escritorio como en dispositivos móviles.

## 🛠️ Tecnologías Utilizadas

* **HTML5:** Para la estructura semántica.
* **CSS3:** Para el diseño y la estilización (usando Flexbox y Grid).
* **JavaScript (ES6+):** Para la lógica de la aplicación y la manipulación del DOM.
* **D3.js (v7):** La biblioteca principal para crear todas las visualizaciones de datos (mapa, gráficos de líneas y barras).
* **TopoJSON:** Para manejar los datos geográficos del mapa de manera eficiente.

## 🏁 Cómo Ejecutar el Proyecto Localmente

Debido a las políticas de seguridad de los navegadores (CORS), no puedes simplemente abrir el archivo `index.html` directamente desde tu sistema de archivos. Necesitas servir los archivos a través de un servidor web local.

La forma más sencilla es usar la extensión **Live Server** en Visual Studio Code:

1.  Asegúrate de tener VS Code y la extensión "Live Server" instalada.
2.  Abre la carpeta del proyecto en VS Code.
3.  Haz clic derecho en el archivo `index.html` y selecciona "Open with Live Server".
4.  Tu navegador se abrirá automáticamente con el dashboard funcionando.

## 📊 Fuente de Datos

Los datos utilizados en este proyecto provienen de **Our World in Data - CO₂ and Greenhouse Gas Emissions**. Es un conjunto de datos público y de alta calidad mantenido por la Universidad de Oxford.