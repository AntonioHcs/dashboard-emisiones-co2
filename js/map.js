function drawMap(geoData, emissionsData) {
    const container = document.getElementById('map-container');
    const width = container.clientWidth;
    const height = width * 0.6; // Proporción del mapa

    const svg = d3.select("#world-map")
        .attr("viewBox", `0 0 ${width} ${height}`)
        .attr("preserveAspectRatio", "xMidYMid meet");

    const projection = d3.geoMercator()
        .scale(width / 2 / Math.PI)
        .translate([width / 2, height / 1.5]);

    const path = d3.geoPath().projection(projection);

    const countries = topojson.feature(geoData, geoData.objects.countries);

    svg.selectAll(".country")
        .data(countries.features)
        .join("path")
        .attr("class", "country")
        .attr("d", path)
        .attr("data-country-name", d => d.properties.name)
        .on("click", (event, d) => {
            onCountrySelect(d.properties.name);
        })
        .on("mouseover", (event, d) => {
            const countryName = d.properties.name;
            const yearData = emissionsData.find(e => e.country === countryName && e.year === state.selectedYear);
            const co2 = yearData ? `${yearData.co2.toFixed(1)} Mt` : "N/A";
            
            const tooltip = d3.select("#tooltip");
            tooltip.style("opacity", 1)
                   .html(`<strong>${countryName}</strong><br>CO₂: ${co2}`)
                   .style("left", `${event.pageX + 10}px`)
                   .style("top", `${event.pageY - 28}px`);
        })
        .on("mouseout", () => {
            d3.select("#tooltip").style("opacity", 0);
        });

    updateMap(emissionsData, state.selectedYear, state.selectedCountries);
}

function updateMap(emissionsData, year, selectedCountries) {
    const yearData = emissionsData.filter(d => d.year === year);
    
    const dataMap = new Map(yearData.map(d => [d.country, d.co2]));

    const maxCo2 = d3.max(yearData, d => d.co2);
    const colorScale = d3.scaleSequential(d3.interpolateReds).domain([0, maxCo2]);

    d3.select("#world-map").selectAll(".country")
        .attr("fill", d => {
            const co2 = dataMap.get(d.properties.name);
            return co2 ? colorScale(co2) : "#e0e0e0";
        })
        .classed("selected", d => selectedCountries.has(d.properties.name));
}