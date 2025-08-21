import React, { Component } from 'react'
import ChildrenCPM from './ChildrenCPM'

type StateTypes = {
    isShow: boolean;
};

export default class ParentCPM extends Component<object, StateTypes> {
    constructor(props: object) {
        super(props);

        this.state = {
            isShow: false,
        }
    }
    handleToggle = () => {
        this.setState((prepState) => ({
            isShow: !prepState.isShow,
        }))
    }
  render() {
    return (
      <div>
        <h2>ParentCPM</h2>
        <button onClick={this.handleToggle}>Show</button>

        {
            this.state.isShow ? (<ChildrenCPM />) : (<></>)
        }
      </div>
    )
  }
}
