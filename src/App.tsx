import { useMemo, useState } from 'react'

type ToolId = 'json' | 'base64' | 'url' | 'uuid' | 'diff'  | 'case'  | 'counter'  | 'html'
type Tool = { id: ToolId; name: string; description: string; icon: string }

const tools: Tool[] = [
  { id: 'json', name: 'JSON Formatter', description: 'Format, validate and minify JSON.', icon: '{ }' },
  { id: 'base64', name: 'Base64 Converter', description: 'Encode and decode Base64 text.', icon: 'B64' },
  { id: 'url', name: 'URL Encoder', description: 'Encode or decode URL components.', icon: '↗' },
  { id: 'uuid', name: 'UUID Generator', description: 'Generate unique version 4 identifiers.', icon: '＃' },
  { id: 'diff', name: 'Text Diff', description: 'Compare two text blocks line by line.', icon: '≠' },
  { id: 'case', name: 'Text Case Converter',  description: 'Convert text into different letter cases.', icon: 'Aa' },
  { id: 'counter', name: 'Word Counter',  description: 'Count words and characters.', icon: '123' },
  { id: 'html', name: 'HTML Entity Tool',  description: 'Encode and decode HTML entities.', icon: '</>' },
]

const sample = '{\n  "project": "DevToolkit",\n  "version": 1,\n  "features": ["format", "validate", "minify"]\n}'

