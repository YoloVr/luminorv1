"use client"

import { useState, useEffect } from "react"
import { translations, type Language, type TranslationKey, getTranslation } from "@/lib/translations"

export function useTranslation() {
  const [currentLang, setCurrentLang] = useState<Language>("en")

  useEffect(() => {
    // Check URL parameter first
    const urlParams = new URLSearchParams(window.location.search)
    const langParam = urlParams.get("lang") as Language

    if (langParam && translations[langParam]) {
      setCurrentLang(langParam)
      updateDocumentLanguage(langParam)
    } else {
      // Check browser language
      const browserLang = navigator.language.split("-")[0] as Language
      if (translations[browserLang]) {
        setCurrentLang(browserLang)
        updateDocumentLanguage(browserLang)
      }
    }
  }, [])

  const updateDocumentLanguage = (lang: Language) => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"

    // Update body class for language-specific styling
    document.body.className = document.body.className.replace(/lang-\w+/g, "")
    document.body.classList.add(`lang-${lang}`)
  }

  const changeLanguage = (lang: Language) => {
    setCurrentLang(lang)
    updateDocumentLanguage(lang)

    // Update URL and force refresh for complete language change
    const url = new URL(window.location.href)
    url.searchParams.set("lang", lang)

    // Force page refresh to ensure all components re-render with new language
    window.location.href = url.toString()
  }

  const t = (key: TranslationKey): string => {
    return getTranslation(currentLang, key)
  }

  return {
    currentLang,
    changeLanguage,
    t,
    isRTL: currentLang === "ar",
  }
}
