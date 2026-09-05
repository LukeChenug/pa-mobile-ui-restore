import React from 'react';
import { Typography, Space } from 'antd';
import s from './index.module.less';

const { Title, Text } = Typography;

// 字重映射表：Ant Design 支持的 font-weight 值与对应描述
interface IWeightItem {
  weight: number;
  label: string;
}

const FONT_WEIGHTS: IWeightItem[] = [
  { weight: 100, label: 'Thin (100)' },
  { weight: 200, label: 'Extra Light (200)' },
  { weight: 300, label: 'Light (300)' },
  { weight: 400, label: 'Regular (400)' },
  { weight: 500, label: 'Medium (500)' },
  { weight: 600, label: 'Semi Bold (600)' },
  { weight: 700, label: 'Bold (700)' },
  { weight: 800, label: 'Extra Bold (800)' },
  { weight: 900, label: 'Black (900)' },
];

const FontDemo: React.FC = () => {
  return (
    <div className={s.container}>
      <Title level={2} className={s.title}>
        字体演示 / Font Demo
      </Title>
      <Space direction="vertical" size="large" className={s.demoList}>
        {FONT_WEIGHTS.map(({ weight, label }) => (
          <div key={weight} className={s.weightItem} style={{ fontWeight: weight }}>
            <Text className={s.label}>{label}:</Text>
            <span className={s.textEn}>English: 1234567890 - The quick brown fox jumps over the lazy dog. </span>
            <span className={s.text}>
              中文：1234567890 - 微软雅黑、思源黑体、苹方等现代中文字体通常只支持部分字重。
            </span>
          </div>
        ))}
      </Space>
    </div>
  );
};

export default FontDemo;
