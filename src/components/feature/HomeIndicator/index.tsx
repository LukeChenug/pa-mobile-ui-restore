import React from 'react';
import s from './index.module.less';

interface IHomeIndicatorProps {
  theme?: 'light' | 'dark';
}

const HomeIndicator: React.FC<IHomeIndicatorProps> = ({ theme = 'dark' }) => {
  return (
    <div className={`${s.homeIndicator} ${theme === 'light' ? s.homeIndicatorLight : s.homeIndicatorDark}`} />
  );
};

export default HomeIndicator;
