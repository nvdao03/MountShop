import 'i18next'
import { defaultNS, resources } from '../i18n/i18n'

declare module 'i18next' {
  // Kế thừa (thêm vào type)
  interface CustomTypeOptions {
    defaultNS: typeof defaultNS // -> Lấy type của defaultNS
    resources: (typeof resources)['vi'] // Lấy type của resources, và truyền ngôn ngữ mặc định
  }
}
