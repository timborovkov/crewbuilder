import React from 'react'
import ListOpenPositions from './ListOpenPositions'
import { connect } from 'react-redux'

const OpenPositions = (props) => {
    var {positions, hasCompany, loadingOpenPositions, loadingCompany, loadingUser} = props

    if (loadingOpenPositions || loadingUser || loadingCompany) {
        return <h1>Loading...</h1>
    } else {
        if (hasCompany) {
            return <ListOpenPositions positions={positions} />
        } else {
            return <h1>You need to create or join company before viewing open positions</h1>
        }
    }
} 

export default connect((state) => {
    return {
      positions: state.openpositions.positions,
      loadingOpenPositions: state.openpositions.loadingOpenPositions,
      loadingUser: state.user.loadingUser,
      loadingCompany: state.company.loadingCompany,
      hasCompany: state.company.userHasCompany,
    }
})(OpenPositions)