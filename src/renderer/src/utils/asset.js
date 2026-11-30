// Path aset di folder `public/`. BASE_URL = './' saat build (file://) dan '/' saat dev,
// jadi gambar tetap muncul di aplikasi hasil build.
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`
