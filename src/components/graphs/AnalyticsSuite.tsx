import { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { FAILOVER_NODES, FUNNEL_METRICS, LATENCY_SERIES } from '../../data/registries';

type LatencyView = 'latency' | 'outcomes';

export function AnalyticsSuite() {
  const [latencyView, setLatencyView] = useState<LatencyView>('latency');
  const [selectedRailId, setSelectedRailId] = useState<string>(FAILOVER_NODES[0].id);

  const selectedRail =
    FAILOVER_NODES.find((rail) => rail.id === selectedRailId) ?? FAILOVER_NODES[0];

  return (
    <section id="analytics" className="border-b border-[#DEDCD3] bg-[#FAF9F6] scroll-mt-16">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="max-w-[68ch] mb-10">
          <p className="text-[13px] font-medium text-[#66665F] mb-2">
            Modeled Benchmarks &amp; Adapter Resilience
          </p>
          <h1 className="font-display font-bold text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.08] tracking-[-0.025em] text-[#1A1A1A] mb-3">
            Target latency profile and circuit-breaker failover drills.
          </h1>
          <p className="text-[15.5px] leading-[1.65] text-[#4B4B46]">
            Representative fixture projections comparing document-only OCR pipelines against VeriGrid adapter workflows for The Gambia (Phase 1) and planned Senegal / Liberia expansion corridors. Live uptime metrics will replace fixture figures after formal MoUs enter production.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          <div className="lg:col-span-7 bg-white border border-[#DEDCD3] rounded-xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="font-display font-semibold text-[18px] text-[#1A1A1A] leading-snug">
                  {latencyView === 'latency'
                    ? 'Target Latency: Adapter vs. OCR'
                    : 'Modeled Outcomes Across 24 Hours (%)'}
                </h3>
                <p className="text-[13px] text-[#66665F] mt-0.5">
                  {latencyView === 'latency'
                    ? 'Representative response time in ms · Target median under 380 ms'
                    : 'Illustrative pass, review, and fail shares by window'}
                </p>
              </div>

              <div
                className="inline-flex items-center gap-1 p-1 bg-[#F0EFEA] border border-[#DEDCD3] rounded-md w-fit shrink-0"
                role="tablist"
                aria-label="Chart metric view"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={latencyView === 'latency'}
                  onClick={() => setLatencyView('latency')}
                  className={`px-3 py-1.5 text-[12.5px] font-medium rounded-sm whitespace-nowrap transition-colors cursor-pointer ${
                    latencyView === 'latency'
                      ? 'bg-[#1A1A1A] text-white'
                      : 'text-[#4B4B46] hover:text-[#1A1A1A]'
                  }`}
                >
                  p50 / p95 Target
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={latencyView === 'outcomes'}
                  onClick={() => setLatencyView('outcomes')}
                  className={`px-3 py-1.5 text-[12.5px] font-medium rounded-sm whitespace-nowrap transition-colors cursor-pointer ${
                    latencyView === 'outcomes'
                      ? 'bg-[#1A1A1A] text-white'
                      : 'text-[#4B4B46] hover:text-[#1A1A1A]'
                  }`}
                >
                  Pass / Review / Fail
                </button>
              </div>
            </div>

            <div className="h-[290px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                {latencyView === 'latency' ? (
                  <LineChart
                    data={LATENCY_SERIES}
                    margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E6DF" vertical={false} />
                    <XAxis
                      dataKey="window"
                      tick={{ fontSize: 11.5, fill: '#66665F', fontFamily: 'JetBrains Mono' }}
                      axisLine={{ stroke: '#DEDCD3' }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 11.5, fill: '#66665F', fontFamily: 'JetBrains Mono' }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `${v >= 1000 ? `${(v / 1000).toFixed(1)}s` : `${v}ms`}`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1A1A1A',
                        borderColor: '#353531',
                        borderRadius: '8px',
                        color: '#FAF9F6',
                        fontSize: '12px',
                        fontFamily: 'JetBrains Mono',
                      }}
                      formatter={(value: unknown, name: unknown) => [
                        `${Number(value).toLocaleString()} ms`,
                        String(name),
                      ]}
                    />
                    <Legend
                      wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
                      iconType="line"
                    />
                    <Line
                      type="monotone"
                      dataKey="registryP50"
                      name="Adapter Target p50"
                      stroke="#FF5E2B"
                      strokeWidth={2.4}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="registryP95"
                      name="Adapter Target p95"
                      stroke="#D99B26"
                      strokeWidth={2}
                      strokeDasharray="4 4"
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="ocrP50"
                      name="Document OCR p50"
                      stroke="#66665F"
                      strokeWidth={1.8}
                      dot={false}
                    />
                  </LineChart>
                ) : (
                  <AreaChart
                    data={LATENCY_SERIES}
                    margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E6DF" vertical={false} />
                    <XAxis
                      dataKey="window"
                      tick={{ fontSize: 11.5, fill: '#66665F', fontFamily: 'JetBrains Mono' }}
                      axisLine={{ stroke: '#DEDCD3' }}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, 100]}
                      tick={{ fontSize: 11.5, fill: '#66665F', fontFamily: 'JetBrains Mono' }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `${v}%`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1A1A1A',
                        borderColor: '#353531',
                        borderRadius: '8px',
                        color: '#FAF9F6',
                        fontSize: '12px',
                        fontFamily: 'JetBrains Mono',
                      }}
                      formatter={(value: unknown, name: unknown) => [
                        `${Number(value).toFixed(1)}%`,
                        String(name),
                      ]}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                    <Area
                      type="monotone"
                      dataKey="passRate"
                      name="Pass"
                      stackId="1"
                      stroke="#1A1A1A"
                      fill="#1A1A1A"
                      fillOpacity={0.85}
                    />
                    <Area
                      type="monotone"
                      dataKey="reviewRate"
                      name="Review"
                      stackId="1"
                      stroke="#D99B26"
                      fill="#D99B26"
                      fillOpacity={0.82}
                    />
                    <Area
                      type="monotone"
                      dataKey="failRate"
                      name="Fail"
                      stackId="1"
                      stroke="#FF5E2B"
                      fill="#FF5E2B"
                      fillOpacity={0.9}
                    />
                  </AreaChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#DEDCD3] rounded-xl p-6 flex flex-col justify-between">
            <div className="mb-4">
              <h3 className="font-display font-semibold text-[18px] text-[#1A1A1A]">
                Funnel &amp; Fraud Impact (Target Model)
              </h3>
              <p className="text-[13px] text-[#66665F] mt-0.5">
                Manual document checks vs. registry-backed onboarding (%)
              </p>
            </div>

            <div className="h-[235px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={FUNNEL_METRICS}
                  layout="vertical"
                  margin={{ top: 4, right: 16, left: 4, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8E6DF" horizontal={false} />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    tick={{ fontSize: 11, fill: '#66665F', fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#DEDCD3' }}
                    tickLine={false}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <YAxis
                    type="category"
                    dataKey="stage"
                    width={126}
                    tick={{ fontSize: 11.5, fill: '#1A1A1A' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1A1A1A',
                      borderColor: '#353531',
                      borderRadius: '8px',
                      color: '#FAF9F6',
                      fontSize: '12px',
                      fontFamily: 'JetBrains Mono',
                    }}
                    formatter={(value: unknown, name: unknown) => [
                      `${Number(value)}%`,
                      String(name),
                    ]}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '6px' }} />
                  <Bar
                    dataKey="beforeUnified"
                    name="Before"
                    fill="#CFCBC0"
                    radius={[0, 3, 3, 0]}
                    barSize={10}
                  />
                  <Bar
                    dataKey="afterUnified"
                    name="Target w/ VeriGrid"
                    fill="#FF5E2B"
                    radius={[0, 3, 3, 0]}
                    barSize={10}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#DEDCD3] mt-4">
              {FUNNEL_METRICS.map((item) => (
                <div key={item.stage}>
                  <div className="font-mono text-[14px] font-semibold text-[#1A1A1A] tabular-nums">
                    {item.deltaLabel}
                  </div>
                  <div className="text-[11.5px] text-[#66665F] leading-snug">
                    {item.stage.split(' ').slice(0, 2).join(' ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#DEDCD3] rounded-xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-[#DEDCD3]">
            <div>
              <h3 className="font-display font-semibold text-[18px] text-[#1A1A1A]">
                Corridor Adapter Failover Waterfall (Sandbox Drills)
              </h3>
              <p className="text-[13px] text-[#66665F] mt-0.5">
                Inspect circuit-breaker transitions across The Gambia Phase 1 fixtures and planned Senegal / Liberia expansion adapters.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-[12px] text-[#4B4B46]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#1A1A1A]" aria-hidden="true" />
                Fixture / adapter step
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#D99B26]" aria-hidden="true" />
                Simulated spike / breaker
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#FF5E2B]" aria-hidden="true" />
                Fallback drill served
              </span>
            </div>
          </div>

          <div className="divide-y divide-[#DEDCD3]">
            {FAILOVER_NODES.map((rail) => {
              const isSelected = rail.id === selectedRailId;
              const statusLabel =
                rail.status === 'rerouted'
                  ? 'Rerouted Drill'
                  : rail.status === 'planned'
                  ? 'Planned'
                  : 'Fixture';
              return (
                <button
                  key={rail.id}
                  type="button"
                  onClick={() => setSelectedRailId(rail.id)}
                  className={`w-full text-left py-4 px-3 -mx-3 rounded-lg grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#F0EFEA]/90' : 'hover:bg-[#FAF9F6]'
                  }`}
                >
                  <div className="md:col-span-3">
                    <div className="font-medium text-[14px] text-[#1A1A1A]">
                      {rail.corridor}
                    </div>
                    <div className="text-[12px] text-[#66665F] truncate">
                      {rail.railName}
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <div className="relative h-6 rounded bg-[#F0EFEA] overflow-hidden border border-[#DEDCD3]">
                      {rail.timeline.map((seg) => {
                        const colorClass =
                          seg.phase === 'healthy'
                            ? 'bg-[#1A1A1A]'
                            : seg.phase === 'spike' || seg.phase === 'breaker'
                            ? 'bg-[#D99B26]'
                            : 'bg-[#FF5E2B]';
                        return (
                          <div
                            key={seg.offsetLabel}
                            style={{
                              left: `${seg.startPct}%`,
                              width: `${seg.widthPct}%`,
                            }}
                            className={`absolute top-1 bottom-1 rounded-xs ${colorClass}`}
                            title={`${seg.offsetLabel}: ${seg.note}`}
                          />
                        );
                      })}
                    </div>
                  </div>

                  <div className="md:col-span-4 flex flex-wrap items-center md:justify-end gap-x-4 gap-y-1 text-[12px] font-mono tabular-nums">
                    <span
                      className={
                        rail.status === 'rerouted'
                          ? 'text-[#B43B14] font-semibold'
                          : rail.status === 'planned'
                          ? 'text-[#8A5E08] font-medium'
                          : 'text-[#4B4B46]'
                      }
                    >
                      {statusLabel}
                    </span>
                    <span className="text-[#1A1A1A] font-medium">
                      {rail.latencyMs} ms
                    </span>
                    <span className="text-[#66665F] whitespace-nowrap">
                      {rail.readinessLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-[#DEDCD3] grid grid-cols-1 md:grid-cols-3 gap-4 text-[13px]">
            {selectedRail.timeline.map((step) => (
              <div key={step.offsetLabel} className="bg-[#FAF9F6] border border-[#DEDCD3] rounded-lg p-3.5">
                <div className="font-mono text-[12px] font-semibold text-[#1A1A1A] tabular-nums mb-1">
                  {selectedRail.corridor} · {step.offsetLabel}
                </div>
                <p className="text-[#4B4B46] leading-snug">{step.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
