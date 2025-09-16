import React from 'react';
import { Link } from 'react-router-dom';

class NotFound extends React.Component {
  render() {
    return (
      <div>
        <p style={{ textAlign: 'center' }}>
          <Link to="/">Go to Home </Link>
        </p>
        <img src="../assets/images/not-found.jpg" alt="Not Found" />
      </div>
    );
  }
}
export default NotFound;
