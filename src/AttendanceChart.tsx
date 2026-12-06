import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const tooltipStyle = {
  background: '#151515',
  border: '1px solid #292929',
  borderRadius: '6px',
  color: '#F2F2F2',
  fontSize: '0.82rem',
}

export default function AttendanceChart({ history }: { history: { day: string; visits: number }[] }) {
  return (
    <div className="chart">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={history}>
          <CartesianGrid vertical={false} stroke="#292929" />
          <XAxis dataKey="day" stroke="#A1A1AA" tick={{ fill: '#A1A1AA', fontSize: 12 }} />
          <YAxis allowDecimals={false} stroke="#A1A1AA" tick={{ fill: '#A1A1AA', fontSize: 12 }} width={28} />
          <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: '#FF8533' }} />
          <Area
            type="monotone"
            dataKey="visits"
            name="Check-ins"
            stroke="#FF5C00"
            strokeWidth={2.2}
            fill="#FF5C00"
            fillOpacity={0.22}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function ComparisonBarChart({ items, unit = '' }: { items: { label: string; amount: number }[]; unit?: string }) {
  return (
    <div className="chart">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={items}>
          <CartesianGrid vertical={false} stroke="#292929" />
          <XAxis dataKey="label" stroke="#A1A1AA" tick={{ fill: '#A1A1AA', fontSize: 12 }} />
          <YAxis allowDecimals={false} stroke="#A1A1AA" tick={{ fill: '#A1A1AA', fontSize: 12 }} width={52} />
          <Tooltip
            formatter={value => unit + Number(value ?? 0).toLocaleString('en-IN')}
            contentStyle={tooltipStyle}
            itemStyle={{ color: '#FF8533' }}
          />
          <Bar dataKey="amount" fill="#FF5C00" radius={[4, 4, 0, 0]} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
