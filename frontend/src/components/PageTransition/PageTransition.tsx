import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import './PageTransition.css';

interface PageTransitionProps {
  children: React.ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const location = useLocation();
  const [displayedChildren, setDisplayedChildren] = useState(children);
  const [transitionClass, setTransitionClass] = useState('page-transition--enter');

  useEffect(() => {
    // When location changes, start exit → swap → enter cycle
    setTransitionClass('page-transition--exit');

    const timeout = setTimeout(() => {
      setDisplayedChildren(children);
      window.scrollTo(0, 0);
      setTransitionClass('page-transition--enter');
    }, 250); // half of the transition duration

    return () => clearTimeout(timeout);
  }, [location.pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={`page-transition ${transitionClass}`}>
      {displayedChildren}
    </div>
  );
}
