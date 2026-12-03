export default function StatCard({ value, label, className = '' }) {
  return (
    <div className={`rounded-[20px] bg-[rgba(88,148,37,0.18)] p-6 ${className}`}>
      <p className="font-black text-[clamp(28px,3.1vw,40px)] leading-none tracking-[6px] text-[#303f23]">{value}</p>
      <p className="mt-4 text-[clamp(15px,1.75vw,22.75px)] leading-snug tracking-[3.4px] text-[#3b4234]">{label}</p>
    </div>
  )
}
