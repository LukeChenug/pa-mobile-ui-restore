import { useEffect } from 'react';
import { history } from 'ice';

export default function WorkspaceRedirect() {
  useEffect(() => {
    history?.replace('/workspace/card-to-code');
  }, []);

  return null;
}
