const variants = {
  primary:
    'bg-brand text-white shadow-sm hover:bg-brand-dark disabled:bg-line disabled:text-muted disabled:shadow-none',
  outline:
    'border border-line bg-white text-ink hover:border-brand hover:bg-dropzone disabled:opacity-50',
}

export default function Button({ as: Tag = 'button', variant = 'primary', className = '', ...props }) {
  return (
    <Tag
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 text-base transition disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
