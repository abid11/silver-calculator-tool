import { renderToString } from 'react-dom/server';
import App from './App.tsx';

export function render(path: string): string {
  return renderToString(<App initialPath={path} />);
}
