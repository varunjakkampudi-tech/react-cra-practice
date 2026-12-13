import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { act, within } from '@testing-library/react';
import ReactDOM from 'react-dom/client';
import '@testing-library/jest-dom';

test('the browser entry mounts into the root in the shipped HTML template', async () => {
  const markup = readFileSync(resolve('public', 'index.html'), 'utf8');
  const template = new DOMParser().parseFromString(markup, 'text/html');
  document.body.replaceChildren(...template.body.children);
  const rootElement = document.getElementById('root');
  const createRoot = ReactDOM.createRoot;
  const mountedRoots = [];
  const mount = jest.spyOn(ReactDOM, 'createRoot').mockImplementation((...args) => {
    const root = createRoot(...args);
    mountedRoots.push(root);
    return root;
  });

  try {
    expect(rootElement).not.toBeNull();
    await act(async () => {
      await import('./index');
    });
    expect(mount).toHaveBeenCalledTimes(1);
    expect(mount).toHaveBeenCalledWith(rootElement);
    expect(within(rootElement).getByText('Working')).toBeInTheDocument();
  } finally {
    await act(async () => {
      for (const root of mountedRoots) root.unmount();
    });
    mount.mockRestore();
    document.body.replaceChildren();
  }
});
