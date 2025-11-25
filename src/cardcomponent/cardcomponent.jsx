import './cardcomponent.css'

function Card({ img, title, tag, description, buttonText, onButtonClick }) {
  return (
    <div className="card">
      <div className="card-img">
        <img src={img} alt={title} />
      </div>

      <div className="card-text">
        <h3>{title}</h3>

      <div className='tag'>
        <span>{tag}</span>
        <p>{description}</p>
      </div>

      <button onClick={onButtonClick}>{buttonText}</button>
      </div>
    </div>
  );
}

export default Card;
