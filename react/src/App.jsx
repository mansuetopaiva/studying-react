import { useState, useEffect } from 'react'

function App() {
  const [usuario, setUsuario] = useState('')
  const [dados, setDados] = useState(null)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState(null)

  useEffect(()=> {
    if (usuario === '') return

    const timer = setTimout( () => {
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
        se
      })
    })
  })
  return (
    <div>
      <h1>Busca de Usuário Github</h1>
      <input
        type="text"
        placeholder="Digite o nome do usuário"
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
      />
      <p>Você digitou: {usuario}</p>
    </div>
  )
}

export default App