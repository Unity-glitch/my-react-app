import ladyImage from "../src/assets/woman1.jpg";
function Card() {
  return (
    <div className="card">
      <img className="cardImage" src={ladyImage} alt="" />
      <h3 className="cardTitle">Unity</h3>
      <p className="cardSubTitle">Mean & Mern Stack Developer</p>
    </div>
  );
}

export default Card;
