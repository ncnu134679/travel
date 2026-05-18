import { places, transports } from '../data/mockData'
import PlaceCard from '../components/PlaceCard'
import TransportCard from '../components/TransportCard'

export default function HomePage() {
  return (
    <div style={{ background: '#FFF9F2', minHeight: '100vh', padding: 16 }}>
      <h1>東京自由行 Day 2</h1>

      {places.map((p, i) => (
        <div key={p.id}>
          <PlaceCard place={p} />

          {i !== places.length - 1 && (
            <TransportCard transport={transports[i]} />
          )}
        </div>
      ))}
    </div>
  )
}