function App() {
  const [active, setActive] = useState<ToolId>('json')
  const [input, setInput] = useState(sample)
  const [second, setSecond] = useState('{\n  "project": "DevToolkit",\n  "version": 2\n}')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const selected = tools.find(t => t.id === active)!

  const run = () => {
    setError(''); setNotice('')
    try {
      let result = ''
      if (active === 'json') {
        const parsed = JSON.parse(input)
        result = JSON.stringify(parsed, null, 2)
      } else if (active === 'base64') {
        result = notice === 'decode' ? decodeURIComponent(escape(atob(input))) : btoa(unescape(encodeURIComponent(input)))
      } else if (active === 'url') {
        result = notice === 'decode' ? decodeURIComponent(input) : encodeURIComponent(input)
      } else if (active === 'uuid') {
        result = Array.from({ length: 5 }, () => crypto.randomUUID()).join('\n')
      } else if (active === 'case') {
        result = input.toUpperCase()
      } else if (active === 'counter') {
        const words = input.trim()
        ? input.trim().split(/\s+/).length : 0
          result = `Words: ${words}
        Characters: ${input.length}
        Characters without spaces: ${input.replace(/\s/g, '').length}
        Lines: ${input ? input.split(/\r\n|\r|\n/).length : 0}
        Paragraphs: ${input.trim() ? input.trim().split(/\n\s*\n/).length : 0}`
      }  else if (active === 'html') {
          result = input
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;')
      }else {
        const a = input.split('\n'), b = second.split('\n')
        const max = Math.max(a.length, b.length)
        result = Array.from({ length: max }, (_, i) => {
          if (a[i] === b[i]) return `  ${a[i] ?? ''}`
          return `${a[i] === undefined ? '+' : b[i] === undefined ? '-' : '~'} ${a[i] ?? b[i]}`
        }).join('\n')
      }
      setOutput(result)
      if (active === 'json') setNotice('valid')
    } catch (e) {
      setOutput('')
      setError(e instanceof Error ? e.message : 'Unable to process this input.')
    }
  }

  const minify = () => {
    try { setOutput(JSON.stringify(JSON.parse(input))); setError(''); setNotice('minified') }
    catch (e) { setError(e instanceof Error ? e.message : 'Invalid JSON'); setOutput('') }
  }

  const copy = async () => {
    if (!output) return
    try { await navigator.clipboard.writeText(output); setNotice('copied') }
    catch { setError('Clipboard access failed. Select and copy the output manually.') }
  }

  const placeholder = useMemo(() => {
    if (active === 'base64') return 'Type text to encode, or choose Decode and paste Base64…'
    if (active === 'url') return 'Type a URL or text to encode…'
    if (active === 'uuid') return 'No input required. Click Generate.'
    if (active === 'diff') return 'Enter the original text here…'
    return 'Paste JSON here…'
  }, [active])

  const changeTool = (id: ToolId) => {
    setActive(id); setOutput(''); setError(''); setNotice('')
    setInput(id === 'json' ? sample : '')
  }

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark">D</span> DevToolkit</a>
      <span className="top-note">Free tools · Runs in your browser</span>
      <a className="github" href="https://github.com/Indrasuresh/devtoolkit" target="_blank" rel="noreferrer">View on GitHub ↗</a>
    </header>

    <main>
      <section className="hero">
        <div className="eyebrow"><span /> A LITTLE TOOLBOX FOR BUILDERS</div>
        <h1>Ship better code,<br /><span>one small tool at a time.</span></h1>
        <p>Simple, fast and free utilities for everyday development. Your text stays in your browser.</p>
      </section>

      <section className="workspace">
        <aside className="sidebar">
          <div className="side-label">TOOLS</div>
          {tools.map(tool => <button key={tool.id} className={`tool-link ${active === tool.id ? 'active' : ''}`} onClick={() => changeTool(tool.id)}>
            <span className="tool-icon">{tool.icon}</span><span><b>{tool.name}</b><small>{tool.description}</small></span>
          </button>)}
          <div className="privacy"><span>✦</span><b>Private by design</b><p>Processing happens locally in your browser. Nothing is uploaded to a server.</p></div>
        </aside>

        <section className="panel">
          <div className="panel-heading">
            <div><div className="panel-kicker">DEVELOPER UTILITIES</div><h2>{selected.name}</h2><p>{selected.description}</p></div>
            <span className="local-pill">● LOCAL</span>
          </div>
          {active === 'base64' || active === 'url' ? <div className="mode-row">
            <button className={notice !== 'decode' ? 'mode active-mode' : 'mode'} onClick={() => {setNotice('encode'); setOutput('')}}>Encode</button>
            <button className={notice === 'decode' ? 'mode active-mode' : 'mode'} onClick={() => {setNotice('decode'); setOutput('')}}>Decode</button>
          </div> : null}
          {active === 'diff' ? <label className="field-label">ORIGINAL TEXT</label> : <label className="field-label">{active === 'uuid' ? 'INPUT (NOT REQUIRED)' : 'INPUT'}</label>}
          <textarea value={input} onChange={e => setInput(e.target.value)} placeholder={placeholder} spellCheck={false} />
          {active === 'diff' && <><label className="field-label second-label">UPDATED TEXT</label><textarea value={second} onChange={e => setSecond(e.target.value)} placeholder="Enter the updated text…" spellCheck={false} /></>}
          <div className="actions">
            <button className="primary" onClick={run}>{active === 'uuid' ? 'Generate UUIDs' : active === 'diff' ? 'Compare text' : 'Process'} <span>→</span></button>
            {active === 'json' && <button className="secondary" onClick={minify}>Minify JSON</button>}
            <button className="secondary" onClick={() => {setInput(''); setOutput(''); setError(''); setNotice('')}}>Clear</button>
          </div>
          {error && <div className="error">⚠ {error}</div>}
          {output && <div className="output-wrap">
            <div className="output-head"><label className="field-label">OUTPUT</label><button className="copy" onClick={copy}>Copy output ↗</button></div>
            <pre>{output}</pre>
          </div>}
          {notice === 'valid' && !error && <div className="success">✓ Valid JSON</div>}
          {notice === 'minified' && <div className="success">✓ JSON minified</div>}
          {notice === 'copied' && <div className="success">✓ Copied to clipboard</div>}
          <div className="panel-foot">DEVTOOLKIT <span>•</span> NO ACCOUNT REQUIRED <span>•</span> OPEN SOURCE STARTER</div>
        </section>
      </section>
      <footer>Built for developers, by developers. <span>Contributions are welcome.</span></footer>
    </main>
  </div>
}

export default App
