
import { useState } from 'react';

export default function Accessibilitat() {

    const saludar = () => {
        alert("Holaaaa");
    }

    {/* Botó fals --> role='button' +  tabIndex='0' + onKeyDown */}
    const handleKey = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            saludar();
        }
    }


    {/* Desplegable personalitzat --> role="button" + tab-index + aria-expandex={true|false} + cursor:pointer */}
    const [ expandit, setExpandit ] = useState(false)
    const handleKeyExanded = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleExpanded();
        }
    }

    const toggleExpanded = () => setExpandit(!expandit);





    return (
        <>
            {/* Botó amb només ICONA (title opcional)*/}
            <button aria-label="Guardar" title="Guardar" className="btn">
                <img src="/images/icons/save.svg" alt="Icon guardar" className="text-white" />
            </button>

            {/* Botó fals --> role='button' +  tabIndex='0' + onKeyDown */}
            <div 
                role="button"
                tabIndex="0"
                className="btn"
                onClick={saludar}
                onKeyDown={handleKey}
            >
                Botó fals ji ji
            </div>


            {/* Desplegable personalitzat --> role="button" + tab-index + aria-expandex={true|false} + cursor:pointer */}
            <div>
                <div 
                    role="button"
                    tabIndex="0"
                    className="btn"
                    onClick={toggleExpanded}
                    onKeyDown={handleKeyExanded}
                    aria-expanded={expandit}
                >
                    Fes click per veure contingut secret
                </div>
                { expandit && <p>Text super ultra secret shhhhhh!</p> }
            </div>

        </>
    )
}