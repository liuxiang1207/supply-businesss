import React from 'react';
import UnifiedRiskConsoleView from './UnifiedRiskConsoleView';

export const MonitoringView: React.FC = () => {
  return (
    <UnifiedRiskConsoleView
      title="实时监测与预警大屏"
      subtitle="同一张世界地图承载实时监测、风险预测和处置状态，避免分栏过多造成界面碎片化。"
      accentLabel="统一控制台"
    />
  );
};
