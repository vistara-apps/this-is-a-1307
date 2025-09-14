export default function StatCard({ title, value, icon, trend }) {
  const isPositive = trend?.startsWith('+')
  
  return (
    <div className="glass-effect rounded-xl p-6 hover:bg-white/10 transition-colors duration-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary">
            {icon}
          </div>
          <div>
            <p className="text-caption text-text-secondary">{title}</p>
            <p className="text-heading2 text-text-primary font-semibold">{value}</p>
          </div>
        </div>
        {trend && (
          <div className={`text-sm font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {trend}
          </div>
        )}
      </div>
    </div>
  )
}