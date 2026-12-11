// Premium button. Renders a link if you pass `href`, otherwise a <button>.
//
//   <Button href="#contact">Investor Inquiry</Button>              → solid gold
//   <Button href="#contact" variant="outline">…</Button>           → gold outline (dark sections)
//   <Button variant="outline-dark">…</Button>                      → dark outline (light sections)

const styles = {
  solid: "bg-gold text-navy hover:bg-ivory",
  outline: "border border-gold/70 text-gold hover:bg-gold hover:text-navy",
  "outline-dark": "border border-navy/25 text-navy hover:bg-navy hover:text-ivory",
};

export default function Button({ href, children, variant = "solid", className = "", ...rest }) {
  const classes = `label inline-flex items-center justify-center gap-3 px-7 py-4 transition-[background-color,color,border-color,transform] duration-500 ease-luxe active:scale-[0.98] ${styles[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
