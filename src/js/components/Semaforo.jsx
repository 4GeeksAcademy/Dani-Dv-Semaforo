import { useState } from "react"

export const Semaforo = () => {

    const [red, setred] = useState(true)
    const [yellow, setyellow] = useState(true)
    const [green, setgreen] = useState(true)


    return (
        <>
            <div className="d-flex justify-content-center">
                <div className="top bg-black"></div>
            </div>

            <div className="d-flex justify-content-center">
                <div className="semaforo rounded p-2 bg-black">
                    <div className={`${red ? 'red' : 'red-light'}`} onClick={() => {setred(!red); setyellow(true); setgreen(true)}}></div>
                    <div className={`${yellow ? 'yellow' : 'yellow-light'}`} onClick={() => {setyellow(!yellow); setred(true); setgreen(true)}}></div>
                    <div className={`${green ? 'green' : 'green-light'}`} onClick={() => {setgreen(!green); setred(true); setyellow(true)}}></div>
                </div>
            </div>
        </>
    )
}