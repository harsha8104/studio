
"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

const languages = [
    { value: "en", label: "English" },
    { value: "hi", label: "हिंदी (Hindi)" },
    { value: "te", label: "తెలుగు (Telugu)" },
    { value: "ta", label: "தமிழ் (Tamil)" },
    { value: "bn", label: "বাংলা (Bengali)" },
    { value: "kn", label: "ಕನ್ನಡ (Kannada)" },
    { value: "ml", label: "മലയാളം (Malayalam)" },
    { value: "mr", label: "मराठी (Marathi)" },
    { value: "gu", label: "ગુજરાતી (Gujarati)" },
    { value: "pa", label: "ਪੰਜਾਬੀ (Punjabi)" },
    { value: "or", label: "ଓଡ଼ିଆ (Odia)" },
];

export default function LanguageSwitcher() {
  const [selectedLanguage, setSelectedLanguage] = useState("en");

  // In a real app, this would trigger a language change.
  // This is a placeholder for the actual implementation.
  const handleLanguageChange = (value: string) => {
    setSelectedLanguage(value);
    console.log("Language selected:", value);
    console.log("NOTE: This is a UI placeholder. A full translation requires an i18n library like 'next-i18next'.");
    // To fully implement translations, you would typically use a library
    // like `next-i18next` or `react-i18next`. You would then use its
    // functions here to change the application's locale and store the
    // user's preference in localStorage or a cookie.

    // For example, with `next-i18next`, you might use the `useRouter` hook:
    // import { useRouter } from 'next/router';
    // const router = useRouter();
    // router.push(router.pathname, router.asPath, { locale: value });
  };

  return (
    <Select value={selectedLanguage} onValueChange={handleLanguageChange}>
      <SelectTrigger className="w-full md:w-[280px]">
        <SelectValue placeholder="Select a language" />
      </SelectTrigger>
      <SelectContent>
        {languages.map((lang) => (
          <SelectItem key={lang.value} value={lang.value}>
            {lang.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
