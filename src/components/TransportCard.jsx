export default function TransportCard({ transport }) {
  const map = {
    walking: "🚶 步行",
    transit: "🚇 地鐵",
    driving: "🚗 開車",
    bus: "🚌 公車"
  }

  return (
    <div style={{ textAlign: 'center', margin: 10 }}>
      <div>↓</div>
      <div>{map[transport.method]} {transport.duration} 分鐘</div>
      <div>↓</div>
    </div>
  )
}
