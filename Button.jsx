const variants = {
  primary:
    'bg-brand text-white shadow-[0_5.4px_2.7px_rgba(0,0,0,0.25)] hover:brightness-110 disabled:bg-step-off disabled:shadow-none disabled:hover:brightness-100',
  outline:
    'border border-[#6c7861] bg-white text-ink hover:bg-nav disabled:opacity-50',
}

export default function Button({ as: Tag = 'button', variant = 'primary', className = '', ...props }) {
  return (
    <Tag
      className={`inline-flex items-center justify-center rounded-[6.75px] px-8 py-2.5 text-[clamp(16px,1.7vw,21.6px)] transition disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
