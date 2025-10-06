import * as yup from 'yup'

export const emailSchema = yup.string().email('Email tidak valid').required('Email wajib diisi')

export const passwordSchema = yup.string()
  .min(8, 'Password minimal 8 karakter')
  .required('Password wajib diisi')

export const productSchema = yup.object({
  name: yup.string().required('Nama produk wajib diisi'),
  price: yup.number().positive('Harga harus positif').required('Harga wajib diisi'),
  stock: yup.number().min(0, 'Stok tidak boleh negatif').required('Stok wajib diisi'),
  description: yup.string().required('Deskripsi wajib diisi'),
  category: yup.string().required('Kategori wajib diisi'),
  image: yup.string().url('URL gambar tidak valid').required('Gambar wajib diisi')
})

export const loginSchema = yup.object({
  email: emailSchema,
  password: passwordSchema
})

export const registerSchema = yup.object({
  name: yup.string().required('Nama wajib diisi'),
  email: emailSchema,
  password: passwordSchema,
  confirmPassword: yup.string()
    .oneOf([yup.ref('password'), null], 'Password tidak cocok')
    .required('Konfirmasi password wajib diisi')
})

export const checkoutSchema = yup.object({
  name: yup.string().required('Nama wajib diisi'),
  email: emailSchema,
  phone: yup.string().required('Nomor telepon wajib diisi'),
  address: yup.string().required('Alamat wajib diisi'),
  city: yup.string().required('Kota wajib diisi'),
  postalCode: yup.string().required('Kode pos wajib diisi')
})

export function validateEmail(email) {
  return emailSchema.isValidSync(email)
}

export function validatePassword(password) {
  return passwordSchema.isValidSync(password)
}
