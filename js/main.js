// Estado global de la aplicación
const state = {
    emissionsData: [],
    geoData: null,
    selectedYear: 2020,
    selectedCountries: new Set(),
};

// Carga de datos
async function loadData() {
    const emissionsPromise = d3.csv("data/co2_emissions.csv", d => ({
        country: d.entity,
        code: d.code,
        year: +d.year,
        co2: +d.co2,
        co2_per_capita: +d.co2_per_capita
    }));
    const geoPromise = d3.json("data/world_map.json");

    const [emissionsData, geoData] = await Promise.all([emissionsPromise, geoPromise]);
    
    state.emissionsData = emissionsData;
    state.geoData = geoData;

    // Poblar el slider de año con el rango de años de los datos
    const yearExtent = d3.extent(state.emissionsData, d => d.year);
    const yearSlider = document.getElementById('year-slider');
    yearSlider.min = yearExtent[0];
    yearSlider.max = yearExtent[1];
    yearSlider.value = state.selectedYear;
    document.getElementById('year-label').textContent = state.selectedYear;

    initializeDashboard();
}

// Inicialización del Dashboard
function initializeDashboard() {
    drawMap(state.geoData, state.emissionsData);
    updateDashboard();
    setupEventListeners();
}

// Configuración de los manejadores de eventos
function setupEventListeners() {
    document.getElementById('year-slider').addEventListener('input', (event) => {
        state.selectedYear = +event.target.value;
        document.getElementById('year-label').textContent = state.selectedYear;
        updateDashboard();
    });

    document.getElementById('reset-button').addEventListener('click', () => {
        state.selectedCountries.clear();
        updateDashboard();
    });
}

// Función principal de actualización
function updateDashboard() {
    updateMap(state.emissionsData, state.selectedYear, state.selectedCountries);
    updateLineChart(state.emissionsData, state.selectedCountries);
    updateBarChart(state.emissionsData, state.selectedYear, state.selectedCountries);
    updateInfoCards(state.emissionsData, state.selectedYear);
}

function updateInfoCards(data, year) {
    const yearData = data.filter(d => d.year === year && d.co2 > 0);
    
    // Calcular emisiones globales
    const globalTotal = d3.sum(yearData, d => d.co2);
    document.getElementById('global-emissions-value').textContent = `${(globalTotal / 1000).toFixed(1)} Gt`;
    
    // Encontrar el país con más emisiones
    const topEmitter = yearData.reduce((max, d) => d.co2 > max.co2 ? d : max, yearData[0]);
    document.getElementById('top-emitter-value').textContent = topEmitter ? topEmitter.country : 'N/A';
}

// Función de callback para la selección de países desde el mapa
function onCountrySelect(countryName) {
    if (state.selectedCountries.has(countryName)) {
        state.selectedCountries.delete(countryName);
    } else {
        state.selectedCountries.add(countryName);
    }
    updateDashboard();
}

// Iniciar la aplicación
loadData();