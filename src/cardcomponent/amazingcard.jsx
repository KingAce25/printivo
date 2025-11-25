import './cardcomponent.css'

function Amazingcard({ img, title }) {
  return (
    <div className="amazingcard">
        <img src={img} alt="" />
        <a href="/">{title}</a>
    </div>
  );
}

export default Amazingcard;