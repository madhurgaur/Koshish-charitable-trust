interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
}

const PageHeader = ({ title, subtitle, breadcrumb }: PageHeaderProps) => (
  <section className="bg-muted py-16">
    <div className="container">
      {breadcrumb && (
        <p className="mb-2 text-xs font-body font-medium uppercase tracking-wider text-primary">{breadcrumb}</p>
      )}
      <h1 className="text-3xl font-display font-bold text-foreground md:text-4xl">{title}</h1>
      {subtitle && <p className="mt-3 max-w-2xl text-muted-foreground">{subtitle}</p>}
    </div>
  </section>
);

export default PageHeader;
