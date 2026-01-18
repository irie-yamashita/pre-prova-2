import { useRef} from "react"

export default function ExempleRef () {

    const refRespsota = useRef(null)

    const highlightResposta = () => {
        if(refRespsota.current) {
            refRespsota.current.focus();
        }
    }

    return (
        <div className="flex flex-col items-center gap-4 p-5">
            <button onClick={highlightResposta} className="btn">Fes click i et diré la resposta</button>
            <div>
                <input type="text" value="a) Vue " readOnly />
                <input type="text" ref={refRespsota} value="b) React " readOnly />
                <input type="text" value="c) Svelte " readOnly />
                <input type="text" value="d) Totes les opcions són correctes " readOnly />
            </div>
        </div>

    )

}
