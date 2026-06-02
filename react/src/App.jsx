import { useState, useEffect } from 'react'

function App() {
  const [usuario, setUsuario] = useState('')
  const [dados, setDados] = useState(null)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState(null)

  useEffect(() => {
    if (usuario === '') return

    const timer = setTimeout(() => {
      setCarregando(true)
      setErro(null)

      fetch(`https://api.github.com/users/${usuario}`)
        .then((res) => {
          if (!res.ok) throw new Error('Usuário não encontrado')
          return res.json()
        })
        .then((data) => {
          setDados(data)
          setCarregando(false)
        })
        .catch((err) => {
          setErro(err.message)
          setDados(null)
          setCarregando(false)
        })
    }, 600)

    return () => clearTimeout(timer)
  }, [usuario])

  return (
    <div>
      <h1>Busca de Usuário GitHub</h1>

      <input
        type="text"
        placeholder="Digite um usuário do GitHub"
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
      />

      {carregando && <p>Buscando...</p>}
      {erro && <p style={{ color: 'red' }}>{erro}</p>}

      {dados && (
        <div>
          <img src={dados.avatar_url} width={100} alt="avatar" />
          <h2>{dados.name}</h2>
          <p>{dados.bio}</p>
          <p>Repositórios públicos: {dados.public_repos}</p>
          <p>Seguidores: {dados.followers}</p>
        </div>
      )}
    </div>
  )
}

export default App