import {Component} from 'react'
import DenominationItem from '../DenominationItem'
import './index.css'

class CashWithdrawal extends Component {
  state = {balance: 2000}

  denominateValue = value => {
    this.setState(prevState => ({
      balance: prevState.balance - value,
    }))
  }

  render() {
    const {denominationsList} = this.props
    const {balance} = this.state
    const name = 'Sarah Williams'
    const initial = name.slice(0, 1)
    return (
      <div className="bg-container">
        <div className="container">
          <div className="profile-container">
            <p className="profile">{initial}</p>
            <h1 className="profile-name">{name}</h1>
          </div>
          <div className="balance-container">
            <p className="description">Your Balance</p>
            <p className="amount">
              {balance} <br /> <span className="rupees-text">In Rupees</span>
            </p>
          </div>
          <div className="withdrawal-container">
            <p className="text">Withdraw</p>
            <p className="description">CHOOSE SUM (IN RUPEES)</p>
            <ul className="list-container">
              {denominationsList.map(each => (
                <DenominationItem
                  denominationDetails={each}
                  key={each.id}
                  denominateValue={this.denominateValue}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default CashWithdrawal
