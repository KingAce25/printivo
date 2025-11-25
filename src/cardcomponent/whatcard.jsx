import './cardcomponent.css'

function Whatcard({ img, title, link1, description }) {
  return (
    <div className="whatcard">
      <div className="whatcard-img">
        <img src={img} alt="" />
      </div>

      <div className="whatcard-text">
        <h3>{title} <span>{link1}</span></h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default Whatcard;
