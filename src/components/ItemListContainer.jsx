// src/components/ItemListContainer.jsx

import Item from "./item";
import manzanaRoja from "../assets/manzanaroja.jpg";
import manzanaVerde from "../assets/manzanaverde.jpg";
import naranjas from "../assets/naranjas.jpg";
import ciruelas from "../assets/ciruelas.jpg";
import frutillas from "../assets/frutillas.jpg";
import uvas from "../assets/uvas.jpg";
import banana from "../assets/banana.jpg";
import kiwi from "../assets/kiwi.jpg";
import paltas from "../assets/paltas.jpg";
import mandarinas from "../assets/mandarinas.jpg"; 

export default function ItemListContainer({ greeting }) {
  const productos = [
    { id: 1, title: "Manzana Roja", price: 2000, img: manzanaRoja },
    { id: 2, title: "Manzana Verde", price: 2200, img: manzanaVerde },
    { id: 3, title: "Naranjas", price: 1500, img: naranjas },
    { id: 4, title: "Ciruelas", price: 1600, img: ciruelas },
    { id: 5, title: "Frutillas", price: 3000, img: frutillas },
    { id: 6, title: "Uvas", price: 1800, img: uvas },
    { id: 7, title: "Banana", price: 3500, img: banana },
    { id: 8, title: "Kiwi", price: 3600, img: kiwi },
    { id: 9, title: "Paltas", price: 3200, img: paltas },
    { id: 10, title: "Mandarinas", price: 1400, img: mandarinas }, 
  ];

  return (
    <div className="item-list-container">
      <h2>{greeting}</h2>
      <div className="product-grid">
        {productos.map((prod) => (
          <Item key={prod.id} title={prod.title} price={prod.price} img={prod.img} />
        ))}
      </div>
    </div>
  );
}