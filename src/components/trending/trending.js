import "./trending.css";
import BubuGown from "../../images/bubu.svg";
import TwoPieceSets from "../../images/twopiece.svg";
import LongSleeveShirt from "../../images/longsleeve.svg";

const products = [
  {
    id: 1,
    name: "Bubu gown",
    price: "₦ 25,000",
    image: BubuGown,
  },
  {
    id: 2,
    name: "Two piece sets",
    price: "₦ 10,000",
    image: TwoPieceSets,
  },
  {
    id: 3,
    name: "Long sleeve shirt",
    price: "₦ 5,000",
    image: LongSleeveShirt,
  },
];

function trending() {
  return (
    <section className="trending-section">
      <div className="trending-header">
        <h2>Trending Vintage Outfits</h2>
        <button className="see-all">
          See all <span>↗</span>
        </button>
      </div>

      <div className="trending-products">
        {products.map((item) => (
          <div key={item.id} className="product-card">
            <img src={item.image} alt={item.name} />

            <h4>{item.name}</h4>

            <div className="product-bottom">
              <span className="price">{item.price}</span>
              <span className="icon">+</span>
              <span className="icon">↗</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default trending;
