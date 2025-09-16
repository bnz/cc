import React from 'react';
import { connect } from 'react-redux';
import './Loader.scss';

class Loader extends React.Component {
  render() {
    return <div className="trcc-plugin-loader"></div>;
  }
}

const mapStateToProps = (state: { isLoading: any; }) => ({ loading: state.isLoading });

export default connect(mapStateToProps)(Loader);
