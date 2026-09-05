import React from 'react';
import HojoButton from '@/components/ui/HojoButton';

type Props = Omit<React.ComponentProps<typeof HojoButton>, 'size'>;

/** 声纹 sheet 底部主操作：HojoButton large（44px）；圆角与颜色走组件内 var(--radius-comp1) / 主题 token */
export function VoiceprintSheetPrimaryButton(props: Props) {
  return <HojoButton {...props} size="large" />;
}
