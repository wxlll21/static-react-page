import React from 'react';

function Header() {
  return (
    <header style={styles.header}>
      <h1>The Tortoise and the Hare</h1>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: '#4CAF50',
    color: 'white',
    padding: '30px',
    textAlign: 'center',
    fontSize: '24px',
    borderBottom: '5px solid #45a049'
  }
};

export default Header;