import type { SVGProps } from 'react';

export interface IPaSystemIconProps extends Omit<SVGProps<SVGSVGElement>, 'width' | 'height'> {
  /**
   * 输出尺寸（px）：根 `<svg>` 的宽、高均为 `size`（正方形占位）。
   * `viewBox` 非 1:1 时图形在框内等比居中（`preserveAspectRatio="xMidYMid meet"`），可能略有留白。
   * 默认与 `defaults.ts` 中 `PA_SYSTEM_ICON_DEFAULT_SIZE`（24）一致；业务按需传入。
   * 色：根节点默认 `--icon-primary`（`PaSystemIconRoot`），业务用 `className` / `style` 覆盖。
   */
  size?: number;
}
