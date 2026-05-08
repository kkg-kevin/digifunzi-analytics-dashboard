import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

const colors = ['#2563eb', '#0f9f6e', '#d98a13', '#7c3aed', '#d84d4d']

function PieMetricChart({ data, dataKey = 'value', nameKey = 'name' }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          dataKey={dataKey}
          nameKey={nameKey}
          innerRadius="46%"
          outerRadius="74%"
          paddingAngle={3}
        >
          {data.map((entry, index) => (
            <Cell key={entry[nameKey]} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  )
}

export default PieMetricChart
