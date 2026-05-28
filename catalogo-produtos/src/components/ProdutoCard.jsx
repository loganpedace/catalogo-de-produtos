import '../styles/ProdutoCard.scss'


// Componente que vai representar cada produto dentro do catálogo
function ProdutoCard(props) {
    return (
        <div className='produto-card'>
            <h3>{props.nome}</h3>
            {props.imagem && <img src={props.imagem} alt={props.nome} />}
            <p>{props.descricao}</p>
            <p>R$ {Number(props.preco).toFixed(2)}</p>
            <button onClick={props.onRemover}>Remover Catálogo</button>
        </div>
    )
}
// Comando para exportar o componente
export default ProdutoCard