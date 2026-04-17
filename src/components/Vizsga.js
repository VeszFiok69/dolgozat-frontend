import React, {useContext} from 'react'
import { ApiContext } from '../context/ApiContext'
import Szavak from './Szavak'
import Tema from './Tema'

const Vizsga = () => {
    const {temaLista} = useContext(ApiContext);
    const {szavakLista} = useContext(ApiContext);

    return (
        <>       
            <select className="form-select" aria-label="Default select example">
                <option value>Szűrés téma szerint</option>
                {temaLista.map((item)=>(
                    <Tema
                        key={item.id}
                        tema={item}
                    />
                ))}
            </select>
            <div className="table-responsive">
                <table className="table table-stripted table-hover">
                    <thead>
                        <tr>
                            <th>Angol</th>
                            <th>Magyar</th>
                            <th>Visszajelzés</th>
                        </tr>
                    </thead>
                    <tbody>
                        {szavakLista.map((item)=>(
                            <Szavak
                                key={item.id}
                                szavak={item}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
        </> 
    )
}

export default Vizsga;