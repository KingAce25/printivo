import './cardcomponent.css'

function Countcard({ img, title, description }) {
  return (
    <div className="countcard">
      <div className="countcard-img">
        <img src={img} alt="" />
      </div>

      <div className="countcard-text">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default Countcard;
