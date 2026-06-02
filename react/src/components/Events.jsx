import React from "react";

const Events = () => {
    const handleClick = () => {
        console.log("Excutou");
    };
// funçao de renderização
const renderSomething = (x) => { 
        if(x) {
                return <h1>Renderizando isso</h1>
                    } else {
                            return <h1>Também posso renderizar isso</h1>
                                }
                                }
}

    return (
        <div>
            <div>
                <button onClick={() => console.log('Testando um evento')}>Clique aqui</button>
            </div>
            <div>
                {/* evento com função */}
                <button onClick={handleClick}>Clique aqui - com função</button>
            </div>
            {/* função com render */}
            {renderSomething(true)}
            {renderSomething(false)}
        </div>
    )
}


export default Events;