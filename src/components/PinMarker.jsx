import { Marker } from 'react-leaflet'
import { icon } from 'leaflet'

const pinIcon = icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
})

function PinMarker({ pin, onClick }) {
  return (
    <Marker
      position={[pin.lat, pin.lng]}
      icon={pinIcon}
      eventHandlers={{
        click: () => onClick(pin)
      }}
    />
  )
}

export default PinMarker