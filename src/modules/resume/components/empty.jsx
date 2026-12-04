const EmptyState = ({ icon: Icon, title, body, action }) => (
  <div className="py-20 text-center">
    <Icon className="mx-auto mb-5 h-8 w-8 text-[#A5A298]" strokeWidth={1.3} />

    <h3 className="mb-2 font-display text-xl font-medium tracking-tight text-[#24231F]">{title}</h3>

    <p className="mx-auto mb-6 max-w-sm text-sm leading-relaxed text-[#777970]">{body}</p>

    {action}
  </div>
);

export default EmptyState;
