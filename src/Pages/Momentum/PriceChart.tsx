import { useEffect, useRef } from 'react';
import { createChart, LineSeries } from 'lightweight-charts';

export default function PriceChart({ closes }: { closes: [string, number][] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const chart = createChart(ref.current, { autoSize: true });
    chart.addSeries(LineSeries).setData(closes.map(([time, value]) => ({ time, value })));
    chart.timeScale().fitContent();
    return () => chart.remove();
  }, [closes]);

  return <div ref={ref} className="mo-chart" />;
}
