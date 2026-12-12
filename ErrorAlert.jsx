// NOTE: state error belum ada di desain Figma. Ini versi sementara, minta desainer buatkan.
export default function ErrorAlert({ message }) {
  if (!message) return null
  return (
    <p role="alert" className="mt-4 rounded-xl bg-danger/10 px-4 py-3 text-center text-sm tracking-wide text-danger">
      {message}
    </p>
  )
}
