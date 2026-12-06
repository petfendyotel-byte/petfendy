"use client"

import { useParams } from "next/navigation"
import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Phone, Mail, MapPin, Clock, MessageCircle, Building2, Send, Instagram } from "lucide-react"
import { ContactForm } from "@/components/contact-form"

const OFFICIAL_COMPANY_NAME =
  "BSG EVCİL HAYVAN BAKIM DIŞ TİCARET PAZARLAMA VE SANAYİ LİMİTED ŞİRKETİ"

const content = {
  tr: {
    title: "İLETİŞİM",
    subtitle: "Sorularınız, önerileriniz veya destek talepleriniz için bizimle iletişime geçebilirsiniz.",
    contactInfo: "İletişim Bilgileri",
    phone: "Telefon",
    phoneDesc: "7/24 Destek Hattı",
    email: "E-posta",
    emailDesc: "24 saat içinde yanıt",
    address: "Adres",
    addressValue: "İstasyon Mah. Şehit Hikmet Özer Cd. No:101, Etimesgut/Ankara",
    workingHours: "Çalışma Saatleri",
    workingHoursValue: "Her gün\n7/24 ulaşılabilir",
    socialMedia: "Sosyal Medya",
    followUs: "Bizi takip edin",
    companyInfo: "Şirket Bilgileri",
    companyName: OFFICIAL_COMPANY_NAME,
    taxOffice: "Vergi Dairesi",
    taxNumber: "Vergi No",
    mapTitle: "Konum"
  },
  en: {
    title: "CONTACT",
    subtitle: "You can contact us for your questions, suggestions or support requests.",
    contactInfo: "Contact Information",
    phone: "Phone",
    phoneDesc: "24/7 Support Line",
    email: "Email",
    emailDesc: "Response within 24 hours",
    address: "Address",
    addressValue: "İstasyon Mah. Şehit Hikmet Özer St. No:101, Etimesgut/Ankara, Turkey",
    workingHours: "Working Hours",
    workingHoursValue: "Every day\n24/7 available",
    socialMedia: "Social Media",
    followUs: "Follow us",
    companyInfo: "Company Information",
    companyName: OFFICIAL_COMPANY_NAME,
    taxOffice: "Tax Office",
    taxNumber: "Tax Number",
    mapTitle: "Location"
  }
}

export default function ContactPage() {
  const params = useParams()
  const [locale, setLocale] = useState('tr')
  const [t, setT] = useState(content.tr)

  useEffect(() => {
    const currentLocale = (params?.locale as string) || 'tr'
    setLocale(currentLocale)
    setT(content[currentLocale as keyof typeof content] || content.tr)
  }, [params?.locale])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar locale={locale} />

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600"></div>
        <div className="absolute top-10 left-10 opacity-20"><MessageCircle className="w-24 h-24 text-white" /></div>
        <div className="absolute bottom-10 right-10 opacity-20"><Send className="w-20 h-20 text-white" /></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
              <Phone className="w-10 h-10" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{t.title}</h1>
          <p className="text-blue-100 text-sm max-w-2xl mx-auto">{t.subtitle}</p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">{t.contactInfo}</h2>

          <div className="grid sm:grid-cols-2 gap-6 mb-8">
            {/* Phone */}
            <div className="border-0 shadow-lg rounded-2xl overflow-hidden bg-white">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{t.phone}</h3>
                    <p className="text-xs text-gray-500 mb-2">{t.phoneDesc}</p>
                    <a href="tel:+905323073264" className="text-blue-600 font-medium hover:underline">
                      +90 532 307 32 64
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="border-0 shadow-lg rounded-2xl overflow-hidden bg-white">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{t.email}</h3>
                    <p className="text-xs text-gray-500 mb-2">{t.emailDesc}</p>
                    <a href="mailto:petfendyotel@gmail.com" className="text-green-600 font-medium hover:underline">
                      petfendyotel@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="border-0 shadow-lg rounded-2xl overflow-hidden bg-white">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{t.address}</h3>
                    <p className="text-gray-600 text-sm whitespace-pre-line mt-2">{t.addressValue}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="border-0 shadow-lg rounded-2xl overflow-hidden bg-white">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{t.workingHours}</h3>
                    <p className="text-gray-600 text-sm whitespace-pre-line mt-2">{t.workingHoursValue}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media & Company Info */}
          <div className="grid sm:grid-cols-2 gap-6">
            {/* Social Media */}
            <div className="border-0 shadow-lg rounded-2xl overflow-hidden bg-white">
              <div className="p-6">
                <h3 className="font-bold text-gray-900 mb-4">{t.socialMedia}</h3>
                <p className="text-gray-500 text-sm mb-4">{t.followUs}</p>
                <div className="flex gap-3">
                  <a href="https://www.instagram.com/petfendy/" target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white hover:scale-110 transition-transform">
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Company Info */}
            <div className="border-0 shadow-lg rounded-2xl overflow-hidden bg-white">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center shrink-0">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">{t.companyInfo}</h3>
                    <p className="text-gray-600 text-sm">{`Ticari unvan: ${OFFICIAL_COMPANY_NAME}`}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="border-0 shadow-lg rounded-2xl overflow-hidden mt-8 bg-white">
            <h3 className="font-bold text-gray-900 p-6 pb-4">{locale === 'tr' ? 'Konum' : 'Location'}</h3>
            <div className="px-6 pb-6">
              <div className="rounded-2xl overflow-hidden">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3059.285005434268!2d32.6541026759872!3d39.93501417152116!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d33d243489a9c1%3A0x7de56ccc70ce972!2sPetfendy%20%7C%20Pet%20Otel%20%26%20Kre%C5%9F%20%7C%20Pet%20Taksi!5e0!3m2!1str!2str!4v1749289200000!5m2!1str!2str"
                  width="100%" 
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Petfendy Konum"
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="mt-8">
            <ContactForm locale={locale} />
          </div>
        </div>
      </section>

      <Footer locale={locale} />
    </div>
  )
}
