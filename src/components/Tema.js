

const Tema = ({tema}) => {
    return (
        <>
            <option value={tema.id}>{tema.temanev}</option>
        </>
    )
}

export default Tema;