import './index.css'

const PlanetItem = props => {
  const {planet} = props
  const {name, description, imageUrl} = planet

  return (
    <div className="bg-pi">
      <img src={imageUrl} alt={name} className="img-planet" />
      <h1 className="heading-planet">{name}</h1>
      <p>{description}</p>
    </div>
  )
}

export default PlanetItem
