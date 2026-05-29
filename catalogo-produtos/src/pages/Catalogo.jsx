// Import dos componentes
import { useState, useEffect } from 'react'
import ProdutoCard from '../components/ProdutoCard'
import ProdutoForm from '../components/ProdutoForm'
import '../styles/Catalogo.scss'

// Constante com a URL da API
const API = 'https://crudcrud.com/api/95a21554dced4dc2b9e5279ef1840c09/catalogo'

// Valida se a URL pertence ao domínio permitido
function urlValida(url) {
    const permitido = 'https://crudcrud.com'
    return url.startsWith(permitido)
}

// Componente funcional
function Catalogo() {
    const [produtos, setProdutos] = useState([])
    const [carregando, setCarregando] = useState(true)

    // Efeito que carrega os produtos quando o componente é montado
    useEffect(() => {
        if (!urlValida(API)) return
        fetch(API)
            .then(response => response.json())
            .then(data => {
                setProdutos(data)
            })
            .catch(() => {
                console.error('Erro ao carregar produtos')
            })
            .finally(() => {
                setCarregando(false)
            })
    }, [])

    // Função para adicionar um novo produto ao estado local e enviar para a API
    function adicionarProduto(produto) {
        setProdutos([...produtos, produto])
    }

    // Função para remover um produto do estado local e da API
    function removerProduto(id) {
        const url = `${API}/${id}`
        if (!urlValida(url)) return
        fetch(url, { method: 'DELETE' })
            .then(() => {
                setProdutos(produtos.filter(produto => produto._id !== id))
            })
    }

    // Comando que vai representar o componente JSX a ser renderizado
    return (
        <div className='pagina'>
            <h1>Catálogo de Produtos</h1>
            <ProdutoForm onAdicionar={adicionarProduto} />
            {carregando && <p className='carregando'>Carregando...</p>}
            {!carregando && (
                <div className="catalogo">
                    {produtos.map(produto => (
                        <ProdutoCard key={produto._id} 
                        nome={produto.nome} 
                        preco={produto.preco} 
                        descricao={produto.descricao} 
                        imagem={produto.imagem}
                        onRemover={() => removerProduto(produto._id)}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}
export default Catalogo
