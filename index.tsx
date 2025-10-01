/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'https://esm.sh/react@18.2.0';
import ReactDOM from 'https://esm.sh/react-dom@18.2.0/client';

const App = () => {
  return (
    <main>
      <header>
        <h1>Genio da Receita v2</h1>
        <p>Your application is ready to be deployed!</p>
      </header>
    </main>
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
