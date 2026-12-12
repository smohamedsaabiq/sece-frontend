
function Card(props) {
  return (
   <article className="product-card">
    <img className="product-image" src={props.image} alt={props.title} /> 
    <h2>{props.title}</h2>
    <p>{props.price}</p>
   </article>
  )
}

export default Card