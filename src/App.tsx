import { useState } from "react"
import { BrowserRouter } from "react-router-dom"
import { AppRoutes } from "./routes"
import { ThemeProvider } from "@mui/styles"
import { LightTheme, DarkTheme } from "./theme/ThemeConfig"
import { STANDALONE } from "./constants"
import { getPluginParams } from "./components/User/getPluginParams"

declare global {
    interface Window {
        syncThemeParamInTrcc(params: any): void
        loadThemeParamInTrcc(params: any): void
    }
}

export function App() {
    const [currentTheme, setCurrentTheme] = useState('')
    const pluginParams = getPluginParams()

    window.syncThemeParamInTrcc = (params) => {
        setCurrentTheme(params)
    }

    window.loadThemeParamInTrcc = (params) => {
        setCurrentTheme(params)
    }

    return (
        <div data-actr-identifier="trcc-plugin-service" className="communication-center">
            <ThemeProvider
                theme={currentTheme === "light" || pluginParams?.source === STANDALONE ? LightTheme: DarkTheme}
            >
                <BrowserRouter>
                    <AppRoutes />
                </BrowserRouter>
            </ThemeProvider>
        </div>
    )
}
