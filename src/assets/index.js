const images = import.meta.glob("./img/*.png", {
  eager: true,
  import: "default",
});
const icons = import.meta.glob("./svg/*.svg", {
  eager: true,
  import: "default",
});

export const img = (name) => images[`./img/${name}`];
export const svg = (name) => icons[`./svg/${name}`];
