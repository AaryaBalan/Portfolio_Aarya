import headshot from '../assets/hero.jpg'
import stripedPhoto from '../assets/aarya-striped-photo.webp'
import eventPhoto from '../assets/aarya-event-photo.webp'
import cityArt from '../assets/aarya-city.webp'
import portraitArt from '../assets/aarya-portrait.webp'
import stickerArt from '../assets/aarya_sticker.png'

const photos = [
  { src: headshot, alt: 'Aarya in a white shirt outdoors', label: 'A familiar face', shape: 'arch' },
  { src: stripedPhoto, alt: 'Aarya in a striped shirt with his hand on his hair', label: 'A little personality', shape: 'square' },
  { src: eventPhoto, alt: 'Aarya holding flowers in front of a green backdrop', label: 'Beyond the screen', shape: 'round' },
]
const illustrations = [
  { src: cityArt, alt: 'Illustrated Aarya against an orange sunset city', label: 'City portrait', shape: 'square' },
  { src: portraitArt, alt: 'Illustrated Aarya in a striped shirt at sunset', label: 'Another perspective', shape: 'arch' },
  { src: stickerArt, alt: 'Full-length illustrated sticker of Aarya', label: 'A personal touch', shape: 'sticker' },
]

export default function PortraitGallery({ illustrated = false }) {
  const images = illustrated ? illustrations : photos
  return <section className="portrait-gallery" aria-labelledby={illustrated ? 'illustration-heading' : 'photo-heading'}>
    <div className="gallery-heading reveal"><div><span className="gallery-eyebrow">{illustrated ? 'A CREATIVE SIDE' : 'THE PERSON BEHIND THE CODE'}</span><h2 id={illustrated ? 'illustration-heading' : 'photo-heading'}>{illustrated ? 'A FEW DIFFERENT SIDES.' : 'SAME ME. DIFFERENT MOMENTS.'}</h2></div><span className="gallery-decoration" aria-hidden="true">✳</span></div>
    <div className="portrait-gallery-grid">{images.map((photo, index) => <figure className={`gallery-portrait gallery-portrait-${photo.shape} reveal`} key={photo.src}><div className="gallery-image-wrap"><img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" /></div><figcaption><span>0{index + 1} / {photo.label}</span><span aria-hidden="true">↗</span></figcaption></figure>)}</div>
    {!illustrated && <a className="underlined-link gallery-about-link" href="#/about">MORE ABOUT ME ↗</a>}
  </section>
}
