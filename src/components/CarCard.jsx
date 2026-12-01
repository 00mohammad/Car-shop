import { img, svg } from "../assets";

const specs = [
  { key: "accel", icon: "acceleration-icon.svg" },
  { key: "speed", icon: "speed-icon.svg" },
  { key: "power", icon: "power-icon.svg" },
];

export default function CarCard({ car }) {
  const name = `Porsche ${car.model}`;

  return (
    <article className="car-card">
      <h3>Porsche</h3>
      <p className="car-card__model">{car.model}</p>

      <img className="car-card__brand-image" src={img(car.img)} alt={name} />

      <ul className="car-specs">
        {specs.map(({ key, icon }) => (
          <li className="spec" key={key}>
            <img src={svg(icon)} alt="" />
            <span>{car[key]}</span>
          </li>
        ))}
      </ul>

      <div className="car-footer">
        <p className="car-price">{car.price}</p>
        <a
          className="car-footer__btn"
          href="#"
          aria-label={`View details for ${name}`}
        >
          <img src={svg("arrow-right-icon.svg")} alt="" />
        </a>
      </div>
    </article>
  );
}