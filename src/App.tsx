import { useMemo, useState } from 'react'
import { ArrowDown, ArrowUpRight, BarChart3, ChevronDown, CircleHelp, Copy, ExternalLink, Flame, Menu, Plus, Search, Settings2, ShieldCheck, Sparkles, Wallet, X } from 'lucide-react'
import { buildPreview, verifyGiwaDeployment } from './lib/ammora'
import BuilderMission from './BuilderMission'
import './mission.css'

const tokens = [
  { symbol: 'MORA', name: 'Moralume', price: '0.00042', change: '+24.8%', volume: '278.36', color: 'violet', icon: 'M' },
  { symbol: 'NORI', name: 'NORI GIWA', price: '0.00108', change: '+18.4%', volume: '195.27', color: 'orange', icon: 'N' },
  { symbol: 'NUMEN', name: 'NUMEN CASH', price: '0.00077', change: '+12.1%', volume: '995.98', color: 'blue', icon: 'N' },
  { symbol: 'ANV', name: 'Anvora', price: '0.00013', change: '+9.6%', volume: '3.06', color: 'cyan', icon: 'A' },
]

function App() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null)
  const [walletError, setWalletError] = useState<string | null>(null)
  const connected = walletAddress !== null
  const [active, setActiveState] = useState('Discover')
  const setActive = (item: string) => {
    setActiveState(item)
    const target = item === 'Leaderboard' ? document.querySelector('.section-head') : item === 'My launches' ? document.querySelector('.builder-banner') : document.querySelector('.hero')
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const [side, setSide] = useState<'buy' | 'sell'>('buy')
  const [amount, setAmount] = useState('0.10')
  const [selected, setSelected] = useState(tokens[0])
  const [showLaunch, setShowLaunch] = useState(false)
  const [preview, setPreview] = useState(false)
  const [copied, setCopied] = useState(false)

  const estimated = useMemo(() => (Number(amount || 0) / Number(selected.price)).toFixed(2), [amount, selected])
  const openPreview = async () => { await verifyGiwaDeployment(); setPreview(true) }
  const connectWallet = async () => {
    setWalletError(null)
    const ethereum = window.ethereum
    if (!ethereum) { setWalletError('MetaMask veya uyumlu bir EVM cüzdanı bulunamadı.'); return }
    try {
      const accounts = await ethereum.request({ method: 'eth_requestAccounts' }) as string[]
      const chainId = `0x${91342..toString(16)}`
      try { await ethereum.request({ method: 'wallet_switchEthereumChain', params: [{ chainId }] }) }
      catch (switchError: unknown) {
        if ((switchError as { code?: number }).code === 4902) await ethereum.request({ method: 'wallet_addEthereumChain', params: [{ chainId, chainName: 'GIWA Sepolia', nativeCurrency: { name: 'GIWA ETH', symbol: 'ETH', decimals: 18 }, rpcUrls: ['https://sepolia-rpc.giwa.io'], blockExplorerUrls: ['https://sepolia-explorer.giwa.io'] }] })
        else throw switchError
      }
      setWalletAddress(accounts[0] ?? null)
    } catch (error) { setWalletError(error instanceof Error ? error.message : 'Cüzdan bağlantısı reddedildi.') }
  }
  const navigate = (item: string) => {
    setActive(item)
    document.getElementById(item === 'Leaderboard' ? 'markets' : item === 'My launches' ? 'builder' : 'discover')?.scrollIntoView({ behavior: 'smooth' })
  }
  const copyAddress = async () => { await navigator.clipboard?.writeText('0x7A2f...91cE'); setCopied(true); setTimeout(() => setCopied(false), 1500) }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">✦</div><span>GIWA<span className="brand-pump">PUMP</span></span></div>
      <div className="network-pill"><span className="live-dot" /> GIWA Sepolia <ChevronDown size={14} /></div>
      <nav>
        {['Discover', 'My launches', 'Leaderboard'].map(item => <button className={active === item ? 'nav-item active' : 'nav-item'} onClick={() => navigate(item)} key={item}><span className="nav-icon">{item === 'Discover' ? <Sparkles size={17} /> : item === 'My launches' ? <Flame size={17} /> : <BarChart3 size={17} />}</span>{item}</button>)}
      </nav>
      <div className="side-bottom"><a className="help-row" href="https://docs.ammora.org/guides/launchpad" target="_blank" rel="noreferrer"><CircleHelp size={17} /> Builder docs <ExternalLink size={13} /></a><div className="sdk-note"><span>Powered by Ammora</span><strong>SDK v0.4.4</strong></div></div>
    </aside>
    <main className="main-content">
      <header className="topbar"><div className="mobile-brand">✦ GIWA<span>PUMP</span></div><div className="search"><Search size={17} /><span>Search tokens, launches...</span><kbd>/</kbd></div><button className="connect" onClick={connectWallet}><Wallet size={16} />{walletAddress ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}` : 'Connect wallet'}</button><button className="icon-btn"><Menu size={18} /></button></header>
      <div className="page-wrap">
        <BuilderMission />
        <section className="hero"><div><div className="eyebrow"><span className="pulse" /> THE MEMECOIN LAUNCHPAD ON GIWA</div><h1>Find the next<br /><em>100x</em> coin.</h1><p>Discover, trade, and launch tokens on the fastest-growing testnet ecosystem.</p><div className="hero-actions"><button className="primary" onClick={() => setShowLaunch(true)}><Plus size={17} /> Launch a token</button><button className="secondary" onClick={() => setActive('Leaderboard')}>Explore launches <ArrowUpRight size={16} /></button></div></div><div className="hero-art"><div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbital-center">✦</div><div className="floating-tag tag-one">$MORA <span>+24.8%</span></div><div className="floating-tag tag-two">$NORI <span>+18.4%</span></div></div></section>
        <section className="stats"><div><span>24h volume</span><strong>1,473.28 <small>WETH</small></strong><i>+18.6%</i></div><div><span>Tokens launched</span><strong>2,408</strong><i>+126 this week</i></div><div><span>Graduated markets</span><strong>84</strong><i>+9 this week</i></div><div className="chain-stat"><span>Built on</span><strong><span className="chain-logo">✦</span> GIWA</strong><i>Sepolia testnet</i></div></section>
        <section className="section-head"><div><div className="eyebrow">LIVE MARKETS</div><h2>Trending on GIWA</h2></div><button className="view-all" onClick={() => setActive('Leaderboard')}>View all <ArrowUpRight size={15} /></button></section>
        <section className="content-grid"><div className="token-list">{tokens.map((token, index) => <button className={selected.symbol === token.symbol ? 'token-row selected' : 'token-row'} key={token.symbol} onClick={() => setSelected(token)}><span className={'token-icon ' + token.color}>{token.icon}</span><span className="token-name"><strong>{token.name}</strong><small>${token.symbol}</small></span><span className="token-price"><strong>${token.price}</strong><small>{token.change}</small></span><span className="sparkline"><span style={{height: `${35 + index * 8}%`}} /><span style={{height: `${50 + index * 4}%`}} /><span style={{height: `${42 + index * 12}%`}} /><span style={{height: `${70 - index * 3}%`}} /><span style={{height: '82%'}} /></span><span className="token-volume"><small>24h volume</small><strong>{token.volume} WETH</strong></span><ArrowUpRight className="row-arrow" size={17} /></button>)}</div>
          <div className="trade-card"><div className="trade-card-head"><div><span className="eyebrow">QUICK TRADE</span><h3><span className={'token-icon mini ' + selected.color}>{selected.icon}</span>{selected.symbol}</h3></div><button className="icon-btn"><Settings2 size={17} /></button></div><div className="tabs"><button className={side === 'buy' ? 'buy active' : 'buy'} onClick={() => setSide('buy')}>Buy</button><button className={side === 'sell' ? 'sell active' : 'sell'} onClick={() => setSide('sell')}>Sell</button></div><div className="balance-line"><span>Amount</span><span>Balance: <b>{connected ? '0.84' : '—'} WETH</b></span></div><div className="amount-input"><input value={amount} onChange={e => setAmount(e.target.value)} inputMode="decimal" /><span>WETH</span></div><div className="quick-amounts">{['0.05', '0.10', '0.25', 'MAX'].map(value => <button key={value} onClick={() => value !== 'MAX' && setAmount(value)}>{value}</button>)}</div><div className="receive-line"><span>{side === 'buy' ? 'You receive' : 'You sell'}</span><strong>{estimated} {selected.symbol}</strong></div><div className="trade-detail"><span>Price impact <b>0.42%</b></span><span>Platform fee <b>1.50%</b></span><span>Network <b>GIWA Sepolia</b></span></div><button className="trade-btn" onClick={openPreview}>{side === 'buy' ? 'Preview buy' : 'Preview sell'} <ArrowUpRight size={16} /></button><p className="preview-note"><ShieldCheck size={14} /> Signature required only after review</p></div></section>
        <section className="builder-banner"><div className="builder-icon">✦</div><div><div className="eyebrow">FOR BUILDERS</div><h3>Launch your own memecoin economy.</h3><p>Set your fee. Bring your community. Build on GIWA.</p></div><button className="secondary" onClick={() => setShowLaunch(true)}>Open builder <ArrowUpRight size={16} /></button></section>
        <footer><span>GIWA PUMP <i>•</i> Ammora SDK v0.4.4</span><span>Testnet only <i>•</i> <a href="https://docs.ammora.org/guides/launchpad" target="_blank">Docs</a></span></footer>
      </div>
    </main>
    {preview && <div className="modal-backdrop" onClick={() => setPreview(false)}><div className="modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setPreview(false)}><X size={18} /></button><div className="eyebrow">TRANSACTION PREVIEW</div><h2>{side === 'buy' ? 'Buy' : 'Sell'} {selected.symbol}</h2><p className="modal-sub">Review the exact plan before your wallet is asked to sign.</p><div className="preview-box"><div><span>Network</span><strong>GIWA Sepolia <small>91342</small></strong></div><div><span>Input</span><strong>{amount} WETH</strong></div><div><span>Estimated output</span><strong>{estimated} {selected.symbol}</strong></div><div><span>Owner fee</span><strong>1.50%</strong></div><div><span>Status</span><strong className="unsigned">Unsigned preview</strong></div></div><button className="trade-btn" onClick={() => setPreview(false)}>Connect wallet to continue <Wallet size={16} /></button><p className="modal-foot"><ShieldCheck size={14} /> No transaction has been submitted</p></div></div>}
    {showLaunch && <div className="modal-backdrop" onClick={() => setShowLaunch(false)}><div className="modal launch-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setShowLaunch(false)}><X size={18} /></button><div className="eyebrow">BUILDER MODE</div><h2>Create your launchpad</h2><p className="modal-sub">Configure your operator profile. Launch creation stays in preview until you explicitly confirm.</p><label>Launchpad name<input className="field" value="GIWA PUMP" readOnly /></label><label>Owner fee rate<select className="field" defaultValue="1.5"><option value="1">1%</option><option value="1.5">1.5%</option><option value="2">2%</option></select></label><div className="builder-check"><ShieldCheck size={16} /><span>GIWA Sepolia · SDK 0.4.4 · approved presets only</span></div><button className="trade-btn" onClick={() => setShowLaunch(false)}>Save builder settings <ArrowUpRight size={16} /></button></div></div>}
  </div>
}

export default App
