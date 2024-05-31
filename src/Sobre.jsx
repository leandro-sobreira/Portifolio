import './globals.css';
import './Sobre.css';

import { useState } from "react";

let tes = 0;

function Sobre() {

    const [Test, setTest] = useState()

    function Mostrar(e){
        e.preventDefault()
        tes++
        setTest(tes)
        console.log(`Testando ${Test}`);
    }

    function Limpar(){
        setTest('')
        tes=0
    }

    return (
    
        

    );
}

export default Sobre;