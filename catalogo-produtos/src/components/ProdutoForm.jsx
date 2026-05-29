import { useState, useRef } from 'react'
import '../styles/ProdutoForm.scss'

// Componente funcional
function ProdutoForm({ onAdicionar }) {
    const [form, setForm] = useState({
        nome: '',
        preco: '',
        descricao: '',
        imagem: ''
    })

    // Função para atualizar o estado do formulário
    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const [nomeArquivo, setNomeArquivo] = useState('')

    const imagemRef = useRef('')

    // Função para tratar o upload de imagem
    function handleImagem(e) {
        const file = e.target.files[0]
        if (!file) return
        setNomeArquivo(file.name)
        const reader = new FileReader()
        reader.onloadend = () => {
            imagemRef.current = reader.result
        }
        reader.readAsDataURL(file)
}

    // Função para tratar o envio do formulário
    function handleSubmit(e) {
        // Retorna o comportamento padrão do formulário
        e.preventDefault()
        if (!form.nome.trim() || !form.preco.trim() || !form.descricao.trim()) return
        const dadosForm = { ...form, imagem: imagemRef.current }
        fetch('https://crudcrud.com/api/95a21554dced4dc2b9e5279ef1840c09/catalogo', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosForm)
        })
        // resposta JSON
        .then(response => response.json())
        .then(data => {
            console.log('resposta da API:', data)
            onAdicionar(data)
            imagemRef.current = ''
            setForm({ nome: '', preco: '', descricao: '', imagem: '' })
        })
    }

    // Renderização do componente
    return (
        <form onSubmit={handleSubmit} className='form-card'>
            <input name="nome" placeholder='Produto' value={form.nome} onChange={handleChange} />
            <input name="preco" placeholder='Valor' type='number' value={form.preco} onChange={handleChange} />
            <textarea name='descricao' placeholder='Descrição' value={form.descricao} onChange={handleChange}></textarea>
            <label htmlFor="imagem">Adicione a imagem do produto
                <input id="imagem" name="imagem" type="file" accept="image/*" onChange={handleImagem} />
            </label>
            {nomeArquivo && <span>{nomeArquivo}</span>}
            <button type='submit'>Adicionar Produto</button>
        </form>
    )
}

export default ProdutoForm