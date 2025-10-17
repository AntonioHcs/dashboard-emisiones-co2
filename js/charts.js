function updateLineChart(emissionsData, selectedCountries) {
    const container = document.getElementById('line-chart-container');
    const width = container.clientWidth;
    const height = 300;
    const margin = { top: 20, right: 30, bottom: 40, left: 60 };

    const svg = d3.select("#line-chart")
        .attr("viewBox", `0 0 ${width} ${height}`);
        
    svg.selectAll("*").remove(); // Limpiar SVG anterior

    if (selectedCountries.size === 0) {
        svg.append("text")
           .attr("x", width / 2)
           .attr("y", height / 2)
           .attr("text-anchor", "middle")
           .text("Selecciona uno o más países en el mapa.");
        return;
    }
    
    const filteredData = emissionsData.filter(d => selectedCountries.has(d.country));

    const xScale = d3.scaleLinear()
        .domain(d3.extent(filteredData, d => d.year))
        .range([margin.left, width - margin.right]);

    const yScale = d3.scaleLinear()
        .domain([0, d3.max(filteredData, d => d.co2)])
        .range([height - margin.bottom, margin.top]);

    const colorScale = d3.scaleOrdinal(d3.schemeCategory10)
        .domain(Array.from(selectedCountries));

    // Ejes
    svg.append("g")
        .attr("transform", `translate(0, ${height - margin.bottom})`)
        .call(d3.axisBottom(xScale).tickFormat(d3.format("d")));
    svg.append("g")
        .attr("transform", `translate(${margin.left}, 0)`)
        .call(d3.axisLeft(yScale).tickFormat(d => `${d / 1000} Gt`));

    // Líneas
    const line = d3.line()
        .x(d => xScale(d.year))
        .y(d => yScale(d.co2));

    const groupedData = d3.group(filteredData, d => d.country);

    svg.selectAll(".line")
        .data(groupedData)
        .join("path")
        .attr("class", "line")
        .attr("d", d => line(d[1]))
        .style("stroke", d => colorScale(d[0]))
        .style("fill", "none")
        .style("stroke-width", 2);
}

function updateBarChart(emissionsData, year, selectedCountries) {
    const container = document.getElementById('bar-chart-container');
    const width = container.clientWidth;
    const height = 300;
    const margin = { top: 20, right: 30, bottom: 40, left: 60 };

    const svg = d3.select("#bar-chart")
        .attr("viewBox", `0 0 ${width} ${height}`);
    
    svg.selectAll("*").remove();

    if (selectedCountries.size === 0) {
        svg.append("text")
           .attr("x", width / 2)
           .attr("y", height / 2)
           .attr("text-anchor", "middle")
           .text("Selecciona países para comparar.");
        return;
    }

    const yearData = emissionsData.filter(d => d.year === year && selectedCountries.has(d.country));

    const xScale = d3.scaleBand()
        .domain(yearData.map(d => d.country))
        .range([margin.left, width - margin.right])
        .padding(0.1);

    const yScale = d3.scaleLinear()
        .domain([0, d3.max(yearData, d => d.co2)])
        .range([height - margin.bottom, margin.top]);

    const colorScale = d3.scaleOrdinal(d3.schemeCategory10)
        .domain(Array.from(selectedCountries));
    
    // Ejes
    svg.append("g")
        .attr("transform", `translate(0, ${height - margin.bottom})`)
        .call(d3.axisBottom(xScale));
    svg.append("g")
        .attr("transform", `translate(${margin.left}, 0)`)
        .call(d3.axisLeft(yScale).tickFormat(d => `${d} Mt`));
    
    // Barras
    svg.selectAll(".bar")
        .data(yearData)
        .join("rect")
        .attr("class", "bar")
        .attr("x", d => xScale(d.country))
        .attr("y", d => yScale(d.co2))
        .attr("width", xScale.bandwidth())
        .attr("height", d => height - margin.bottom - yScale(d.co2))
        .attr("fill", d => colorScale(d.country));
}