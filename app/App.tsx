import { StrictMode, useEffect } from 'react';
import AppNavigation from './AppNavigation';
import configureSpatialNavigation from '@lib/remote-control/configureSpatialNavigation';

configureSpatialNavigation();

export default function App() {
  return (
    // <StrictMode>
    <AppNavigation />
    // </StrictMode>
  );
}
