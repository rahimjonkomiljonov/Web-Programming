import { useLocation } from 'react-router-dom';

// A pretend browser window, so the current route of a demo can be seen.
function Browser({ children, extra }) {
  const { pathname } = useLocation();
  return (
    <div className="browser">
      <p className="address">
        <span>Address: {pathname}</span>
        {extra}
      </p>
      <div className="screen">{children}</div>
    </div>
  );
}

export default Browser;
