import React from 'react';

class LifecycleComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  componentDidMount() {
    console.log('componentDidMount');
    this.fetchTodos();
  }

  fetchTodos = async () => {
    this.setState({ loading: true, error: null });
  };

  shouldComponentUpdate(nextProps, nextState) {
    console.log('shouldComponentUpdate');
    return this.state.todos !== nextState.todos;
  }

  componentDidUpdate() {
    console.log('componentDidUpdate');
  }

  componentWillUnmount() {
    console.log('componentWillUnmount');
  }

  render() {
    return <div>hello</div>;
  }
}

export default LifecycleComponent;
