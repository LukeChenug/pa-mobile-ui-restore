import { useEffect } from 'react';
import { history } from 'ice';

export default function WorkspaceTaskBreakdownRedirect() {
  useEffect(() => {
    history?.replace('/desktop/workspace/task-breakdown');
  }, []);

  return null;
}
