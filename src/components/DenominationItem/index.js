import './index.css'

const DenominationItem = props => {
  const {denominationDetails, denominateValue} = props
  const {value} = denominationDetails
  const onIncrement = () => {
    denominateValue(value)
  }

  return (
    <li className="list-item">
      <button type="button" onClick={onIncrement} className="button">
        {value}
      </button>
    </li>
  )
}

export default DenominationItem
