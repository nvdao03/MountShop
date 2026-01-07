import { InputHTMLAttributes } from 'react'

interface PropsType extends InputHTMLAttributes<HTMLInputElement> {
  errorMessage?: string
  classNameInput?: string
  classNameError?: string
}

export default function InputNumber({
  type,
  errorMessage,
  placeholder,
  className,
  classNameError = 'mt-1 text-red-600 min-h-[1.25rem] text-sm',
  classNameInput = 'p-3 outline-none w-full border border-solid border-[#B3B3B3] rounded-[8px] focus:border-[#4F46E5] focus:shadow-sm'
}: PropsType) {
  return (
    <div className={className}>
      <input type={type} className={classNameInput} placeholder={placeholder} />
      <div className={classNameError}> {errorMessage} </div>
    </div>
  )
}
