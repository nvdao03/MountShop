import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import HOME_EN from '../locales/en/home.json'
import HOME_VI from '../locales/vi/home.json'

export const locales = {
  en: 'English',
  vi: 'Tiếng Việt'
}

export const resources = {
  en: {
    // Gọi là namespace
    home: HOME_EN
  },
  vi: {
    home: HOME_VI
  }
}

// Tên namespace mặc định, nếu ko truyền vào namespace trong useTranslation thì nó sẽ lấy namespace này
export const defaultNS = 'home'

i18n.use(initReactI18next).init({
  resources,
  // Ngôn ngữ mặc định
  lng: 'vi',
  // Khai báo các namespace sử dụng trong project
  ns: ['home'],
  defaultNS,
  // Trường hợp ko xác định được ngôn ngữ thì sử dụng ngôn ngữ này
  fallbackLng: 'vi',
  // Khả năng chống XSS, react đã làm rồi nên ta tắt chức năng này đi
  interpolation: {
    escapeValue: false
  }
})
