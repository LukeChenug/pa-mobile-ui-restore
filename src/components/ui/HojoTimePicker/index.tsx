import { PickerView } from 'antd-mobile';
import s from './index.module.less';

export interface IHojoTimePickerProps {
  /** 当前选中的时间值，格式为 [小时, 分钟]，例如 ['15', '00'] */
  value: string[];
  /** 时间变化回调 */
  onChange: (value: string[]) => void;
  /** 自定义类名 */
  className?: string;
}

// 生成时间选项
const generateTimeOptions = () => {
  const hours = Array.from({ length: 24 }, (_, i) => ({
    label: i.toString().padStart(2, '0'),
    value: i.toString().padStart(2, '0'),
  }));
  const minutes = Array.from({ length: 12 }, (_, i) => ({
    label: (i * 5).toString().padStart(2, '0'),
    value: (i * 5).toString().padStart(2, '0'),
  }));
  return [hours, minutes];
};

// 时间选择列
const timeColumns = generateTimeOptions();

export function HojoTimePicker({ value, onChange, className }: IHojoTimePickerProps) {
  const handleChange = (val: (string | null)[]) => {
    const timeValue = val.map(v => v || '00') as string[];
    onChange(timeValue);
  };

  return (
    <div className={`${s.timePickerContainer} ${className || ''}`}>
      <PickerView
        columns={timeColumns}
        value={value}
        onChange={handleChange}
      />
    </div>
  );
}
