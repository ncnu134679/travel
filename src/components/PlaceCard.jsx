import { MapPin } from 'lucide-react'

export default function PlaceCard({ place }) {
  const nav = () => {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${place.latitude},${place.longitude}`,
      '_blank'
    )
  }

  return (
    <div style={{
      background: 'white',
      borderRadius: 20,
      padding: 12,
      margin: '12px 0'
    }}>
      <img src={place.image} style={{ width: '100%', borderRadius: 12 }} />
      <h2>{place.name}</h2>
      <p>{place.startTime} - {place.endTime}</p>
      <button onClick={nav}>
        🧭 導航
      </button>
    </div>
  )
}
