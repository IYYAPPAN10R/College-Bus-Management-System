import React from 'react';
const element = React.createElement(
  'header',
  { className: 'header' },
  React.createElement(
    'h1',
    { className: 'logo' },
    'College Bus Management System'
  ),
  React.createElement(
    'nav',
    null,
    React.createElement(
      'ul',
      { className: 'nav-links' },
      React.createElement('li', null, React.createElement('a', { href: '#' }, 'Home')),
      React.createElement('li', null, React.createElement('a', { href: '#' }, 'About')),
      React.createElement('li', null, React.createElement('a', { href: '#' }, 'Contact'))
    )
  )
);
const Header = () => {
  return element;
};

export default Header;
