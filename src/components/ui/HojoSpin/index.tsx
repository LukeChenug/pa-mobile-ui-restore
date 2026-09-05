import { Spin } from 'antd';
import styles from './index.module.less';

const HojoSpin = () => {
  return (
    <div className={styles.commonSpin}>
      <Spin size="large" />
    </div>
  );
};

export default HojoSpin;
