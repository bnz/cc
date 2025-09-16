import { createContext, Dispatch, SetStateAction, useContext, useState } from "react"

type ContextType = {
    foo: number
    setFoo: Dispatch<SetStateAction<number>>
}

const Context = createContext<ContextType | undefined>(undefined)

function useC() {
    return useContext(Context)
}

export function Test() {
    const [foo, setFoo] = useState<number>(1)

    return (
        <Context.Provider value={{
            foo, setFoo,
        }}>
            <Content />
        </Context.Provider>
    )
}

function Content() {
    const { foo, setFoo } = useC()

    return (
        <>
            <div>Content: {foo}</div>
            <button onClick={function () {
                setFoo(function (prevState) {
                    return prevState + 1
                })
            }}>inc
            </button>
        </>
    )
}
