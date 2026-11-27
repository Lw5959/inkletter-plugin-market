const source = document.querySelector('#source')
const search = document.querySelector('#search')
const status = document.querySelector('#status')
const count = document.querySelector('#count')
const list = document.querySelector('#catalog')
const retry = document.querySelector('#retry')
let plugins = []

function text(tag, content, className) {
  const element = document.createElement(tag)
  element.textContent = content
  if (className) element.className = className
  return element
}

function card(plugin) {
  const article = document.createElement('article')
  const actions = document.createElement('footer')
  actions.className = 'card-actions'
  const download = text('a', '下载', 'download')
  download.href = new URL(plugin.download, source.href)
  download.download = ''
  download.setAttribute('aria-label', '下载' + plugin.name)
  const official = /^yeyu\.([a-z-]+)$/.exec(plugin.id)
  if (official) {
    const guide = text('a', '用法与源码')
    guide.href = `https://github.com/Lw5959/inkletter-plugin-market/blob/main/examples/plugins/${official[1]}.md`
    actions.append(guide)
  }
  actions.append(download)
  article.append(
    text('h2', plugin.name),
    text('p', plugin.description),
    text('p', `${plugin.author} · v${plugin.version} · ${plugin.license}`, 'meta'),
    actions,
  )
  return article
}

function render() {
  const words = search.value.toLowerCase().trim().split(/\s+/)
  const matches = plugins.filter(plugin => {
    const details = [plugin.name, plugin.author, plugin.description, plugin.id].join(' ').toLowerCase()
    return words.every(word => details.includes(word))
  })
  list.replaceChildren(...matches.map(card))
  count.textContent = matches.length === plugins.length
    ? `${plugins.length} 个插件` : `${matches.length} / ${plugins.length} 个插件`
  status.hidden = matches.length > 0
  status.textContent = plugins.length ? '没有找到匹配的插件' : '此市场暂无插件'
}

async function load() {
  retry.hidden = true
  search.disabled = true
  status.hidden = false
  status.textContent = '正在载入插件目录…'
  try {
    const response = await fetch(source.href)
    if (!response.ok) throw new Error('无法读取目录')
    const catalog = await response.json()
    if (catalog.schemaVersion !== 1 || !Array.isArray(catalog.plugins)) throw new Error('目录格式无效')
    plugins = catalog.plugins
    render()
    search.disabled = false
  } catch {
    status.textContent = '暂时无法读取插件目录，请重试。'
    retry.hidden = false
  }
}

search.addEventListener('input', render)
retry.addEventListener('click', () => { void load() })
document.querySelector('#copy-source').addEventListener('click', async () => {
  const feedback = document.querySelector('#copy-status')
  try {
    await navigator.clipboard.writeText(source.href)
    feedback.textContent = '市场源已复制'
  } catch {
    feedback.textContent = source.href
  }
})
void load()
