import { useEffect } from 'react';
import { history } from 'ice';

const DEFAULT_ROUTE_PATH = '/my/personal-center';

export function pageConfig() {
  return {
    title: '页面工作台',
  };
}

export default function IndexPage() {
  useEffect(() => {
    history?.replace(DEFAULT_ROUTE_PATH);
  }, []);

  return null;
}
