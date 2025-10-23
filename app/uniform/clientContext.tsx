'use client';

import {
  ClientContextComponent,
  createClientUniformContext,
  useInitUniformContext,
} from '@uniformdev/canvas-next-rsc/component';
import { ContextPlugin, enableContextDevTools } from '@uniformdev/context';

export const UniformClientContext: ClientContextComponent = ({ manifest }) => {
  useInitUniformContext(() => {
    const plugins: ContextPlugin[] = [];
    
    // Enable Context DevTools (works with server context data)
    plugins.push(enableContextDevTools());

    return createClientUniformContext({
      manifest,
      plugins,
      defaultConsent: true,
    });
  });

  return null;
};