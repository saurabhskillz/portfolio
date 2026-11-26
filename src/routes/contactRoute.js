import { submitContactForm } from '../utils/api'

export const handleContactSubmit = async (formData) => {
  try {
    await submitContactForm(formData)
    return { success: true }
  } catch (err) {
    return { success: false, error: err.message }
  }
}