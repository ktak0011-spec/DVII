const charts = [
  ["#chart-scatter", "specs/02_access_scatter.vg.json"],
  ["#chart-low-access", "specs/03_low_access_bar.vg.json"],
  ["#chart-growth", "specs/04_growth_access_bar.vg.json"],
  ["#chart-mode-stack", "specs/05_mode_stacked_bar.vg.json"],
  ["#chart-heatmap", "specs/06_access_heatmap.vg.json"],
  ["#chart-lines", "specs/07_population_lines.vg.json"],
  ["#chart-area-dot", "specs/08_area_summary_dot.vg.json"],
  ["#chart-mode-dot", "specs/09_mode_dotplot.vg.json"],
  ["#chart-density", "specs/10_density_histogram.vg.json"]
];

const embedOptions = {
  actions: {
    export: true,
    source: true,
    compiled: false,
    editor: true
  },
  renderer: "canvas"
};

for (const [target, spec] of charts) {
  vegaEmbed(target, spec, embedOptions).catch((error) => {
    const container = document.querySelector(target);
    container.innerHTML = `<p class="error">This chart could not load. Open the project with VS Code Live Server or from http://localhost:8000.</p>`;
    console.error(target, error);
  });
}
