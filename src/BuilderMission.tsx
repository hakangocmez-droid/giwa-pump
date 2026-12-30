import { ArrowUpRight, CheckCircle2, ExternalLink, Share2 } from 'lucide-react'

export default function BuilderMission() {
  const shareText = encodeURIComponent('I built GIWA PUMP, a memecoin launchpad on GIWA Sepolia powered by the Ammora SDK. 🚀')
  const shareUrl = `https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent('https://github.com/hakangocmez-droid/giwa-pump')}`
  return <section className="mission-card">
    <div className="mission-copy"><div className="eyebrow">AMMORA BUILDER PROGRAM</div><h3>Build with the Ammora SDK.</h3><p>Explore the Builder Program and share your GIWA PUMP launchpad with the community.</p></div>
    <div className="mission-actions"><a className="mission-link primary" href="https://ammora.org/builders#launchpad-builder" target="_blank" rel="noreferrer">Open Builder Program <ArrowUpRight size={15} /></a><a className="mission-link secondary" href={shareUrl} target="_blank" rel="noreferrer"><Share2 size={15} /> Share your build on X</a></div>
    <div className="mission-status"><CheckCircle2 size={15} /> Testnet launchpad · GIWA Sepolia · SDK v0.4.4 <a href="https://docs.ammora.org/guides/launchpad" target="_blank" rel="noreferrer"><ExternalLink size={13} /></a></div>
  </section>
}
