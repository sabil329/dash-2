// Chart 1: Top 10 RS Tenaga Kerja
var trace1 = {
  x: [500, 450, 400, 380, 360, 340, 320, 300, 280, 260],
  y: ["RS A", "RS B", "RS C", "RS D", "RS E", "RS F", "RS G", "RS H", "RS I", "RS J"],
  type: "bar",
  orientation: "h",
  marker: { color: [500, 450, 400, 380, 360, 340, 320, 300, 280, 260], colorscale: "Blues", showscale: true },
  hovertemplate: "%{y}: %{x} tenaga kerja<extra></extra>",
};
Plotly.newPlot("chart1", [trace1], { title: "Top 10 RS Tenaga Kerja" });

// Chart 2: Pie Chart Provinsi
var trace2 = {
  labels: ["Jakarta", "Jawa Barat", "Jawa Tengah", "Jawa Timur", "Bali", "Sumut", "Sumsel", "Sulsel", "Lampung", "DIY"],
  values: [20, 18, 15, 12, 10, 8, 7, 6, 4, 3],
  type: "pie",
  hole: 0.3,
  hoverinfo: "label+percent+value",
};
Plotly.newPlot("chart2", [trace2], { title: "Distribusi RS per Provinsi (Top 10)" });

// Chart 3: Boxplot Billing Amount
var trace3 = {
  y: [200, 250, 300, 150, 400, 350, 280, 220, 260, 310, 330, 360],
  x: ["Inpatient", "Outpatient", "Inpatient", "Outpatient", "Inpatient", "Outpatient", "Inpatient", "Outpatient", "Inpatient", "Outpatient", "Inpatient", "Outpatient"],
  type: "box",
  marker: { color: "orange" },
  boxmean: "sd",
  notched: true,
  hovertemplate: "Admission: %{x}<br>Billing: %{y}<extra></extra>",
};
Plotly.newPlot("chart3", [trace3], { title: "Billing Amount per Admission Type" });

// Chart 4: Blood Type Count
var trace4 = {
  x: ["A", "B", "AB", "O"],
  y: [3000, 2500, 1500, 5000],
  type: "bar",
  marker: { color: "mediumseagreen" },
  hovertemplate: "Blood Type %{x}: %{y} pasien<extra></extra>",
};
Plotly.newPlot("chart4", [trace4], { title: "Distribusi Blood Type Pasien" });
