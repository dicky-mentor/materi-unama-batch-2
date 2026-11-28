import React from 'react';

export class GreetingWithClass extends React.Component {
  state = {
    age: 42,
  };

  handleAgeChange = () => {
    this.setState({
      age: this.state.age + 1,
    });
  };

  static defaultProps = {
    name: 'John',
  };

  render() {
    return (
      <>
        <h1>Hello, {this.props.name}</h1>
        <button onClick={this.handleAgeChange}>Klik</button>

        <p>{this.state.age}</p>
      </>
    );
  }
}
